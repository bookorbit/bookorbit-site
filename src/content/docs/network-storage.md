---
title: "Network Storage"
description: "Use books on an SMB or NFS share as a read-only library that BookOrbit reads and never changes."
---

Your books already live on a NAS, in folders that a media server and a download client use too. You want them in BookOrbit, but a renamed or rewritten file would upset everything else. A read-only library covers this: BookOrbit reads the share, keeps its own changes in its database and leaves every file as it is.

<img src="/images/network-storage/libraries-page.webp" alt="Libraries settings page with six library cards, the Audiobooks card marked Read-only library" class="img-bordered" />

Read-only libraries need BookOrbit v3.11.0 or later. Creating or changing a library needs the **Manage libraries** permission; see [Users & Permissions](/users).

## What can live on a share

A network share is supported in one way: an SMB/CIFS or NFS share, mounted read-only and used by a library with **Read-only library** turned on.

| Folder | Where to keep it |
|--------|------------------|
| Books that BookOrbit only reads | An SMB or NFS share, mounted read-only |
| Libraries that BookOrbit writes to | Local disk |
| PostgreSQL data and the app data folder | Local disk |
| [Library Dock](/book-dock), download and import folders | Local disk |

Writable network storage, FUSE mounts, cloud mounts and distributed filesystems are unsupported. Safe writing relies on atomic renames, file locking and a consistent filesystem.

## Mount the share read-only

Mount the share on the computer that runs Docker, not inside the container. These `/etc/fstab` lines are examples for Linux. Use your own server, share and mount point.

```text
# NFS
nas.local:/volume1/books  /mnt/nas/books  nfs   ro,_netdev  0 0

# SMB
//nas.local/books         /mnt/nas/books  cifs  ro,_netdev,credentials=/etc/nas-books.credentials,uid=1000,gid=1000  0 0
```

For SMB, match `uid` and `gid` to the `PUID` and `PGID` that BookOrbit runs as, so it can read the files. See [File Permissions](/installation#file-permissions). If a download client reaches the same folders, mount them read-only there too.

## Make the Docker mount read-only

Set `BOOKS_HOST_PATH=/mnt/nas/books` in `.env`. Then add `:ro` to the books line under `services.app.volumes` in `docker-compose.yml`:

```yaml
volumes:
  - ${BOOKS_HOST_PATH:-./books}:/books:ro
  - ./data/app:/data
```

Recreate the container and check the mount. The line it prints should read `ro` after the filesystem type:

```bash
docker compose up -d
docker compose exec app grep " /books " /proc/mounts
```

To keep writable libraries on local disk as well, leave the books line as it was and add the share as a second entry, such as `- /mnt/nas/books:/nas-books:ro`. A [read-aloud worker](/creating-a-read-aloud) needs the same mount, with the folder listed in `READ_ALOUD_LIBRARY_ROOTS`.

## Add the library

1. Open **Settings > Library > Libraries**.
2. Select **Add library**, or open a library's `...` menu and select **Edit library**.
3. Under **Folders**, add the folder as the container sees it, such as `/books`.
4. Under **File updates**, turn on **Read-only library**.
5. Under **Automation**, choose an **Auto-scan schedule**.
6. Select **Create library** or **Save changes**.

<img src="/images/network-storage/read-only-library-setting.webp" alt="Library editor on File updates with Read-only library switched on and the rename and write switches dimmed" class="img-lg img-bordered" />

While the setting is on, **Rename files after metadata changes** and **Write metadata to files** are dimmed and do not run.

Give a read-only library a folder of its own. It cannot overlap another library's folder or the app data folder.

## Scan a share

Scheduled scans are the better choice. Under **Auto-scan schedule**, pick **Every hour**, **Every 6 hours**, **Every 12 hours**, **Daily**, **Weekly** or **Custom**. To pick up new files at once, select **Scan** on the library's card.

**Watch folders** also works. Network shares do not reliably report changes, so for a read-only library BookOrbit checks the folders itself every five seconds. On a large share that means constant traffic to the NAS, and leaving it off is usually better.

## What stays in BookOrbit

Edited metadata, covers, reading progress, highlights, notes and collections are saved in BookOrbit's database and app data folder, never in the files. Reading, downloading and device sync work as they do in any other library. Since the files hold none of your changes, [back up](/backup-and-restore) both.

BookOrbit reads a file again when it sees that the file has changed, for example when another app rewrites it, or when its modification time differs after a move to a new NAS. Fields you edited then take the values in the file, and a cover you chose can be replaced by the one inside the file, unless they are locked. Use **Lock all** on a book's **Edit Metadata** tab, or **Metadata lock** in the selection bar for many books. See [Field Locks](/book-details#field-locks).

## What a read-only library blocks

| Action | In a read-only library |
|--------|------------------------|
| **Write to File & Rename**, **Sync metadata to files** | Unavailable |
| **Bulk rename** | The library is left out |
| Uploads, Library Dock filing and Book Radar requests | The library cannot be chosen as the destination |
| Moving books into or out of it | Unavailable |
| Merging books, deleting or renaming single files | Unavailable |
| Creating a new read-aloud EPUB | Unavailable |
| Deleting a book | Removes its records and cached covers; the files stay |

A deleted book whose files are still on the share can be added again by a later scan.

## When the share is not mounted

If a library folder cannot be reached at all, a scan leaves its books as they are. An unmounted share usually leaves an empty folder behind, though, and that looks like a library with no files. BookOrbit then marks every book missing. Nothing is deleted.

1. Mount the share.
2. Run `docker compose restart app`, so the container sees the mount.
3. Select **Scan** on the library.

The books return with their progress and notes. Do not delete the missing books in the meantime. To avoid this, make sure the share is mounted before Docker starts.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| Every book in the library is missing | Follow [When the share is not mounted](#when-the-share-is-not-mounted). |
| **Read-only library** cannot be saved because folders overlap | Use a folder that no other library reads and that is outside the app data folder. |
| **Wait for the active library operation to finish.** | A scan or another job is using the library. Save again once it ends. |
| The folder is empty or cannot be read | Check that `PUID` and `PGID` can read the share, and that it was mounted before the container started. |
| New files do not appear | Select **Scan**, and check the **Auto-scan schedule**. |
| **Files in this library are read-only.** | This is expected: the action would change a file. |
