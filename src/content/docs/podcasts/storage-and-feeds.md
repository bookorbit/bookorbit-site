---
title: "Podcast Storage & Feeds"
description: "Which episodes your server keeps and fetches, when it removes them, how often it checks each feed, and what happens when a feed stops answering."
---

A server that fetched every episode of every show would soon fill its disk, and one that fetched nothing would make everyone wait at every play. BookOrbit sits between the two. It keeps what people are likely to play next, fetches the rest when someone asks, and clears out what nobody has played for a while.

This page is for whoever looks after the server. The numbers it mentions are set in **Settings > Server > Podcasts**; [Setting Up Podcasts](/podcasts/set-up#set-the-budget-and-what-is-kept) lists them.

## What the server keeps

Each follower chooses, for each show, what the server keeps ready for them under **Keep on server** on the show's page:

| Choice | What the server does |
|--------|----------------------|
| **Server default** | Whatever the administrator set under **Keep for each follower**. At first that is the latest episode. |
| **Nothing** | Fetches an episode only when someone presses play. |
| **Latest 1**, **Latest 3** and so on | Keeps that many of the newest episodes, fetching each new one as it comes out. Up to **Most a follower may keep**. |
| **Every new episode** | Keeps every episode that has arrived since you started following the show, and each new one as it comes out. Offered only when the administrator allows it. |

Several people keeping the same episode costs nothing extra: there is one file for everyone.

### Keep forever

Turn on **Keep forever** on a show's page to build an archive of it. Every episode the server has stored of that show then stays, whatever the budget, until someone removes it by hand. The switch does not change what is fetched: to collect everything the show publishes, choose **Every new episode** as well.

People with **Manage podcasts** can always turn it on. Everyone else can once the administrator turns on **Allow "keep forever"**. The episodes stay as long as one person who follows the show has it on; turning it off, or unfollowing, puts them back under the normal rules. Turning **Allow "keep forever"** off later stops new ones only: switches already on stay on until the follower turns them off or unfollows.

## When an episode is fetched

The server fetches an episode file for one of three reasons, in this order of priority:

1. **Someone pressed play** in the browser or the app.
2. **A phone or tablet asked for it**, to download it, or the server needs it to make a transcript.
3. **A keep rule wants it.** Keep rules are looked at after a feed check that finds a change, whenever someone follows a show or changes their choice, and once an hour.

**Fetch at the same time** limits how many files download at once, and the server takes at most two at a time from one publisher. A file can be up to 2 GB. BookOrbit checks that it really is audio, by its content rather than its name: MP3, AAC, M4A, Ogg, Opus, WAV and FLAC are kept.

A download that fails is tried up to six times in all, waiting 1 minute, 5 minutes, 30 minutes, 2 hours and then 12 hours between tries. Some failures are final at once: the publisher has taken the episode down or refuses the request (a login, forbidden or not found answer), the address points to a private network, the file is too large, or it is not audio. Pressing play on a failed episode tries again, unless the publisher has taken it down.

<img src="/images/podcasts/jobs-downloads.webp" alt="Jobs showing two podcast downloads running, one marked For playback and one For a keep rule, and two queued" class="img-xl img-bordered" />

Every download is listed in **Jobs** as **Podcast download** and marked, while it runs, **For playback**, **For a device** or **For a keep rule**.

## When files are removed

Room is made on its own, in this order:

1. **Unused files.** A file nobody keeps goes once **Remove unused files after** has passed since it was last fetched or played. This happens whatever the budget.
2. **Over the budget**, more files nobody keeps go, least recently played first.
3. **Still over the budget**, files that someone keeps go too, least recently played first.

While storage is over the budget, keep rules wait and fetch nothing ahead. When files that someone keeps had to go, the rules wait until there is real room again, so the server does not fetch the same episodes over and over.

Some files are never removed this way. A file is **protected** when:

- someone is partway through the episode and has played it in the last 60 days, has starred it, or has it in Up Next in the app
- someone who follows the show has **Keep forever** on
- [the publisher took the episode down](#episodes-the-publisher-takes-down), or the show's feed keeps failing, so the server's copy may be the last one
- the server has been asked for its transcript and has not made it yet
- it is the source of a transcript a phone made

A file that was played or fetched in the last hour is not removed either.

A show that nobody follows any more is cleared away. After 7 days its files that are not protected are removed. After 30 days the show is deleted, with its episodes, everyone's place in them, and their transcripts and summaries, unless it is a shared show with a file that may be the last copy. Following it again before then keeps it.

<img src="/images/podcasts/admin-storage.webp" alt="The Storage tab: room used of the budget, how much is being kept, the number of files and the shows by size" class="img-xl img-bordered" />

The **Storage** tab shows the room used against the budget, how much is **Being kept**, the number of files, and the shows by size. Private shows count in the totals, but are never listed. The line under the totals says how room is being made right now.

To remove one file yourself, open its episode in the browser and select **More > Remove the stored file**. It goes at once, even when someone keeps it or is listening; everyone's place stays. While the publisher still offers the episode, playing it fetches it again, and a keep rule that still wants it can fetch it again by itself.

## When storage is full

When the episodes people keep do not all fit in the budget, nothing is fetched ahead, and when the protected files alone take more room than the budget, nothing more can be removed:

- Keep rules are put on hold, so nothing is fetched ahead until there is room.
- Pressing play still fetches an episode, up to a hard limit: the budget plus a tenth of it, and at least 2 GB more. A 20 GB budget stops at 22 GB, a 100 GB budget at 110 GB.
- Past that limit, play only works for episodes that are already stored. Pressing play on any other shows **Podcast storage on this server is full**.

Everyone with **Manage podcasts** gets the notification **Podcast storage is full**, at most once a day. Raise the budget, or remove large files by hand with **More > Remove the stored file** on an episode's page. The **Storage** tab's list of shows, largest first, shows where the room went.

## How often feeds are checked

Each feed is checked on a schedule of its own. BookOrbit looks at the gaps between the show's last ten episodes and checks about eight times in a typical gap, but not more often than every 30 minutes and not much less often than once a day. So a daily show is checked every few hours, and a monthly one once a day. A show with fewer than three episodes is checked every hour; one with nothing new for 90 days, once a day.

Shows that someone follows are checked, and a shared show that nobody follows is still checked until it is cleared away. Checking is polite: the server asks only for a feed that has changed since the last time, and sends at most two requests at once to one publisher.

**Check for new episodes**, in a show's **Actions** menu, checks it now, for anyone who follows it. It can be used once a minute per show.

## When a feed fails

<img src="/images/podcasts/admin-feeds.webp" alt="The Feeds tab with one feed Not updating, one Having trouble and the rest Up to date" class="img-xl img-bordered" />

A feed can stop answering for a day or for good. Each show's state is in its row, and the show's page carries a note once it is **Not updating** or **Paused**:

| State | What it means |
|-------|---------------|
| **Up to date** | The last check worked. |
| **Having trouble** | One to three checks in a row failed. |
| **Not updating** | Four or more failed. A feed that asks for a login, or whose saved address cannot be read, is shown this way at once. Followers get a notification, unless they turned **New episodes** off for the show. |
| **Paused** | Ten or more failed over at least 14 days, or the publisher said the feed is gone. Checking stops, and followers get a second notification. |

After each failure, the next check waits twice as long as the one before, up to a day. One check that works brings the show back to **Up to date**. A feed that asks for a login stays at **Not updating** until it works again.

Episodes already stored still play, whatever the state. A paused show gets no new episodes, though those already listed can still be fetched while the publisher serves their files. It is not checked again until someone selects **Check again** on its page, or on the **Feeds** tab of **Settings > Server > Podcasts**. The **Feeds** tab lists every shared show with its state, when it was last checked and the last problem; **Needs a look** and **Paused** narrow the list.

The reasons a check fails, as the tab shows them:

| Problem | What to look at |
|---------|-----------------|
| **Slow to answer**, **The publisher did not answer** | Usually passes. The server keeps trying. |
| **The feed's web address could not be found** | The publisher's domain is gone or mistyped. |
| **The secure connection to the feed failed** | The publisher's HTTPS setup or certificate is broken. |
| **The address points to a private network** | BookOrbit does not connect to private or local addresses. |
| **The publisher refused the request** | The publisher blocks the request; check the address in a browser. |
| **The publisher took the feed down** | The show has ended or moved. Look on its website for a new address and add that. |
| **The feed asks for a login** | Use the personal address from the publisher. |
| **The address no longer returns a feed** | The address now leads to a web page. |
| **The saved address can no longer be read** | The [encryption key](/podcasts/set-up#the-encryption-key) has changed. |

## Episodes the publisher takes down

When an episode disappears from the feed, BookOrbit keeps it in the list, with a note on its page that the publisher took it out. If the server has its file, it still plays, and the server never removes that file to make room: it may be the last copy. The same goes for the files of a show whose feed keeps failing. If the server has no file, pressing play tries the address the feed gave before, and the player says so when the publisher no longer offers the file.

Many feeds list only their newest episodes, so an old one drops off the end each time a new one comes out. BookOrbit does not count that as taken down, and such a file is cleared away like any other. When it cannot tell the two apart, it keeps the file. To hold on to a show like that, turn on [**Keep forever**](#keep-forever).

## What publishers see

For the shows on your server, publishers see the server and nobody behind it. Feeds, episode files, artwork, chapters and transcripts are all fetched by the server, and episode notes are shown without their pictures. Each request names itself `BookOrbit/` and the server's version, and carries nothing about who listens. A login is sent only when it is part of the feed's own address, and only to that publisher's site.

Before a show is added there is one exception: the pictures in search results, in suggestions and in a feed preview are loaded by your own browser or app, straight from Apple or the publisher, which then see your network address.

Following a link in an episode's notes, or **Open website** on a show's page, visits the publisher's site from your own browser, as any link does.

A feed can be up to 32 MB. Larger ones are refused with **The feed is too large to read**.
