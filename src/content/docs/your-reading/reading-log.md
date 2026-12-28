---
title: "Reading Log and Timeline"
description: "Look back at what you read and when, add the sessions BookOrbit missed and keep track of rereads."
---

You read three chapters on your phone over lunch, more on the Kobo that evening and a paperback copy on the train. A month later you want to know when you finished, or why one day shows nothing. BookOrbit keeps each sitting it hears about, and you can add or correct the rest.

<img src="/images/your-reading/reading-timeline.webp" alt="Timeline page listing sessions day by day, with a calendar of the year and totals for the month beside them" class="img-bordered" />

Your reading record appears in three places. All of them show only your own reading and need no special permission.

| Where | What it shows |
|-------|---------------|
| **Reading Log** tab on a book's page | Every session and every attempt for that book |
| **Timeline**, under **Reading** in the sidebar | Every day you read, across all books |
| **History**, under **Reading** in the sidebar | Every read you finished or gave up on |

**History** needs BookOrbit v3.6.0 or later, and **Timeline** needs v3.14.0 or later.

## Where sessions come from

| You read in | How a session is recorded |
|-------------|---------------------------|
| The web reader or audiobook player | Automatically. Five minutes without activity ends the session |
| The iPhone, iPad, Apple Watch or Android app | Automatically |
| KOReader | When the BookOrbit plugin uploads its page statistics |
| A Kobo | When the Kobo syncs the reading activity it recorded |
| A paper book or anywhere else | By hand, with **Add session** |

Sessions shorter than 10 seconds are not kept. A KOReader setup that syncs only your position records no sessions; see [KOReader](/koreader#reading-log-and-book-pages). For what a Kobo reports, see [Kobo](/kobo#reading-activity-and-ratings).

## Look at one book

Open a book and select the **Reading Log** tab.

<img src="/images/your-reading/reading-log-tab.webp" alt="Reading Log tab with totals and a split by app and device, the list of sessions, the attempts and records, and a progress chart" class="img-xl img-bordered" />

**Where you read it** splits your time across the apps and devices, and the chart underneath shows how far you got over time. **Trace** switches that chart to the stretch of the book each session covered. **Timeline** opens the same book on the Timeline, and **Export** saves its sessions as CSV or JSON.

## Add a session

Select **Add session** on the **Reading Log** or on **Timeline**. On **Timeline**, the plus beside a day starts on that date.

<img src="/images/your-reading/add-session.webp" alt="Add session form with date, start time, time spent, end time and an optional progress at the end as a percent or page" class="img-md img-bordered" />

Enter when you started and how long you read, from 1 minute to 24 hours. **Progress at the end** is optional, as a percent or a page number. A session cannot start in the future. Adding one does not mark the book finished or move your reading position.

## Correct or delete a session

On the **Reading Log**, use the pencil to change a session, or the bin twice to delete it. On **Timeline**, open a sitting to change, move or delete it.

A change to a session that came from a device stays, even when the device syncs again. Deleting a session also removes it from [Statistics](/your-reading/statistics) and your streak, and cannot be undone.

## Read a book again

Each pass through a book is an attempt, listed under **Attempts** on the **Reading Log**.

- **Reread** starts a new attempt. You can reset the reading position at the same time; devices that sync may receive that reset.
- **Add a past attempt**, the plus button, records a read from before, with its dates and whether you completed, skimmed or abandoned it.
- **Merge with the previous attempt** joins two attempts that should be one. It needs BookOrbit v3.14.0 or later and cannot be undone.

In the web app, **Reread** and deleting an attempt need the **Edit metadata** permission; see [Users & Permissions](/users).

A second completed attempt shows as **2nd read** in History and counts again toward your reading goal. For books with several formats linked as one, see [Book editions](/book-editions#reading-status-and-statistics).

## Start a book over

On the **Reading Log**, open the **...** menu above the sessions and choose **Reset reading state**. It needs the **Edit metadata** permission.

:::caution
This clears your BookOrbit, Kobo and KOReader progress, the reading sessions and the reading dates for that book. Highlights, notes and book files are kept.
:::

## Browse the Timeline

**Timeline** lists your reading newest first. Sessions with the same book less than 10 minutes apart are shown as one sitting, and sittings under a minute are folded into one line such as **Also opened 1 book briefly**. Books you finished, achievements, highlights and journal entries appear on their day.

Use **Search books** or **Filters** to narrow it by reading or listening, library or device. While you filter by medium or device, finished books, achievements, highlights and journal entries are hidden. **Export** saves one line per session as CSV or JSON.

Days follow the time zone under **Settings > You > Profile**. If none is set, days are counted in UTC and the Timeline offers to use your browser's zone.

## Look back at finished books

**History** lists your finished reads by year, quarter or all time, beside totals, records and your reading goal for the year.

<img src="/images/your-reading/reading-history.webp" alt="History page listing finished books with their dates and sessions, beside totals for reads, books, rereads, pages and hours" class="img-xl img-bordered" />

**Reads** counts every finish and **Books** counts each title once. Skimmed and abandoned books are listed when you switch them on, and are not counted in those totals.

- **Notes and rating** on a read shows its highlights and journal entries and lets you rate it.
- **Export** saves the list as Markdown, CSV or JSON.
- **Share image** makes a picture of a year, quarter or month. Nothing leaves BookOrbit until you save or copy it.
- A book deleted from the library stays in your history. **Remove from history** appears on it if you want the read gone from history and statistics.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| A short visit to the web reader is missing | Sessions under 10 seconds are not kept. |
| KOReader progress moves but no sessions appear | Check that the BookOrbit plugin is installed and has uploaded page statistics. |
| A Kobo session is missing | Sync the Kobo again after reading. See [Kobo](/kobo#reading-activity-and-ratings). |
| Reading shows on the wrong day | Set your time zone under **Settings > You > Profile**. |
