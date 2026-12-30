---
title: "Setting Up Podcasts"
description: "Give people access to podcasts, choose where episode files go and how much room they may take, let the server make transcripts, and keep the setup safe in your backups."
---

Podcasts take room. A daily show can add a few hundred megabytes a month, and a weekly series of long interviews several gigabytes a year. So it is worth settling three things before the first show is added: where the files go, how much room they may take, and who may listen.

The podcast settings are in **Settings > Server > Podcasts** and need the **Manage podcasts** permission. While podcasts are new, that page carries the word **Beta** beside its title.

:::note[Since BookOrbit v4.0.0]
After you update to BookOrbit v4.0.0, podcasts are on, with their files in BookOrbit's own data folder and a budget of 20 GB, or of half the free room when that is less. Superusers see **Podcasts** at once; everyone else, people with other admin permissions included, sees it after being given the permission. No episode is downloaded until someone follows a show or plays one.

Not interested? Turn off the **Podcasts** switch in **Settings > Server > Podcasts**. It stays off, through updates too.
:::

<img src="/images/podcasts/admin-setup.webp" alt="The podcast settings while podcasts are off: storage folder /data/podcasts, a 20 GB budget, what is kept, and Turn on podcasts" class="img-xl img-bordered" />

## Quick start

1. Decide whether `/data/podcasts`, on the same disk as BookOrbit's own data, is the right place. If it is not, [choose another folder](#choose-a-folder) before you add the first show.
2. Set `PODCAST_ENCRYPTION_KEY` and run `docker compose up -d`, if anyone will add personal or paid feeds or import a list, or if the server will make transcripts ([below](#the-encryption-key)).
3. Open **Settings > Server > Podcasts** and check the budget.
4. Give the **Podcasts** permission to the people who should listen, in **Settings > Server > Users & Access** (see [Users & Permissions](/users)).
5. Optionally, [let the server make transcripts](#let-the-server-make-transcripts).

## Choose a folder

Podcasts start with `/data/podcasts`. To use another folder, turn podcasts off, enter the new one on the screen that appears, and select **Turn on podcasts**. Do it before the first show is added.

BookOrbit keeps episode files, pictures, a small details file for each show and unfinished downloads there, so give it a folder used for nothing else. It must be:

- a full path, such as `/podcasts`;
- a place the server can write to;
- outside your libraries and the Library Dock, and not around any of them;
- outside BookOrbit's own data folder, except its `podcasts` folder. In the Docker image that is `/data/podcasts`.

When a folder breaks one of these rules, the page says which. It works the other way round too: a library cannot be created inside the podcast folder or around it.

A folder on the same disk as BookOrbit's own data works, but episodes can fill that disk, so a separate one is safer.

:::caution
The folder cannot be changed while podcasts are on, or while it holds episode files, downloads in progress or show artwork. Choose it with care.
:::

### Give the container a folder

The bundled `docker-compose.yml` starts the container with a read-only file system (`read_only: true`), so the podcast folder has to be a mounted volume. There are two ways.

- **Use the app's data volume.** Enter `/data/podcasts`. Nothing changes in `docker-compose.yml`, but episodes share the disk with BookOrbit's own data.
- **Mount a disk of its own.** Add a line under the app's `volumes` in `docker-compose.yml`, restart, and enter `/podcasts`:

  ```yaml
  volumes:
    - ${BOOKS_HOST_PATH:-./books}:/books
    - ./data/app:/data
    - /mnt/storage/podcasts:/podcasts
  ```

  The folder on the host must be writable by the user BookOrbit runs as, `PUID:PGID` from your `.env` file. [File Permissions](/installation#file-permissions) shows how to check.

### Move the files to another disk later

Because the setting cannot change while files are stored, move the disk under the folder instead of the folder itself: stop BookOrbit, copy the host folder to the new disk, point the mount's host side at the copy, and start BookOrbit again. Inside the container the path stays `/podcasts`, so nothing needs to change in the settings.

With the files still in `/data/podcasts`, stop BookOrbit, copy `./data/app/podcasts` to the new disk, add `- /mnt/storage/podcasts:/data/podcasts` under the app's `volumes`, and start BookOrbit again.

## Set the budget and what is kept

<img src="/images/podcasts/admin-settings.webp" alt="The Settings tab with Status, Storage, What is kept and Sponsor skip" class="img-xl img-bordered" />

The **Storage budget** is the most room podcasts may take. It starts at 20 GB, or at half of the free room when that is less, and can be set from 1 GB upwards. When it is reached, BookOrbit removes the files that nobody is keeping first, least recently played first. [When files are removed](/podcasts/storage-and-feeds#when-files-are-removed) gives the whole order, and what is never removed.

The other settings:

| Setting | Starts at | What it does |
|---------|-----------|--------------|
| **Remove unused files after** | 7 days | A file nobody keeps goes this long after it was last fetched or played, whatever the budget. From 1 to 90 days. |
| **Fetch at the same time** | 3 files | How many episodes download at once. From 1 to 8. |
| **Keep for each follower** | Latest 1 | What the server fetches ahead for a follower who has not chosen for a show: **Nothing**, or the latest few episodes. |
| **Most a follower may keep** | 10 episodes | The largest "latest" a person can choose for one show. From 1 to 50. |
| **Allow "every new episode"** | Off | Lets a follower keep every episode that has arrived since they followed a show, and each new one. It can fill the budget quickly. |
| **Allow "keep forever"** | Off | Lets a follower keep a show's stored episodes for good. They are never cleared away, so they can fill the budget. People with **Manage podcasts** always can. |
| **Sponsor skip** | On | Marks sponsor segments in the iPhone, iPad and Android apps, so people can skip them. Each person chooses how. |

Each change is saved as soon as you leave the field or pick a choice. [Skipping sponsors](/podcasts/transcripts-chapters-ai#skipping-sponsors) says what the last setting needs.

## Turn podcasts on and off

Podcasts are on from the first start. They wait for you only when `/data/podcasts` already holds something or cannot be used, because BookOrbit removes files in its podcast folder by its own rules.

While podcasts are off, the page shows one screen: the folder, the budget, what is kept for each follower, and **Turn on podcasts**. Nothing is fetched before you select it.

Once podcasts are on, the page has four tabs, **Settings**, **Storage**, **Feeds** and **Transcripts**, and the **Podcasts** switch at the top of **Settings** turns them off.

Turning podcasts off hides them for everyone, in the browser and in the apps, and stops all fetching. Nothing is deleted: shows, files and everyone's progress stay until podcasts are on again. The page goes back to its first screen, where **Turn on podcasts** brings everything back.

## Give people access

The account editor has a **Podcasts** group with three permissions. Open **Settings > Server > Users & Access**, select a person, then **Permissions**. [Users & Permissions](/users) explains accounts.

| Permission | What it allows |
|------------|----------------|
| **Podcasts** | Shows **Podcasts** in the sidebar. Follow shows that are on this server, and play them. |
| **Add podcasts** | Search the directory, add a feed by its address and import a list. It comes with **Podcasts**. |
| **Manage podcasts** | The podcast settings, storage, feed health and transcription. Delete any shared show, remove an episode's stored file, see everyone's downloads and transcripts in **Jobs**, and hide explicit podcasts for a person. In the iPhone, iPad and Android apps, also remove a transcript, chapters or a summary. |

Deleting a show, and opening an episode's page to remove its file, transcript, chapters or summary, also needs **Podcasts**.

Superusers have all three. Nobody else has any of them after the update. The **Standard** shortcut leaves them out and **Admin** selects them.

A person with **Podcasts** alone can follow what others have added, which suits a family where one person looks after the shows. Give **Add podcasts** to anyone who should bring new ones.

### Hide explicit podcasts for someone

Open the person, then **Restrictions**, and turn on **Hide explicit podcasts**. Shows and episodes that their publisher marks explicit are then left out of search, lists and pages for that person, and they cannot add one.

The switch is there while podcasts are on, for an account that already exists and is not a superuser, and only for people who have both **Manage users** and **Manage podcasts**.

The apps follow too. They remove explicit episodes that person had already downloaded, with their transcripts and summaries, and the iPhone app also takes them off their Apple Watch. An episode that is playing goes once it ends.

## Let the server make transcripts

This step is optional. Without it, transcripts come from publishers and from the iPhone and iPad app on each person's own device. With it, the server writes transcripts itself in the background, for episodes someone has asked to prepare in the iPhone, iPad or Android app, and for new episodes of shows whose **Prepare Episodes** setting in an app is **Always**. Where **Podcast insights** is on and the person has agreed to the server's AI in an app, the summary and chapters can follow with every app closed. [Transcripts, Chapters & AI](/podcasts/transcripts-chapters-ai) says what people see.

**Settings > Server > Podcasts > Transcripts** lists what makes them. Select **Add machine or service** and choose one of two kinds:

| Kind | What it is | Cost and privacy |
|------|------------|------------------|
| **Your own machine** | A small program, the transcript worker, on the server itself or on another computer in your network. | Free, and the audio stays with you. |
| **Paid service** | A transcription service that works the way OpenAI's does. | Costs money, and the audio of every episode it transcribes leaves your server. |

Both need the [encryption key](#the-encryption-key), which BookOrbit uses to keep their keys.

<img src="/images/podcasts/admin-transcripts.webp" alt="The Transcripts tab: how much is waiting, and two machines and a paid service in the order they are asked" class="img-xl img-bordered" />

### Use your own machine

1. Choose **Your own machine**. The dialog shows the command that starts the worker, with a new key already in it. Run it on that machine.
2. Give it a name and the address BookOrbit can reach it at, such as `http://192.168.1.20:8790`.
3. Select **Test**. The first test downloads the speech model, up to 1.2 GB, then has the machine listen to one minute of a known recording and checks the words. It can take some minutes.
4. Select **Add**.

The worker uses the best the machine has:

| Machine | 1 hour of audio takes | Free memory |
|---------|-----------------------|-------------|
| Mac with an Apple processor, outside Docker | About 5 minutes | 1.5 GB |
| NVIDIA or AMD graphics card (x64) | Not measured | 1.5 GB |
| Intel graphics, 11th generation Core or newer | About 5 minutes | 2.5 GB |
| Any other x64 or ARM processor | 8 to 10 minutes | 4.5 GB on x64, 3 GB on ARM |

A Mac, an NVIDIA card or an AMD card listens with Whisper, which writes about 100 languages. Intel graphics and processors use Parakeet, which writes 25 European languages and leaves out episodes in others. A processor that cannot run Parakeet uses a smaller Whisper model, which is slower. An episode can be up to 12 hours and 2 GB.

If you run BookOrbit with the current `docker-compose.yml`, the worker is in it behind a profile. Add two lines to `.env`, run `docker compose up -d`, and give BookOrbit the address `http://transcript-worker:8790` with the same key. If `.env` already has a `COMPOSE_PROFILES` line, add `transcripts` to it after a comma instead:

```dotenv
COMPOSE_PROFILES=transcripts
TRANSCRIPT_WORKER_KEY=paste-a-key-made-with-openssl-rand-hex-32
```

[Transcripts on Your Own Machine](/podcasts/transcripts-own-machine) has the commands for Linux and for a Mac, how to pass in a graphics card, and what to do when a test fails. Set up as above, the worker uses the processor, even on a machine with a graphics card.

:::caution
The key and the audio travel to the worker over plain HTTP. Keep its port, 8790, inside your home network or a VPN, and do not forward it to the internet.
:::

### Use a paid service

Choose **Paid service** and enter its address, your key and the name of the model. The **Monthly limit** starts at 20 hours of audio; at the limit the service rests until the next month, and an empty field means no limit. **Price per hour** is optional and only shown back to you. Select **Test**, then **Add**.

### More than one

You can add up to 10 machines and services. The first that answers takes the next episode, so drag your own machine to the top and let a paid service wait in reserve. Episodes are transcribed one at a time, so a second machine is a reserve and does not make the line move faster. The tab shows what each one is doing, how much it has done this month, and how many episodes are waiting. Removing the last one stops the server making transcripts; the ones it made stay. Adding, changing, reordering and removing are recorded in the audit log.

## The encryption key

Some feeds are personal: an address from a paid membership carries a key of its own, and anyone who sees it can listen. BookOrbit stores those addresses encrypted, and the keys of your [transcription machines and services](#let-the-server-make-transcripts), with a key you make once:

```bash
openssl rand -hex 32
```

Put the result in the `.env` file beside your other secrets, then run `docker compose up -d` so the container picks it up:

```bash
PODCAST_ENCRYPTION_KEY=paste-the-64-characters-here
```

With the Docker image you can mount the key as a file instead and point `PODCAST_ENCRYPTION_KEY_FILE` at it, as with the other keys.

Without the key, public shows work as usual. Four things are refused, with a message that names the variable: adding a [private show](/podcasts/add-and-follow#private-shows), making a show private, importing a list, and adding a machine or service that makes transcripts.

:::caution
Keep this key with your backups. If it is lost or changed, private shows stop updating with **The saved address can no longer be read**, and their episodes that are not stored cannot be fetched. The person who added such a show can delete it and add it again from the publisher's address. Transcription machines and services need their keys entered again.
:::

## Back up

- **The database** holds everything that matters: the shows, who follows what, everyone's place in every episode, transcripts and summaries, and these settings. Back it up as you do now.
- **`PODCAST_ENCRYPTION_KEY`** belongs with that backup, for the reason above.
- **The podcast folder** holds what was fetched from the publishers. Back it up with the database if you have the room.

If you restore the database without the folder, the episodes it lists as stored have no file and do not play. For an episode still listed by a working feed, the first try at playing it fails and the next fetches it anew. For an episode that has left the feed, or whose show is **Not updating** or **Paused**, someone with **Manage podcasts** has to open it and select **More > Remove the stored file**; the next play then fetches it, if the publisher still offers it. A private show's episodes open only for the person who added it, so this works there only when that person manages podcasts.

The folder belongs to BookOrbit. To make room, lower the budget or remove a stored file from its episode's page, rather than deleting files by hand.
