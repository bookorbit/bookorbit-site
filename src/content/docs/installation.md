---
title: "Installation"
description: "Install BookOrbit with Docker Compose, configure storage and permissions, and keep it updated."
---

BookOrbit runs in Docker. The only host dependency is Docker itself. The bundled Compose stack starts BookOrbit and PostgreSQL with persistent storage on your server.

## Requirements

| Requirement | Minimum |
|-------------|---------|
| OS | Any Linux distro, macOS, or Windows with WSL2 |
| CPU | 1 core (2+ recommended) |
| RAM | 512 MB free (1 GB+ recommended) |
| Disk | Space for your book files + ~50 MB for the app |
| Docker | Latest stable ([install guide](https://docs.docker.com/get-docker/)) |
| Docker Compose | v2.0+ (included with Docker Desktop) |

Any modern browser works - Chrome, Firefox, Safari, Edge.

## Install

### Create the install folder

Pick a location on your server for BookOrbit to live. The Compose file and default persistent data paths stay inside this folder. You can point `BOOKS_HOST_PATH` elsewhere if your library already exists in another location.

```bash
mkdir bookorbit && cd bookorbit
mkdir -p books data/app data/postgres
curl -fsSLo .env https://raw.githubusercontent.com/bookorbit/bookorbit/main/.env.example
curl -fsSLo docker-compose.yml https://raw.githubusercontent.com/bookorbit/bookorbit/main/docker-compose.yml
```

Edit `.env` before starting. At minimum, set these values:

```dotenv
# Docker image to run. The default in the downloaded template is fine for most installs.
APP_IMAGE=ghcr.io/bookorbit/bookorbit:latest

# The address you will use to open BookOrbit.
# Direct LAN access: http://your-server-ip:3000
# Behind a reverse proxy with a domain: https://books.example.com
APP_URL=http://your-server-ip:3000

# The folder on your server where your book files live.
# This folder appears as /books inside BookOrbit.
BOOKS_HOST_PATH=./books

# POSTGRES_USER and POSTGRES_DB default to "bookorbit" in the downloaded template.
# Change POSTGRES_PASSWORD to something strong.
POSTGRES_PASSWORD=use-a-strong-random-password
JWT_SECRET=use-a-long-random-secret
SETUP_BOOTSTRAP_TOKEN=use-a-random-setup-token
```

:::tip[Generating secrets]
```bash
openssl rand -hex 24   # use for POSTGRES_PASSWORD
openssl rand -hex 32   # use for JWT_SECRET
openssl rand -hex 16   # use for SETUP_BOOTSTRAP_TOKEN
```

Generate an independent value for each one.
:::

### Start BookOrbit

```bash
docker compose up -d
```

Docker will pull the images and start both the database and app. Wait about 30 seconds on first startup.

### Complete setup

Open your browser and go to `http://your-server-ip:3000`.

You'll be redirected to a setup page - create your administrator account here. You'll need your `SETUP_BOOTSTRAP_TOKEN` from `.env`.

## Unraid Installation

BookOrbit is available on Unraid through [Community Applications](https://ca.unraid.net) as two templates: `bookorbit` and `bookorbit-db` (PostgreSQL + pgvector). Search **BookOrbit** in the Apps tab to install both.

The two containers need to be able to reach each other. There are two ways to set that up:

- **Host IP and Port** (default, simplest) - both templates use Unraid's default `bridge` network. Point the app at the database's container IP and its exposed port.
- **Custom Docker Network** - attach both containers to a shared custom network and reach the database by container name instead of by IP.

### Install the database first

Search for **bookorbit-db** in the Apps tab and install it first. Fill in:

- **Port** - host port used to reach the database, `5432` by default. Note this value; you'll need it for the app's **Postgres Port** field
- **Postgres User** / **Postgres DB** - defaults of `bookorbit` are fine
- **Postgres Password** - generate a strong value (see [Generating secrets](#install) above)
- **Database Storage** - defaults to `/mnt/user/appdata/bookorbit-db`

Apply, and wait about 20-30 seconds for Postgres to finish initializing before starting the app container.

### Install the app

Search for **bookorbit** and install it. Fill in:

- **WebUI Port** - `3000` by default
- **Books Folder** - point at your existing books share, e.g. `/mnt/user/data/media/books`
- **App URL** - `http://your-server-ip:3000`, or your reverse-proxy domain
- **Postgres User / Password / DB** - must exactly match what you set on `bookorbit-db`
- **Postgres Host** - the `bookorbit-db` container's IP address (find it under **Docker → Container IP**), or the container name `bookorbit-db` if you're using a custom network
- **Postgres Port** - must match the **Port** value you set on `bookorbit-db`
- **JWT Secret** and **Setup Bootstrap Token** - generate your own random values
- **PUID / PGID** - match the user/group that owns your Books Folder

Less commonly changed variables (Library Dock path, fix-permissions toggle, Node heap size, log level) are available under the template's **Show more settings...** section.

:::tip[Using a custom Docker network instead]
To reach the database by container name rather than IP, open the Unraid terminal and run:

```bash
docker network create bookorbit
```

Then edit both containers (**Docker → click the container → Edit**), set **Network Type** to the `bookorbit` network you just created, and apply. Set the app's **Postgres Host** field to `bookorbit-db`.

Container IPs on the default `bridge` network can change on restart, so a custom network is more reliable long-term if you're not using host networking.
:::

:::tip[Connecting an external database on Unraid]
If you'd rather use an external PostgreSQL server instead of the bundled `bookorbit-db` container, point **Postgres Host** and **Postgres Port** at that server instead. See [External Database](#external-database) below for the extension requirements.
:::

### Complete setup and updates

Once both containers are running, open your **App URL** and complete setup using your Setup Bootstrap Token, the same as any other install.

---

## After Installation

You're in. Next, set up your first library so BookOrbit knows where your books live.

➜ [Creating a Library](/creating-a-library)

## File Permissions

On Linux and NAS installs, Docker uses numeric user and group IDs when it reads or writes mounted folders.

BookOrbit runs as `PUID:PGID` from your `.env` file. The default is `1000:1000`.

```dotenv
PUID=1000
PGID=1000
BOOKS_HOST_PATH=/mnt/media/books
```

Your `BOOKS_HOST_PATH` must be readable by that user. It must also be writable if you want BookOrbit to upload books, file Library Dock books, or write metadata back to files.

To check who owns your book folder:

```bash
ls -ldn /mnt/media/books
```

If your media user is different, set `PUID` and `PGID` to that user:

```bash
id your-media-user
```

Then restart:

```bash
docker compose up -d
```

:::tip[What about `data/app`?]
BookOrbit automatically repairs ownership for the app data folder mounted at `/data`. It does not change ownership of your book folder, because that may be an existing media library shared with other apps.
:::

Common signs of a permission issue:

- A scan finishes but finds no books
- Uploads fail when saving into `/books`
- The Library Dock cannot file books
- Logs mention `EACCES`, `permission denied`, or `not writable`

## External Database

If you already have a PostgreSQL server running (like on a NAS or a managed service), you can use it instead of the built-in Docker container.

### 1. Requirements

- **PostgreSQL 16 or newer**
- **Four extensions** installed on your database: `uuid-ossp`, `pg_trgm`, `unaccent`, and `vector` (pgvector)
- A dedicated database and user for BookOrbit

### 2. Update your environment file

Add `DATABASE_URL` to your `.env` file, replacing it with your database details:

```dotenv
DATABASE_URL=postgres://bookorbit:your-password@192.168.1.10:5432/bookorbit
```

### 3. Modify docker-compose.yml

Remove the `postgres:` service block entirely. Also remove this block from the `app:` service because the app no longer waits for the bundled database:

```yaml
depends_on:
  postgres:
    condition: service_healthy
```

## Configuration

All configuration is done through the `.env` file. After changing any value, restart the stack:

```bash
docker compose up -d
```

### Environment variables

| Variable | Required | Template/default | Description |
|----------|----------|------------------|-------------|
| `APP_IMAGE` | Yes | `ghcr.io/bookorbit/bookorbit:latest` | Docker image to run |
| `APP_URL` | Yes | - | Full URL where BookOrbit is accessible. Links in [notification channels](/notifications/overview) start with it |
| `POSTGRES_USER` | Yes | `bookorbit` | Database username |
| `POSTGRES_PASSWORD` | Yes | - | Database password |
| `POSTGRES_DB` | Yes | `bookorbit` | Database name |
| `JWT_SECRET` | Yes | - | Secret for signing login tokens |
| `SETUP_BOOTSTRAP_TOKEN` | Yes | - | One-time token for initial setup |
| `APP_PORT` | No | `3000` | Host port mapped to the container |
| `PORT` | No | `3000` | Internal container port. Only change if `APP_PORT` and `PORT` need to differ |
| `BOOKS_HOST_PATH` | No | `./books` | Host folder mounted as `/books` in the container |
| `PUID` | No | `1000` | UID for files written by the app (useful on NAS) |
| `PGID` | No | `1000` | GID for files written by the app (useful on NAS) |
| `BOOKORBIT_FIX_PERMISSIONS` | No | `true` | Set to `false` if your platform manages `/data` ownership externally |
| `NODE_MAX_OLD_SPACE_SIZE` | No | `2048` in `.env` | Node.js heap limit in MB. Use `auto` for container-aware detection or raise it for very large libraries |
| `LIBRARY_BROWSE_ROOT` | No | `/` | Root shown by the library folder picker. Set to `/books` to hide other container folders |
| `BOOK_DOCK_PATH` | No | `/data/book-dock` | Library Dock folder inside the container; library docks live in its `_libraries` folder |
| `DATABASE_URL` | No | Built from bundled Postgres settings | Full PostgreSQL connection string for an external database |
| `POSTGRES_HOST` | No | `postgres` | Database hostname. Override when using an external DB |
| `POSTGRES_PORT` | No | `5432` | Database port |
| `CLIENT_URL` | No | Same as `APP_URL` | Frontend URL when the client is served from a different domain |
| `EMAIL_ENCRYPTION_KEY` | No | - | Encrypts stored SMTP credentials at rest. Recommended if you configure email |
| `MIGRATION_ENCRYPTION_KEY` | No | - | Encrypts stored migration source credentials. Recommended if you use migrations |
| `NOTIFICATION_ENCRYPTION_KEY` | No | Made by BookOrbit | Encrypts the addresses and tokens of [notification channels](/notifications/overview). Without it, BookOrbit makes a key file in the data folder, which belongs in [your backup](/backup-and-restore#what-to-back-up). Arrives with the next BookOrbit release |
| `PODCAST_ENCRYPTION_KEY` | No | - | Encrypts private [podcast](/podcasts/set-up#the-encryption-key) feed addresses and the keys of transcription machines and services. Needed before anyone adds a private show, makes a show private, imports a list or adds a transcriber. Generate with `openssl rand -hex 32` |
| `MIGRATION_IMPORT_ROOT` | No | - | Absolute server path containing Audiobookshelf backups or Calibre-Web Automated database snapshots. Use a dedicated read-only mount |
| `LOG_LEVEL` | No | `info` | Log verbosity. Set to `debug` for detailed output |
| `OIDC_ALLOW_LOCAL_ISSUERS` | No | `false` | Allows OIDC discovery on private addresses. Enable only on a trusted network |
| `DISABLE_LOCAL_AUTH` | No | `false` | Removes and rejects password sign-in once OIDC is in place. See [OIDC](/oidc#disabling-password-sign-in) |
| `NODE_EXTRA_CA_CERTS` | No | - | In-container path to a PEM CA bundle. Needed when an OIDC provider uses a private certificate authority |
| `CSP_ALLOW_CLOUDFLARE_INSIGHTS` | No | `false` | Allows the Cloudflare Web Analytics beacon in the content security policy |

### Secrets from files

Any sensitive value can be read from a mounted file instead of sitting as literal text in `.env`. Append `_FILE` to the variable name and point it at the path inside the container:

```dotenv
JWT_SECRET=
JWT_SECRET_FILE=/run/secrets/bookorbit_jwt_secret
```

Supported variables: `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET`, `SETUP_BOOTSTRAP_TOKEN`, `EMAIL_ENCRYPTION_KEY`, `MIGRATION_ENCRYPTION_KEY`, `PODCAST_ENCRYPTION_KEY`, `BOOK_REQUEST_ENCRYPTION_KEY`, `NOTIFICATION_ENCRYPTION_KEY`, `AI_ENCRYPTION_KEY`, `MAGIC_LINK_TURNSTILE_SECRET_KEY`, `READ_ALOUD_WORKER_TOKEN`, and `GITHUB_RELEASES_TOKEN`.

:::caution[Keep the blank assignment]
Leave the direct variable in `.env` with an empty value rather than deleting the line. `docker-compose.yml` marks several keys as required, including `APP_IMAGE`, `APP_URL`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `JWT_SECRET`, and `SETUP_BOOTSTRAP_TOKEN`. Removing one of those lines entirely fails before the container starts. An empty value is accepted.
:::

BookOrbit validates each file at startup and refuses to start if:

- both the direct variable and its `_FILE` variable hold a non-empty value
- the path is missing, is not a regular file, or is not readable
- the file is empty, or larger than 65536 bytes

Trailing newlines are stripped, so a secret file written by `openssl rand -hex 32 > secret` works as-is. The `_FILE` variable itself is removed from the environment once the value is loaded.

Mount the file into every service that reads it. PostgreSQL is the case that needs attention: it reads the password directly rather than through BookOrbit, so a Compose override has to hand it the file as well.

```yaml
services:
  app:
    secrets: [bookorbit_postgres_password]
  postgres:
    environment:
      POSTGRES_PASSWORD_FILE: ${POSTGRES_PASSWORD_FILE?required}
    secrets: [bookorbit_postgres_password]

secrets:
  bookorbit_postgres_password:
    file: ./secrets/postgres_password
```

With `POSTGRES_PASSWORD=` and `POSTGRES_PASSWORD_FILE=/run/secrets/bookorbit_postgres_password` in `.env`, the override passes the path to PostgreSQL while the app picks it up from the existing `.env` import. Container platforms other than Compose can mount the secret files directly, with no override needed.

### Reverse proxy

If you're using Nginx, Caddy, or Traefik, point it at `localhost:3000` and set `APP_URL` to your public domain with HTTPS. With nginx, also raise `client_max_body_size`, to at least `5m`: nginx refuses requests over 1 MB unless told otherwise, and the iPhone app sends a podcast transcript made on the device in one request of up to 4 MB.

**Caddy example:**
```
books.example.com {
    reverse_proxy localhost:3000
}
```

### SMTP and OIDC

Both are configured inside the app - no environment variables needed. Log in as an administrator and go to **Settings > Email** or **Settings > OIDC / SSO**.

## Updating

[Back up](/backup-and-restore) first. An update can change the database, and going back to an older image does not undo that.

```bash
docker compose pull
docker compose up -d
```

The app handles database migrations automatically on startup.

### Moving from PostgreSQL 16 to 18

The bundled database image moved from `pgvector/pgvector:pg16` to `pgvector/pgvector:pg18` in BookOrbit v2.2.0. This only affects installs created before that release. If you download a fresh `docker-compose.yml`, the PostgreSQL 18 container will refuse to start on a data directory that PostgreSQL 16 created, and the container is reported as unhealthy:

```
FATAL:  database files are incompatible with server
DETAIL: The data directory was initialized by PostgreSQL version 16, which is not compatible with this version 18.x
```

:::note[You do not have to migrate]
No BookOrbit feature requires PostgreSQL 18. To stay on 16, edit the `postgres:` service in your `docker-compose.yml` and set the image back to `pgvector/pgvector:pg16`. Everything else in the newer compose file works unchanged.
:::

PostgreSQL cannot open a data directory written by an older major version, so moving to 18 means dumping the database and restoring it into a fresh one.

**1. Stop the stack and back up the current data directory.**

```bash
docker compose down
cp -a data/postgres data/postgres.pg16.bak
```

**2. Dump the database from a temporary PostgreSQL 16 container.**

```bash
set -a && . ./.env && set +a

docker run --rm -d --name bookorbit-pg16 \
  -v "$PWD/data/postgres:/var/lib/postgresql/data" \
  -e PGDATA=/var/lib/postgresql/data/pgdata \
  -e POSTGRES_USER="$POSTGRES_USER" \
  -e POSTGRES_PASSWORD="$POSTGRES_PASSWORD" \
  -e POSTGRES_DB="$POSTGRES_DB" \
  pgvector/pgvector:pg16

docker exec bookorbit-pg16 pg_dumpall -U "$POSTGRES_USER" > bookorbit-pg16.sql
docker stop bookorbit-pg16
```

:::caution[Check the dump before you continue]
Confirm that `bookorbit-pg16.sql` is a plausible size and that its last line reads `PostgreSQL database dump complete`. The next step deletes the old data directory.
:::

**3. Start PostgreSQL 18 on an empty data directory.**

```bash
rm -rf data/postgres
mkdir -p data/postgres
docker compose up -d postgres
```

**4. Restore the dump, then start the rest of the stack.**

```bash
docker exec -i bookorbit-db psql -U "$POSTGRES_USER" -d postgres < bookorbit-pg16.sql
docker compose up -d
```

`role "bookorbit" already exists` and `database "bookorbit" already exists` errors during the restore are expected, because the container creates `POSTGRES_USER` and `POSTGRES_DB` before the dump runs. The rest of the restore proceeds normally.

Once BookOrbit is up and your library looks correct, delete `data/postgres.pg16.bak` and `bookorbit-pg16.sql`.
