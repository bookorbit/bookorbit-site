---
title: "Renaming and Missing Files"
description: "Bring file names back in line with your naming pattern, and clear out records and covers that no longer match anything on disk."
---

You fixed an author's spelling across a shelf of books, and the folders on disk still carry the old one. Or you deleted a folder outside BookOrbit, and the books still sit in the library with nothing behind them. **Bulk Rename** handles the first case and **Missing Resources** the second.

<img src="/images/tools/bulk-rename-page.webp" alt="Bulk Rename preview for Main Library with four pending renames, and The Infection open showing its folder today and after the rename" class="img-bordered" />

Both tools are under **Tools**. Bulk Rename needs BookOrbit v2.0.1 or later, and Missing Resources v2.8.0 or later.

:::caution
Bulk Rename moves real files. Missing Resources deletes records and cover folders. Neither has an undo button.
:::

## Before you start

| Tool | Permission |
|------|------------|
| **Bulk Rename** | **Manage libraries** |
| **Missing Resources** | **Delete books** |

An administrator grants these under **Settings > Users**; see [Users & Permissions](/users). Both change things only in libraries where you have **Editor** or **Owner** access.

## Rename files in bulk

A library is listed when **Rename files after metadata changes** is on and the library is not read-only. Turn the setting on under **Settings > Libraries > Edit > File updates**; see [Creating a Library](/creating-a-library#file-updates). With it on, editing a book's title, author, series or year renames its files. Bulk Rename catches up the books that are still behind, such as after you turn the setting on or change the pattern.

The preview uses the library's naming pattern, or the server's default from **Settings > File Naming**.

1. Open **Tools > Bulk Rename** and choose a library. Loading the preview moves nothing.
2. Look through **Changes**. Select a book to compare **Today** with **After rename**, and to see which part of the pattern moves it.
3. Untick a book, or select **Skip**, to leave it as it is.
4. Select **Apply 4 renames** (the count follows your selection).
5. Check the totals, then select **Rename 4 files**.

<img src="/images/tools/bulk-rename-confirm.webp" alt="Confirmation asking to rename 4 files on disk, with 3 books held back as conflicts and 476 left untouched" class="img-md img-bordered" />

With a keyboard, the up and down arrows move between books and `s` skips one. While the run is going, **Stop after this file** ends it early. One run at a time can work on a library, and other library operations are refused until it ends.

### What renaming changes

- All of a renamed book's files and sidecar files move to their new names, and folders left empty are removed.
- BookOrbit updates its paths. The book keeps its reading progress, highlights and collections.
- Nothing is written inside the files.

To undo a rename, change the metadata or the pattern back and rename again.

:::caution
Up to BookOrbit v3.14.0, a rename in a **Folder as Book** library can move a book into the folder of another copy of it, with the same title and first author. The two then become one book, and renaming back does not separate them. Sort such copies out with [Duplicate Books](/tools/duplicate-books) first.
:::

From the next BookOrbit release, a rename never merges two books. If the rename after a metadata edit, or **Write to File & Rename**, would do that, the files keep their names and BookOrbit tells you why. If the two are one book, merge them with [Duplicate Books](/tools/duplicate-books).

### Conflicts are held back

A book is listed under **Conflicts**, and left alone, when renaming it would:

- Give two books, or two files of one book, the same path.
- Land on a file that belongs to another book.
- In a **Folder as Book** library, move it into a folder that another book holds, or would share. From the next release, this includes another copy of the same book, with the same title and first author. If the two are one book, merge them with [Duplicate Books](/tools/duplicate-books).

<img src="/images/tools/bulk-rename-conflict.webp" alt="Conflicts tab showing a read-aloud EPUB that would take the same name as the plain EPUB of the same book, so the book is held back" class="img-bordered" />

The picture shows a read-aloud EPUB that would take the same name as the plain EPUB beside it. Change the metadata or the naming pattern so that the two names differ, then open the preview again.

## Clear missing resources

**Missing Resources** has three lists:

| List | What is in it |
|------|---------------|
| **Missing books** | Books a library scan marked as missing. |
| **Broken covers** | Books that claim a cover whose file is gone. |
| **Orphaned cover folders** | Cover folders left by books that are no longer in BookOrbit. |

<img src="/images/tools/missing-resources-page.webp" alt="Missing Resources after a cover check, with Missing books, Broken covers and Orphaned cover folders all at zero" class="img-bordered" />

**Missing books** fills in without a check. For the other two, select **Run check**, which removes nothing. Its results last for 30 minutes and are lost when the server restarts.

:::tip
A missing book is often a folder that moved or a share that was not mounted. Put the files back and rescan before you clean anything; see [Adding Books](/adding-books#a-book-shows-as-missing-after-moving-files-on-disk) and [Network Storage](/network-storage).
:::

### Clean entries

1. Open a list and tick rows. **Select all 12 matching entries** (the count follows the list) reaches the pages you cannot see.
2. Select **Clean 12 selected**, read the message, then select **Clean**.

| List | What cleaning removes | Also needs |
|------|-----------------------|------------|
| **Missing books** | The books, their metadata and covers, and every reader's data for them | Nothing more |
| **Broken covers** | The cover reference, so the book shows no cover | **Edit metadata** |
| **Orphaned cover folders** | The folders, from disk | **Manage libraries** |

Cleaning cannot be undone. No book file is deleted: missing books are removed from BookOrbit only, and a book whose files have returned is kept, with a message to rescan its library.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| **No libraries have file rename enabled** | Turn on **Rename files after metadata changes** for a library that is not read-only. |
| A book is under **Conflicts** | Open it to see where it would move, and which other copy uses that folder. |
| **No pattern** beside a book | Set a naming pattern under **Settings > File Naming**. |
| **Run the cover check first** | Select **Run check**. |
| A tool is not listed under **Tools** | Ask for the permission in [Before you start](#before-you-start). |
