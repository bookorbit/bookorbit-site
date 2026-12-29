---
title: "Backup and Restore"
description: "What to back up, how to restore it, and how to move BookOrbit to another machine."
---

A disk dies, an update goes wrong, or a new NAS arrives. Your book files are only part of what is at stake: reading progress, highlights, collections and edits live in BookOrbit. A backup of the items below brings all of it back.

The commands on this page are for the [Docker Compose install](/installation). Run them on the server, in the folder that holds `docker-compose.yml`.

## What to back up

| What | Where | What is in it |
|------|-------|---------------|
| Database | `data/postgres`, saved with `pg_dump` | Accounts, book details, progress, highlights, collections, settings |
| App data folder | `data/app` | Covers, author photos, avatars, fonts, icons, plugins, files waiting in Library Dock, keys of [notification channels](/notifications/overview) |
| Configuration | `.env` and `docker-compose.yml` | Passwords, secrets and encryption keys |
| Book files | `BOOKS_HOST_PATH` | Your books |

If you use a `docker-compose.override.yml`, [secret files](/installation#secrets-from-files) or a Library Dock folder outside `data/app`, back those up too.

Do not rely on a copy of `data/postgres`. A copy taken while the database runs may not open, and it only works with the same major version of PostgreSQL.

Some things are rebuilt and can be left out: the converted-book caches in `data/app/.kepub-cache` and `data/app/.delivery-cache`, and the read-aloud speech models in `data/app/read-aloud/ghost-story`, which are downloaded again. Keep the rest of `data/app`, because uploaded and downloaded covers exist nowhere else.

:::caution[Keep your encryption keys]
`EMAIL_ENCRYPTION_KEY`, `BOOK_REQUEST_ENCRYPTION_KEY`, `AI_ENCRYPTION_KEY` and `MIGRATION_ENCRYPTION_KEY` protect saved passwords and API keys. Restore the database without the original keys and those have to be entered again. Accounts and reading data still come back.

From the next BookOrbit release, the folder `data/app/secrets` holds the keys of [notification channels](/notifications/overview). Only the user BookOrbit runs as can read it. If `tar` reports **Permission denied** there, run it with `sudo`, or the backup is missing those keys.
:::

## Back up

BookOrbit is stopped while the copy is taken, so that the database and the files match.

```bash
backup="backups/$(date +%Y-%m-%d)"
mkdir -p "$backup"
chmod 700 backups

docker compose exec -T app printenv APP_VERSION > "$backup/version.txt"
docker compose stop app
docker compose exec -T postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "$backup/database.dump"
tar -czf "$backup/files.tar.gz" \
  --exclude='data/app/.kepub-cache' \
  --exclude='data/app/.delivery-cache' \
  --exclude='data/app/read-aloud/ghost-story' \
  .env docker-compose.yml data/app
docker compose start app
```

Then check that both files can be read from start to end:

```bash
docker compose exec -T postgres pg_restore -f /dev/null < "$backup/database.dump" \
  && tar -tzf "$backup/files.tar.gz" > /dev/null \
  && echo "Backup is readable"
```

Copy the `backups` folder to another drive or machine, because a backup on the same disk is lost with that disk. Keep it private: `.env` holds your secrets, and the database holds some access tokens in readable form.

## Back up your books

The commands above leave out book files. Copy them with a tool that keeps each file's modification time, such as `cp -a`, or `rsync -a` with rsync 3.1 or later.

:::caution[Modification times matter]
A scan reads a book file again when its modification time changes, even by a fraction of a second. Details you edited only in BookOrbit then take the values in the file, and covers you chose can be replaced by the ones inside the files. [Locked](/book-details#field-locks) fields and covers are kept. The `rsync` built into macOS and GNU `tar` in its default format both round times to whole seconds.
:::

## Restore

Restore with the same BookOrbit version as the backup, or a newer one. `version.txt` in the backup names the version.

1. Make sure the install folder holds your `backups` folder, and that the book files are where `BOOKS_HOST_PATH` will point.
2. If BookOrbit is already installed in this folder, stop it and move its app data aside:

   ```bash
   docker compose stop app
   mv data/app data/app.before-restore
   ```

3. Set `backup` to the folder you want, then run:

   ```bash
   backup="backups/2026-12-28"

   tar -xzf "$backup/files.tar.gz"
   docker compose up -d --wait postgres
   docker compose exec -T postgres sh -c 'dropdb -U "$POSTGRES_USER" --force "$POSTGRES_DB" && createdb -U "$POSTGRES_USER" "$POSTGRES_DB"'
   docker compose exec -T postgres sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner --single-transaction' < "$backup/database.dump"
   docker compose up -d
   ```

4. Sign in and check a few books, their covers and your reading progress.

The `tar` line puts back `.env`, `docker-compose.yml` and `data/app`, replacing the copies that are there.

:::caution
The `dropdb` line deletes the current database. Run it only when you mean to replace that database with the backup.
:::

## Move to a new machine

Install Docker on the new machine, take a fresh backup on the old one, and copy the backup and the books across. Then [restore](#restore), with these differences:

- After the `tar` line and before the rest, set `BOOKS_HOST_PATH` in `.env` to where the books are now.
- Keep the folders inside that path as they were. BookOrbit records where each file is.
- Set `PUID` and `PGID` to a user that can read the books, and write them if BookOrbit changes files there. See [File Permissions](/installation#file-permissions).
- If the server's address changes, update `APP_URL`, then point your browser, devices and apps at the new address.

Once the new server works, leave the old one switched off. Two copies would both run scheduled jobs and sync with outside services.

## Before an update

An update can change the database when it first starts, and going back to an older image does not undo that. [Back up](#back-up), then follow [Updating](/installation#updating).

To go back after an update, [restore](#restore) the backup you took. After the `tar` line and before the rest, set the image in `.env` to the version in `version.txt`, without the `v`:

```dotenv
APP_IMAGE=ghcr.io/bookorbit/bookorbit:3.14.0
```

Installs created before v2.2.0 may still run PostgreSQL 16. See [Moving from PostgreSQL 16 to 18](/installation#moving-from-postgresql-16-to-18).

## Other setups

- **Your own PostgreSQL:** dump and restore the database with your usual tools. The target server needs the same extensions; see [External Database](/installation#external-database).
- **Unraid:** run the same `pg_dump` command through `docker exec bookorbit-db` instead of `docker compose exec -T postgres`, copy the folder mapped to `/data`, and keep a note of the values you entered in both templates.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| `dropdb` or `pg_restore` cannot connect | The database is still starting. Wait a few seconds and run the line again. |
| `pg_restore` reports that something already exists | The database was not emptied. Run the `dropdb` line, then restore again. |
| `tar` or `mv` reports **Permission denied** | Run that command with `sudo`. |
| Email, download sources or AI providers fail after a restore | `.env` does not hold the original encryption keys. Put them back, or enter the passwords and keys again. |
| Notification channels are paused after a restore | `data/app/secrets` is missing or holds other keys. Put the folder back from the backup before you save a channel, or enter the addresses and tokens again. |
| Books are marked missing | Check `BOOKS_HOST_PATH` and the folders inside it, then scan the library. |
| Edited details or chosen covers went back to what the files hold | The copied books lost their modification times. Copy them again with `cp -a`, then [restore](#restore) again. |
