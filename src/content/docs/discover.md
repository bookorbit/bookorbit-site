---
title: "Discover"
description: "Suggestions for books that are not in your library yet, based on the ones that are."
---

You finish a book you loved, and nothing else on your shelves is quite like it. The usual next step is another tab: a store page, a list, a search for "books like". **Discover** does that lookup inside BookOrbit. It starts from books you already have, asks Audible, and Goodreads if an administrator allows it, what goes with them, and leaves out everything that is already in your libraries.

Discover suggests books. It does not download them. A suggestion can be saved for later, opened on the site it came from, or asked for through [Book Radar](/book-requests).

<img src="/images/discover/discover-for-you.webp" alt="Discover page on the For you tab with suggestions based on a collection, each cover showing its rating from Audible or Goodreads" class="img-bordered" />

Square covers are audiobooks found on Audible, and tall covers are books found on Goodreads.

## Before you start

- The server needs BookOrbit v3.14.0 or later. The iPhone and iPad app needs version 1.16.0 or later.
- Your account needs the **Discover books beyond the library** permission. The **Standard** permission preset does not include it.
- Your account must have no [content restrictions](/users#content-restrictions). Suggestions come from outside the library, where tag and genre filters cannot be applied, so a restricted account does not get Discover at all.

Discover is turned on in a new installation, with Audible as its only source.

The first time you ask for suggestions, BookOrbit shows a notice that names the sites it will contact. Confirm it once and it does not appear again. [What is sent](#what-is-sent-and-where) has the details.

## Where suggestions appear

- **The Discover page**, under **Browse** in the sidebar. It has the filters and your saved and hidden books.
- **The dashboard**, as a shelf called **Beyond your library**. See [Dashboard](/dashboard#beyond-your-library).
- **A book's Details tab**, as a **Beyond your library** button beside **Similar Books**. It looks for books related to that one book. Magazines do not have it.

**See all** on the shelf or the book page opens the Discover page, starting from the same books.

:::note
**Discover Something New** on the dashboard is a different shelf. It picks unread books you already own.
:::

## Get suggestions

1. Open **Discover** and stay on the **For you** tab.
2. Choose what the list starts from in the **Based on** menu.
3. Click **Show suggestions**. If BookOrbit has saved answers from an earlier lookup, they appear without a click.
4. Click **More suggestions** to look further.

### Choose what the list starts from

| Based on | Starts from |
|----------|-------------|
| **Your reading** | Books you rated four stars or more and books you finished, then recent additions when there are not enough of those |
| **Collections** | The books in one of your [collections](/collections) |
| **Smart scopes** | The books in one of your [Smart Scopes](/smart-scopes) |
| **Choose books** | Up to 12 books that you search for and pick |

A list starts from at most 12 books. Unless you picked them yourself, BookOrbit keeps the starting books varied, with no more than two by one author and one from each series. **Your reading** skips books you abandoned or rated below three stars, and follows the libraries chosen for your dashboard.

### Narrow the list

- **All**, **Audiobooks** or **Books** appears when both Audible and Goodreads are on.
- **Any rating** opens a minimum rating for each site. With two sites, **Match ratings** decides whether a book has to pass on every site or on one.
- **Skip later books in a series** hides book two onwards.

Filters only narrow the suggestions that have already loaded. They are remembered in this browser. If nothing is left, clear the filters or load more suggestions.

## Decide about a suggestion

Click a cover to open its details: the ratings, listening time, narrators, description and release date, as far as the site gives them. The line that starts with **Because you** names the book that led to the suggestion.

- **Save for later** puts it on the **Saved** tab.
- **More like this** starts a new list from this book.
- The **Audible** and **Goodreads** buttons open the book on that site.

### Request a book

**Request** appears for people who may use [Book Radar](/book-requests). It opens a card in the same panel, so your place in the list is kept.

<img src="/images/discover/request-card.webp" alt="Details of Station Eleven with a request card showing the library, the format, the matched book and a Get audiobook button" class="img-sm img-bordered" />

1. Check the library and choose **E-book**, **Audiobook** or **Both**.
2. BookOrbit searches its metadata providers for the book. Check the match, and click **Change** if it is the wrong one.
3. Open the language and file type row if you want something specific.
4. Send the request.

**Remember for** followed by the library name keeps your choices for the next request to that library. The words on the send button depend on whether your requests need approval. After that it is an ordinary request, and a check mark on the cover shows that the book has been asked for.

### See less of something

| To stop seeing | Do this |
|----------------|---------|
| One book | Click the crossed-out eye on its cover (**Not interested**). With a mouse it appears when you hover |
| A book you read elsewhere | Open it, then **Not for you?** and **Already read** |
| An author or a series | Open one of the books, then **Not for you?** and **Hide books by** the author or **Hide this series** |
| Suggestions that come from one of your books | Open a suggestion and click **Don't use** beside that book |

A message with **Undo** follows each choice. Later, the **Hidden** tab lists everything you hid and can bring it back. **Restore all** there restores hidden books, but not hidden authors and series.

## Saved and Coming soon

**Saved** keeps the books you saved until you unsave or hide them. A book also leaves the list once it arrives in one of your libraries.

**Coming soon** looks for audiobooks by authors you rated highly or finished, up to 12 of them. Click **Check for new books** to start. Books that are not out yet come first, followed by those released in the last 60 days under **Just out**. Release dates come from Audible, so the tab is missing when Audible is off.

## On iPhone and iPad

<img src="/images/discover/ios-discover.webp" alt="Discover in the iPhone app with For you, Saved, Coming soon and Hidden tabs and a grid of suggestions" class="img-sm" />

Open **Discover** from the **More** tab. The app has the same four tabs, and suggestions also appear on Home and on book pages. Two things differ from the web app: there is one minimum rating instead of one for each site, and quick actions such as **Not interested** open when you press and hold a cover.

The settings below are only in the web app.

## Set up Discover

Open **Settings > Library > Discovery**. It needs the **Metadata config** permission.

| Setting | What it does |
|---------|--------------|
| **Enable discovery** | Turns Discover on or off for everyone |
| **Audible** | Suggests related audiobooks. On by default |
| **Audible marketplace** | The Audible store to ask, `audible.com` by default. Pick the one that sells books in your readers' language |
| **Goodreads** | Suggests books that Goodreads readers also enjoyed. Off by default |
| **Book details** | Shows **Beyond your library** on book pages |
| **Dashboard** | Shows the **Beyond your library** shelf |

At least one source has to stay on while Discover is enabled. Turning off both **Book details** and **Dashboard** turns off the whole feature, including the Discover page.

Goodreads has no public API, so BookOrbit reads its public pages. Lookups are slower than Audible's and can stop working without notice.

:::caution
In BookOrbit v3.14.0, leave **Dashboard** on if people use the Discover page. Turning it off there also stops **Your reading** on that page from finding suggestions; collections, Smart Scopes and chosen books keep working. The fix arrives with the next release.
:::

Then grant **Discover books beyond the library** to the accounts that should have it. See [Users & Permissions](/users#content).

### Clear saved suggestions

BookOrbit saves the answers it gets, for seven days by default, so that opening a page does not ask the sites again. To fetch fresh ones, open **Settings > Library > Metadata > Search Cache** and use **Clear discovery suggestions**. This does not touch anyone's saved or hidden books.

## What is sent, and where

Lookups are made by your BookOrbit server, not by your browser or phone:

- For each book a lookup starts from, the site receives its ID on that site, or its title and author.
- **Coming soon** sends author names to Audible.
- Your ratings, reading history and account name are not sent.
- Covers are fetched through your server too.

The Discover page and the dashboard shelf contact a site only when you ask for suggestions. A book page looks up its suggestions when you open **Beyond your library** there; the iPhone and iPad app does so when the book page opens. Neither happens before you have confirmed the notice.

Following a link to Audible or Goodreads opens that site in your own browser, under its own privacy policy. Requesting a book also searches your metadata providers, as every request does.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| No **Discover** in the sidebar | Ask an administrator to check the permission, your account's content restrictions, and that Discover is enabled. |
| **No matching source books found** | The site does not know the books the list started from. Check their title and author, or choose other books. |
| **All suggested books are already in your libraries** | Load more suggestions, or start from other books. |
| **Suggestions are temporarily unavailable** | The site did not answer. Click **Retry** later. If it only happens with **Your reading** on v3.14.0, check that **Dashboard** is on in the settings. |
| **Lookups are paused for a moment** | The site asked BookOrbit to slow down. Wait a little before trying again. |
| No **Request** button | Your account needs **Request books**, and Book Radar must not be switched off under **Settings > You > Display > Behavior**. |
