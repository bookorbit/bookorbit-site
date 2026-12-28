---
title: "Names and Chapters"
description: "Tidy up authors, genres, series and other names across your libraries, and fix audiobooks whose chapters are missing or badly named."
---

Your library lists *Dan Brown* and *Brown, Dan* as two authors, and an audiobook has chapters called 001, 002 and 003. **Name Cleanup** fixes the first kind of problem on every book at once. **Chapter Health** finds the second and takes you to the chapter editor.

<img src="/images/tools/name-cleanup-same-name.webp" alt="Name Cleanup listing authors written in two ways, with Dan Brown kept and Brown, Dan joining it, every group ticked and a button to merge all 22 groups" class="img-bordered" />

Both tools are under **Tools**. Name Cleanup needs BookOrbit v3.15.0 or later; earlier versions have **Entity Manager** in its place, which cannot undo a change or remember it for the next import. Chapter Health and the chapter editor need v3.6.0 or later.

:::caution
These changes apply to many books at once. A merge or split can be undone only while its message is on screen, and a deleted name cannot be brought back.
:::

## Before you start

| To do this | You need |
|------------|----------|
| Use **Name Cleanup** | **Manage libraries** and **Edit metadata** |
| Block genres in Name Cleanup | **Metadata config** as well |
| Use **Chapter Health** and edit chapters | **Edit metadata** |

An administrator grants these under **Settings > Users**; see [Users & Permissions](/users). Changes reach only the libraries where you have **Editor** or **Owner** access. An author, genre, tag, narrator or series that is also used in a library you cannot edit is left as it is.

## Clean up names

Open **Tools > Name Cleanup** and pick a type: **Authors**, **Genres**, **Tags**, **Narrators**, **Series**, **Publishers** or **Languages**. Magazines are listed under **Series**.

The filters above the list lead to the names that need attention:

| Filter | What it finds |
|--------|---------------|
| **Same name** | The same words written differently, such as *N.K. Jemisin* and *N. K. Jemisin*. |
| **Look-alikes** | Names that are almost the same, such as *A.J. Wills* and *Aj Wills*. |
| **Several names in one** | One entry that holds several authors, genres, tags or narrators, such as *Rik Hoskin, Julius Gopez*. |
| **No books** | Names that no book uses. |

### Change one name

Search for a name, or sort by **Books** to start with the ones that matter most. Select a name to see its books and similar names.

<img src="/images/tools/name-cleanup-list.webp" alt="Authors in Name Cleanup sorted by number of books, with filters for names that need attention, a sort name column and a Same name label beside S.D. Perry" class="img-bordered" />

The pencil renames it, and the **...** menu holds the rest:

| Action | What it does |
|--------|--------------|
| **Rename** | Changes the name on its books. Renaming to a name that exists merges the two. |
| **Edit sort name** | Sets where an author stands in sorted lists, such as *Weir, Andy*. |
| **Merge into...** | Replaces the name with another one on every book. |
| **Split** | Replaces one author, genre, tag or narrator with two or more. |
| **Delete** | Takes the name off its books. The books stay. |

### Merge names that belong together

Under **Same name**, each row shows the name to keep and the ones that join it.

1. Check the suggestions. The arrows swap which name is kept, and clearing a tick leaves that group alone.
2. Select **Merge 22 groups** (the count follows the ticks).

**Look-alikes** need a closer look, so nothing is ticked there. Select **Merge** on a pair, or **Keep apart** if they are different names. Pairs you keep apart no longer show up as a match. They move to **Kept apart**, where **Match again** brings them back. Pairs dismissed in Entity Manager are there too.

When you merge authors, the one you keep takes a sort name, description or photo from the others only where it has none.

### Split names that hold several

Under **Several names in one**, tick the entries and select **Split 4** (the count follows the ticks). You can check up to 200 at a time before anything changes.

<img src="/images/tools/name-cleanup-split.webp" alt="Split 4 authors dialog listing the separate names each entry becomes, with switches to update the book files and to remember the split" class="img-lg img-bordered" />

Each row shows the names an entry becomes. A plus marks a name that is new to BookOrbit. Select a name to leave it out, or use the pencil to correct it.

For genres and tags, *General* is left out at first because it says little by itself: *Fiction / Horror / General* becomes *Fiction* and *Horror*. Select it to put it back.

### Delete a name or block a genre

Deleting an author also removes the photo. Deleting a series takes its books out of it.

<img src="/images/tools/name-cleanup-delete.webp" alt="Dialog to delete the genre Audiobook from 145 books, with Block this genre and Also update the book files switched on" class="img-md img-bordered" />

Some genres come back with every import. Leave **Block this genre** on, and neither imports nor metadata fetches add it again. **Blocked genres** lists them all, and **Allow again** lifts a block. It is the same list as **Settings > Metadata > Genre Blocklist**.

To clear out leftovers, open **No books** and select **Delete all 150** (the count follows the list).

### Remember changes for the next import

A merged name would normally return with the next book that carries it. BookOrbit remembers your merges and splits instead, and changes the name before the book is saved. This covers library scans, Library Dock and metadata fetches, in every library. Names that someone types are left as typed.

<img src="/images/tools/name-cleanup-remembered.webp" alt="Remembered merges in Name Cleanup, where en-GB, EN-US and en all become English, with a switch to remember new merges and an Add button" class="img-bordered" />

**Merges**, under **Remembered**, is the full list. Change or forget an entry there, or select **Add** to prepare for a name before it arrives. Turn off **Remember new merges** to stop adding to the list.

### Undo a merge or split

After a merge or split, a message with **Undo** stays for 12 seconds, and longer while you point at it. **Undo** puts the old names back on their books, updates the files again if they were changed, and forgets what was remembered.

### Changes and your files

**Also update the book files** is on by default and writes the change into the files as well. It appears only when there are files to write: the library needs **Write metadata to files** on, and must not be read-only. See [File updates](/creating-a-library#file-updates).

:::note
Name Cleanup does not follow metadata locks: a locked field changes along with the rest. It does not rename folders either. Run [Bulk Rename](/tools/renaming-and-missing-files#rename-files-in-bulk) afterwards if your naming pattern uses the name you changed.
:::

## Find audiobooks with poor chapters

**Tools > Chapter Health** lists audiobooks in the libraries you can edit:

| List | What is in it |
|------|---------------|
| **No chapters** | A single file with one chapter or none. |
| **One per file** | Several files with no chapters of their own. |
| **Numbered tracks** | Chapters named like files, such as 001 or Track 03. |
| **Needs review** | Audible results that did not match well enough to apply. |
| **Edited** | Chapter lists a person has edited. |

<img src="/images/tools/chapter-health-page.webp" alt="Chapter Health on the Numbered tracks list with one audiobook, its ASIN shown and a button to look it up on Audible" class="img-bordered" />

### Look up chapters on Audible

Lookups need an Audible ASIN. Add one on the book's **Edit Metadata** tab, under **Provider IDs > Audible**.

Select **Look up the 1 book with an ASIN** (the count follows the list), or tick books first. Lookups run one at a time and write nothing to your audio files.

- Chapters are applied only when they look like a chapter list, Audible marks the timings as exact and its runtime matches your files to within 2 seconds. They are then protected from rescans, and the old list stays in the book's history.
- Everything else waits under **Needs review**, with the reason. **Review** opens the result in the chapter editor, and **Dismiss** removes it from the list.
- A book with protected chapters is not overwritten.

## Fix chapters by hand

Select a book's title to open its **Chapters** tab, then **Edit chapters**.

<img src="/images/tools/chapter-editor.webp" alt="Chapter editor for The Ocean at the End of the Lane with a preview player, a timeline, chapters named 001 to 007 and the Save chapters bar" class="img-bordered" />

- Type over a **Start** or **Title**, or use the player with **Move cut here** and **New chapter here**.
- **Find chapters** brings in a list from the audio files, Audible, the ebook's contents (titles only), a read-along EPUB or an imported file.
- **Tools** shifts times, renumbers or cleans up titles, merges short chapters and more.
- **History** holds up to 20 saved versions. Open one, apply it and save to go back.

**Save chapters** changes BookOrbit only. Leave **Protect from rescans** on so that a rescan or metadata refresh does not replace your list.

### Write chapters into the audio files

Open **More save options** and choose **Save and write to files**. It works for M4B, M4A and MP3 files within the audio size limit, in a library that is not read-only and has **Write metadata to files** on for **Audio**.

:::caution
Writing replaces each audio file with a rewritten copy, and BookOrbit keeps no copy of the old one. The audio, cover and other tags are carried over unchanged. Keep a backup of files you cannot replace. Someone listening may need to restart the book, and phones keep their downloaded copy until it is downloaded again.
:::

**Revert to the files' chapters** reads the chapters in the files again. After a write, that is the list you wrote, so use **History** to get an earlier one.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| **This name is used in a library that cannot be edited with this account** | Ask someone who can edit every library that uses the name. |
| **An account uses this in its content filter, so it cannot be deleted** | Take the genre or tag out of that account's content filter first. |
| A merged name came back | Check that it is listed under **Remembered > Merges**, and add it if it is missing. |
| Files still show the old name | Turn on **Write metadata to files** for the library, and leave **Also update the book files** on when you make the change. |
| **No ASIN** beside a book | Add the Audible ID under **Provider IDs**. |
| **Writing to files is off for this library** | Turn on **Write metadata to files** in the library's settings. |
| Some files did not get the chapters | Read the message, fix the file or permission, then select **Write saved chapters to files**. |
