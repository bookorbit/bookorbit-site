---
title: "Duplicate Books"
description: "Find books that are in your libraries more than once, then delete the extra copies, merge them or group them as editions."
---

You imported an old folder on top of the new one, and now some titles are on the shelf twice. One copy has your highlights, the other has the better cover. **Duplicate Books** finds pairs like these, shows the copies side by side and lets you decide what happens to each.

<img src="/images/tools/duplicate-books-page.webp" alt="Duplicate Books after a scan of 523 books, with one ebook and audiobook pair listed on the Same book, other format tab" class="img-bordered" />

The tool is under **Tools > Duplicate Books**. It needs BookOrbit v2.0.1 or later. Merging needs v3.7.0, and the three result tabs need v3.10.0.

:::caution
Deleting removes files from disk and merging moves them. Neither can be undone. Keep a copy of anything you cannot replace; see [Backup and Restore](/backup-and-restore).
:::

## Before you start

| To do this | You need |
|------------|----------|
| Open the tool and scan | **Delete books** or **Merge books** |
| Delete extra copies | **Delete books** |
| Merge copies | **Merge books**, which also needs **Edit metadata** |
| Link copies, or group them as editions | **Edit metadata** |

An administrator grants these under **Settings > Users**; see [Users & Permissions](/users). Deleting, merging and linking also need **Editor** or **Owner** access to the library of every book involved.

## Scan your libraries

1. Open **Tools > Duplicate Books**.
2. Choose **All accessible libraries** or a single library.
3. Set **Similar titles**. It starts at **85% and up**. A lower value finds more possible duplicates, a higher one asks for closer titles.
4. Select **Run scan**. A scan changes no books.

Each result says why the books matched:

| Match | Why |
|-------|-----|
| **Identical** | The books have the same files, byte for byte. |
| **Same ISBN** | Both carry the same ISBN. |
| **Exact match** | The title and authors are the same. |
| **Similar** | The titles are close, an author is shared and the book type matches. |

The threshold applies only to **Similar** matches. Two different numbers of one series are not grouped unless their files are identical. Books that are already editions of each other, and pairs you have dismissed, are left out.

The results are split into **Duplicates**, **Same book, other format** and **Other editions**. [Editions](/book-editions#find-editions-you-already-have) explains what belongs on each tab. Results are gone after a page reload, so scan again if you left the page.

## Compare the copies

Open a row to see the copies field by field: size, formats, ISBN, metadata score, library, your reading progress, date added and folder.

<img src="/images/tools/duplicate-books-compare.webp" alt="An open pair comparing the EPUB and M4B copies of Japanese Gothic field by field, with the audiobook marked Keeping" class="img-xl img-bordered" />

- **Keep** picks a copy to keep in every group: **Best metadata** (the default), **Largest files**, **Most formats**, **Oldest copy** or **Newest copy**. When only one copy has your reading progress or is in a collection, that one is picked. Choose another copy in any group to override it.
- **Why these matched** lists each pair and the reason.
- **Not duplicates** hides every pair in the group from later scans. On the **Other editions** tab it reads **Not editions**.

With a keyboard, `j` and `k` move between groups, the right arrow opens one, `1` to `9` pick the copy to keep, `Space` selects a group and `x` dismisses it.

## Choose what happens to a group

Each open group has an **Action** list:

| Action | What it does |
|--------|--------------|
| **Delete extras** | Deletes the other copies and their files. Nothing moves to the kept book. |
| **Merge into keeper** | Moves the files and everyone's reading data into the kept book. |
| **Link** | Keeps the books separate and groups them as [editions](/book-editions). |

On the **Other editions** tab, **Link** reads **Group as editions**. **Delete extras** is offered on the **Duplicates** tab only.

On the **Duplicates** tab, BookOrbit fills in an action only when the match is certain:

- If you can merge, **Merge into keeper** for identical files or a shared ISBN within one library.
- If you cannot merge, **Delete extras** only when every copy is identical.

Otherwise the list reads **Choose an action**, and a group left like that is not changed.

## Review and run

1. To handle one group, open it, pick an **Action** and select the button beside it, such as **Review merge** or **Review link**.
2. To handle many, tick them and select **Review 3 groups** (the count follows your selection). One run takes up to 1,000 groups.
3. Check the sheet, then confirm. When it lists groups, any copy can be set to **Leave as is**.

<img src="/images/tools/duplicate-books-review.webp" alt="Resolve 1 group sheet showing the two copies of Japanese Gothic, one set to Link and the other marked Main book" class="img-md img-bordered" />

Each group is checked again just before it changes, and a group that changed since the scan is skipped. The run shows its progress and ends each group as **Done**, **Partly done**, **Skipped** or **Failed**, with a reason. Merges, links and bulk deletions are recorded in the audit log.

## What deleting changes

- Every file of a deleted book is removed from disk. There is no trash folder.
- The book's record, metadata and cover are removed, with every reader's collection entries, reading data and device state for it. None of it moves to the kept book.
- In a [read-only library](/network-storage), the files stay and only the record is removed. A later scan can add the file again.
- If a file cannot be removed, the record stays, although other files of that run may already be gone.

## What merging changes

Merging one group opens the same review as **Merge with another book...** on a book page. It shows where each file will go, what reading data moves and which details and tags the kept book gets. A run over several groups uses the default choices without showing them.

- The files move into one folder, usually the kept book's. Books from several libraries end up in one, which the review names before you confirm.
- The other books disappear. Every reader's progress, history, highlights, bookmarks, notes, ratings, shelves and Kobo, Hardcover and StoryGraph sync state move to the kept book.
- Empty details are filled from the other books, and genres and tags are combined.
- Sidecar files and files BookOrbit does not track stay in the old folder.
- With **Remove identical copies** (needs **Delete books**), a moved file that exactly matches one the kept book already has is deleted.

There is no unmerge. If a merge fails part way, BookOrbit puts the files back.

A merge takes up to 10 books, of which only one may have an audiobook. It is not offered in a library set to **File as Book**, which keeps one book per file, or with a read-only library. If other readers would lose access to the book, only someone with **Manage users** can merge it.

## Bring back a dismissed pair

Select **Show 1 dismissed pair** under the results (the count follows), then **Restore this pair**. It can match again on the next scan. Dismissals here are your own and do not affect other people.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| No groups after a scan | Lower **Similar titles** and select **Rescan**. |
| A group has no action filled in | Open it and choose one. |
| **Merge is not available** | Read the rest of the line. **Link** keeps both books and shows them together. |
| A group ends as **Skipped** | Scan again, then review the reason shown. |
| **Delete extras** is missing | Check for the **Delete books** permission, and that you are on the **Duplicates** tab. |
