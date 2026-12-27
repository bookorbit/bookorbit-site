---
title: "Dashboard"
description: "Cards and shelves that show what to read next, and how to add, remove and arrange them."
---

You open BookOrbit with ten spare minutes and no plan. The dashboard answers the first questions: which book you were in the middle of, how long it needs, what to start next, and whether the week is on track. Shelves of covers below the cards hold the rest of the library. Everything on it is personal to you.

This page describes the web app.

<img src="/images/dashboard/dashboard-overview.webp" alt="BookOrbit dashboard with cards for the book in progress, a highlight, a reading goal and streak, and shelves of book covers and magazines" class="img-bordered" />

## Cards and shelves

The dashboard has two kinds of tiles:

- **Cards** are compact tiles that each answer one question: the book you are on, your streak, your yearly goal.
- **Shelves** are rows of covers. Click a cover to open the book.

The greeting at the top follows the time of day and the time zone saved for your account. Two to six cards sit side by side depending on the width of the window. On a phone each row of cards swipes sideways.

A card with nothing to show yet stays out of the way and joins the page by itself:

- **Currently Reading** and **Where Were We** join when you open a book.
- **Your Week** and **Streak** join after your first day of reading.
- **Highlight of the Day** joins with your first highlight.
- **Your Series** joins when you own two books of a series.
- **On Its Way** joins while a book you requested is on its way.

## Cards

A new account starts with nine cards. Three more are available from the editor, see [Customizing the dashboard](#customizing-the-dashboard).

### Currently Reading

<img src="/images/dashboard/card-currently-reading.webp" alt="Currently Reading card showing Snow Crash with 3h 12m left and a Continue button" class="img-md img-bordered" />

A book you have open, with the time left to finish it. A book without a time estimate shows the percentage read instead. Once there is a week of reading to go on, a note such as **About 14 days** or **Done by Friday** says when you are likely to finish.

The arrows step through up to ten open books, and small covers of the others switch the book shown when there is room. **Continue** opens the reader at your place. **Listen** appears for books that have both a readable file and an audiobook.

### Highlight of the Day

<img src="/images/dashboard/card-highlight-of-the-day.webp" alt="Highlight of the Day card showing a quote from Moby Dick with the book title and author" class="img-md img-bordered" />

One of your own highlights, chosen for the day. The refresh icon shows another one when you have more than one, up to ten. Long quotes are shortened; click the text to read it in full. The book row opens the book at that highlight. See [Annotations](/annotations) for how highlights are made.

### Reading Goal

<img src="/images/dashboard/card-reading-goal.webp" alt="Reading Goal card showing 117 books finished, a wall of covers, and the note Goal of 12 met" class="img-md img-bordered" />

The header shows the year, for example **2026 Goal**. The wall holds the covers of books you finished this year, with dashed slots for the books still to go.

**Set goal**, or the pencil icon once a goal exists, opens a **Books per year** field that takes a number from 1 to 999. The goal is saved to your account. A line such as **135 by New Year** projects the year at your current pace and only appears when it is higher than what you have finished. Clicking the wall opens your reading history for that year.

### Pick for Me

<img src="/images/dashboard/card-pick-for-me.webp" alt="Pick for Me card suggesting a book with the reason Short enough for one evening and Start and Again buttons" class="img-md img-bordered" />

A suggestion for a book you have never opened, with the reason in plain words, such as **Short enough for one evening**. Suggestions come from the next book of a series you are reading, your Want to Read list, the book that has waited longest, highly rated books and short books. Only books with a cover are suggested, and magazines never are.

**Start** opens the reader. **Again** shows the next suggestion, and the header counts them (**1 of 5**). When every book has been opened the card says so.

### Streak

<img src="/images/dashboard/card-reading-streak.webp" alt="Streak card showing 9 days in a row, the best streak, and a heatmap of recent weeks" class="img-md img-bordered" />

Listed as **Reading Streak** in the editor. It shows how many days in a row you have read, your best streak, and a heatmap of recent weeks, as many as fit up to a year. The line under the number reads **Today is counted**, or **Read today to make it 10** when today has no reading yet. Hover a day for details; nothing on the card is clickable.

### Your Authors

<img src="/images/dashboard/card-your-authors.webp" alt="Your Authors card showing five author portraits and the covers of one author's books, two tagged Unread" class="img-md img-bordered" />

Up to five authors, chosen by how many of their books you have opened, or by how many you own until you have opened any. Authors with several books and a portrait come first.

Click a portrait to switch author. The name opens the author page. The covers underneath put unread books first, tagged **Unread**, and the line at the side counts them (**2 unread of 11**).

### Your Week

<img src="/images/dashboard/card-your-week.webp" alt="Your Week card showing seven days as stacked covers with the minutes read on each day" class="img-md img-bordered" />

The last seven days as stacked covers, up to three books a day, with the time read on each day. The header compares the week with the one before, for example **1h 36m, 5h 38m less than last**. A day opens your reading history.

### Time to Read

<img src="/images/dashboard/card-time-to-read.webp" alt="Time to Read card with 15m, 30m, 1h and 2h buttons and three books, two with Finish it buttons" class="img-md img-bordered" />

Answers the question of what can be finished tonight. Pick a sitting of **15m**, **30m**, **1h** or **2h**. The card lists three books: the ones that fit in the sitting first, each with a **Finish it** chip, then books that a sitting would move forward by a percentage (**+12%**) with the time **left after**. Books come from the ones you have open, plus short books you have not started. A row opens the reader.

The sitting length is remembered in this browser only.

### Your Series

<img src="/images/dashboard/card-your-series.webp" alt="Your Series card showing the Harry Potter series with seven covers and a Continue button" class="img-md img-bordered" />

One series at a time, taken from series where you own more than one book. Series you are reading come first. The arrows move between them (**1 of 5**).

The line under the title says where you are (**Reading book 2 · 1 of 7 read**, or **Book 4 is next**), and the word follows the series, so a manga series says volume. Books you do not own appear as dashed slots with an **N missing** tally. **Continue** or **Start** opens the reader, and a finished series offers **Open series**.

### Cards that start switched off

- **Monthly Challenge**: one small goal for the month, such as **Under 200 pages** or **A genre new to you**, with covers of books that would meet it. The header shows the month, for example **December Challenge**.
- **Where Were We**: a three-line recap of the last chapters before the place where you stopped, for the book you read most recently. It works for EPUB books and needs an administrator to turn on AI, see [AI features](/ai/overview). Without AI the card says so.
- **On Its Way**: up to three of your [book requests](/book-requests) with their state, from **Waiting for approval** to **Ready to read**. It is only offered to people who can request books and hides itself when nothing is coming.

### Get Started

New accounts under 30 days old see a **Get Started** card until every step is done or the card is closed. The steps are:

1. **Open your first book**
2. **Set a reading goal**, shown only while the Reading Goal card is on the page
3. **Connect your e-reader**, shown to people who may use [Kobo](/kobo) or [KOReader](/koreader) sync
4. **Get the mobile app**, which offers the App Store and Google Play

The header counts the steps done. **Close Get Started** hides the card for good on your account.

## Shelves

<img src="/images/dashboard/shelf-recently-added.webp" alt="Recently Added shelf with magazine covers, several stacked with a badge counting the new issues" class="img-lg img-bordered" />

| Shelf | What it shows |
|-------|---------------|
| **Discover Something New** | A random pick of books you have not started |
| **Recently Added** | The newest books in your libraries. Issues of one magazine that arrived together collapse into a stack such as **6 new issues** |
| **Continue Reading** | Books you are in the middle of, most recently read first |
| **Continue Listening** | Audiobooks you are in the middle of |
| **Want to Read** | Books you marked as Want to Read |
| **Up Next in Series** | The next book in each series you have been reading |
| **Smart Scope** | Any of your [Smart Scopes](/smart-scopes), titled with the scope's name |
| **Beyond your library** | Books you do not own yet, suggested by outside sites. See [below](#beyond-your-library) |
| **Collection** | Any [collection](/collections) you can see, titled with the collection's name, in the order its books were added |

A new account shows **Discover Something New**, **Recently Added**, **Continue Reading** and **Continue Listening**. **Want to Read** and **Up Next in Series** start switched off. **Continue Reading** and **Continue Listening** stay hidden until there are books to continue, which is three on an account that has never saved its own arrangement. A shelf with no books is never shown.

Each shelf shows one, two or three rows of covers, with two at most on a phone. When a shelf holds more than fits, **See all** and **Show less** open it in place, and on wider screens arrows appear when you hover over it. The **See all** link of a Smart Scope or Collection shelf opens that scope or collection.

You can have up to eight shelves, not counting **Beyond your library**. Each shelf type can be on the page once, and each Smart Scope and each collection once. A shelf follows its Smart Scope or collection when that is renamed, and leaves the page when it is deleted or no longer shared with you.

<img src="/images/dashboard/shelf-discover-something-new.webp" alt="Discover Something New shelf with five book covers" class="img-lg img-bordered" />

### Beyond your library

Every other shelf shows books from your libraries. **Beyond your library** shows related books you do not have, from Audible and, if an administrator allows it, Goodreads.

<img src="/images/discover/beyond-your-library-shelf.webp" alt="Beyond your library shelf with suggested books, marked with the icons of Audible and Goodreads" class="img-lg" />

It starts from books you rated highly or finished in your dashboard libraries. The shelf contacts the sites only when you click **Show suggestions** or **More suggestions**; otherwise it shows answers BookOrbit has already saved. Click a cover for details, or **See all** to open the [Discover](/discover) page.

The shelf is added at the end of your shelves by itself, and you can move or remove it like any other. It needs BookOrbit v3.14.0 or later and the **Discover books beyond the library** permission, and an administrator can turn it off for everyone.

## Customizing the dashboard

Click **Customize dashboard** at the top right of the page. Every card and shelf gets a grip and an X, and an **Edit your dashboard** tray opens at the bottom with everything you can still add.

<img src="/images/dashboard/edit-your-dashboard.webp" alt="The dashboard in editing mode, with a grip and an X on each card and the Edit your dashboard tray along the bottom" class="img-bordered" />

- **Remove** a card or shelf with its X.
- **Add** one from the tray: click its **Add** button, or drag it onto the page.
- **Move** a card or shelf by its grip. With the keyboard, focus the grip and use the arrow keys. On a touch screen, press and hold first.
- **Rows** of a shelf are set with its **1**, **2** and **3** buttons.
- **Smart Scope** and **Collection** in the tray each open a menu of the ones that are not on the page yet.

**Options** in the tray holds settings for the whole dashboard:

- **Dashboard libraries**: **All accessible libraries**, or a chosen set. At least one library must stay selected. The cards and shelves reload for the new set.
- **Shelf layout**: **Wide rows**, or **Two columns** where shelves can sit side by side. Two columns is the default and only applies when the window is wide enough for three card columns. Audiobook shelves never share a row with book shelves.
- **Sync shelves across sessions**: saves your shelves to your account instead of this browser.

**Reset to default** restores the nine default cards and four default shelves, with Two columns. It leaves the library selection, your reading goal and the sync setting alone. Nothing is saved until **Done**, and **Cancel** discards the changes. Leaving the page with unsaved changes asks first. On a narrow screen the editor becomes a list.

### Where settings are saved

| Setting | Saved in |
|---------|----------|
| Which cards are on, their order, dashboard libraries, reading goal, Get Started closed | Your account, so it follows you to other devices |
| Shelves and their order | This browser, unless **Sync shelves across sessions** is on |
| Sitting length on Time to Read | This browser |

:::tip
A different browser or a private window shows the default shelves until the shelves are synced or set up again there.
:::

### If you used the earlier dashboard

The web dashboard no longer offers Reading DNA, Neglected Gems, Reading Rhythm, Diversity Score, Library Overview, Year Projection and The Long Wait. A saved layout keeps the cards that still exist and drops the rest. The year projection now appears on the Reading Goal card as a line such as **135 by New Year**.
