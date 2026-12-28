---
title: "Magazine Fixes & Limits"
description: "What to do when an issue is in the wrong year, a magazine shows up twice or files are missing, and what BookOrbit cannot do with magazines yet."
---

Almost everything that goes wrong with magazines is a name that was read differently from how it was meant. Find what you see in the headings below.

## Dates

### Issues sit in a row called "No date"

Their names give no clear date. Select **Issue dates** in that row. If it asks a question, the answer dates several issues at once; for the rest, [type the dates or fill them in order](/magazines/issue-dates#fill-in-dates-in-order).

### An issue is in the wrong year or month

| What you see | Why | What to do |
|--------------|-----|------------|
| Issue 3 of a year is shown as March | The name looks like `2024-03`, which nearly always means a month. | [Change how such names are read](/magazines/issue-dates#when-the-usual-reading-is-wrong), once for the whole magazine. |
| A double issue for July and August is shown as July 8 | `2024-07-08` is a full date. | Rename it to `Jul-Aug 2024`, or correct the date. |
| An issue stands in January, but came out later | Only its year is known. | Type the month. |
| A winter issue is in January, not in December | Winter has its place in January of the year in the name. | Type `December 2023` if that is when it came out. |

### A date you typed has changed

The file was renamed, or someone selected **Apply rules to existing books**. Type it again and lock it. [What keeps your dates](/magazines/issue-dates#what-keeps-your-dates-and-what-replaces-them) has the details.

### The Issue dates button is missing

You need permission to edit metadata in the library. An administrator can give it to you under [Users](/users).

## Magazines

### One magazine appears twice

The folders have different names, such as `Wired` and `Wired Magazine`. Either give both the same name and scan, or keep the files as they are and join the magazines in BookOrbit: open **Tools > Name Cleanup** (**Entity Manager** before v3.15.0), choose **Series**, select both and merge them. New files in either folder then join the magazine that is left.

The same place renames a magazine for good, for example from `wired_us` to `Wired`.

### Two magazines are mixed into one

Their folders have the same name. Rename one of them, such as `Wired UK`, and scan.

### A magazine is called "Tech", "English" or after another folder

Its files lie directly in that folder. Give the magazine a folder of its own inside it.

### A whole magazine shows up as one book

The library was created with **Folder as Book**, which makes one book of every folder. This cannot be changed later. Create the library again with **Magazines**; [Setting Up a Magazine Library](/magazines/library-setup#choose-magazines) says what is lost and what is kept.

### An issue is on the Series page, or nowhere

If it is on the **Series** page, its kind is not **Magazine**. [Change it](/magazines/library-setup#a-few-issues-among-your-books) for a single issue, or turn on **Files are magazine issues** [for the whole library](/magazines/library-setup#use-it-on-a-library-you-already-have).

If it is only in the library, it belongs to no magazine. The file lies at the top of the library and its name starts with the date. Put it into a folder.

### "Magazines" is not in the sidebar

It appears when there is at least one magazine that you may see. Check that the library has **Files are magazine issues** turned on under **Scanning**, and that the first scan is done.

## Files

### The same issue is there twice

One file is one issue. A PDF and an EPUB of the same issue, or two scans of it, are two issues with the same date. Keep the one you like better, or keep both.

### Every issue has the same long title

The title is the file name, so that you can find the file again. The magazine pages show the date instead. In [other apps](/magazines/overview#what-works-where), the title is what you see, which is one more reason to put the date into the file name.

### A cover is wrong or missing

The cover is the first page of the file. If that is an advertisement or a blank page, open the issue, select **Edit Metadata** and choose another picture.

### The details are those of a novel

Someone searched for metadata by hand. The sources BookOrbit asks know books, and for an issue they offer whatever has a similar name. Remove what is wrong under **Edit Metadata**. A library with the **Magazines** layout does not search on its own.

## Not possible today

To save you the search, these do not exist in BookOrbit at the moment:

- downloading new issues from a subscription, or requesting an issue
- telling you which issues are missing
- looking up issues online, or finding a magazine by its ISSN
- finding or reading single articles, apart from searching the text of an open issue
- deleting old issues on their own
- years, issue dates and the **Issue dates** window in the phone and tablet apps
- sending PDF issues to a Kobo
