---
title: "Setting Up a Magazine Library"
description: "Choose the Magazines layout, name folders and files so every issue gets its date, and turn it on for a library you already have."
---

Magazine collections grow without a plan. One title came from a subscription and has tidy dates, another was scanned by someone who numbered the files from 1, and a third sits in folders by year because that felt right at the time. BookOrbit can work with all three, as long as it knows that these files are magazines. You tell it once, when you create the library.

:::note[Not released yet]
The **Magazines** layout arrives with the next BookOrbit release. It is not part of v3.12.0.
:::

## Choose Magazines

When you create the library, the **Scanning** section asks **How files become books**. Pick **Magazines**.

<img src="/images/magazines/scanning-magazines.webp" alt="How files become books in the New library sheet, with Folder as Book, File as Book, Series folders and Magazines selected" class="img-lg img-bordered" />

Here is what each choice makes of a folder called `Wired` that holds twelve issues:

| Choice | What you get |
|--------|--------------|
| **Folder as Book** | One book holding all twelve files |
| **File as Book** | Twelve books that do not know each other |
| **Series folders** | Twelve books in a series, numbered by whatever number the file name has |
| **Magazines** | Twelve issues of Wired, in order of their dates |

The layout also sets two smaller things that suit magazines. BookOrbit does not look issues up online by itself, because the sources it asks know books and answer with a book of a similar name. And files you [upload](/adding-books) go into a folder named after their magazine and keep their own file names.

:::caution
Whether a library is **Folder as Book** or **File as Book** cannot be changed later, and **Magazines** builds on **File as Book**. A library that was created with **Folder as Book** has to be deleted and created again, which removes its reading progress and notes. Your files stay where they are.
:::

## Create the library

You need permission to manage libraries. [Creating a Library](/creating-a-library) explains every section of the sheet; these are the ones that matter here.

1. Open **Settings > Libraries** and select **Add library**.
2. Under **Library**, enter a name and pick an icon. Leave the grid shape on **Tall cells**.
3. Under **Folders**, add the folder that holds your magazines, such as `/books/Magazines`. Do not add the folder of a single magazine.
4. Under **Scanning**, pick **Magazines**.
5. Under **Access**, choose who may see the library. Until you do, only superusers can.
6. Select **Create library**. The first scan starts right away.

New issues appear after the next scan. If files arrive on their own, turn on watching or a schedule under **Automation**.

## Arrange the folders

One folder per magazine, one folder per year inside it, and the date in every file name:

```
Magazines/
  Wired/
    2024/
      Wired 2024-03.pdf                   March 2024
      Wired Jul-Aug 2024.pdf              Jul-Aug 2024
      Wired Special December 2024.pdf     Special, December 2024
  The New Yorker/
    2024/
      The New Yorker 2024-03-18.pdf       Mar 18, 2024
  Edge/
    Edge 2024-01 No 391.pdf               January 2024, No. 391
```

That is the layout to aim for with new files, not a condition. The year folders are optional, and `Wired/Wired 2024-03.pdf` is read just as well. They only keep a long run tidy on the disk.

### The folder names the magazine

| Where the file is | Which magazine it belongs to |
|-------------------|------------------------------|
| `Wired/2024/Wired 2024-03.pdf` | Wired. Folders that are a year, a decade or a month are skipped. |
| `Tech/Wired/Wired 2024-03.pdf` | Wired. Folders above the magazine can sort it by topic. |
| `Tech/Wired 2024-03.pdf` | Tech. The file lies directly in that folder, so the folder is taken for the magazine. |
| `Wired/Specials/Wired Gift Guide 2024.pdf` | Wired, and the issue is marked as a special. |
| `Wired UK/Wired UK 2024-03.pdf` | Wired UK. An edition with a name of its own is a magazine of its own. |
| `Wired 2024-03.pdf`, at the top of the library | Wired, from the text before the date. |
| `March 2024.pdf`, at the top of the library | None. It stays a book without a magazine. Give it a folder. |

The same name means the same magazine, also in another library. If two libraries hold a folder called `Wired`, you see one magazine, and can show one library at a time.

### The file name gives the date

Write the year first, or write the month as a word. BookOrbit then rarely has to ask.

| Kind of issue | File name | Read as |
|---------------|-----------|---------|
| Monthly | `Wired 2024-03`, `Wired March 2024` | March 2024 |
| Weekly or daily | `The New Yorker 2024-03-18`, `The New Yorker 18 March 2024` | Mar 18, 2024 |
| A week with two dates | `The New Yorker 8-14 May 2024` | May 8 to 14, 2024 |
| Double issue | `Wired Jul-Aug 2024`, `Wired Dec 2023 - Jan 2024` | July and August, or December and January |
| Quarterly | `Wired Spring 2024` | Spring 2024, placed in April |
| With a number | `Edge 2024-01 No 391`, `Edge 391 (January 2024)` | January 2024, No. 391 |
| Volume and number | `Amazing Stories Vol 4 No 6 September 1929` | September 1929, Vol. 4 No. 6 |
| Special | `Wired Special December 2024`, `Wired Annual 2024` | A special of that month or year |

Months can be written in other languages too, as in `Der Spiegel März 2024`. Tags at the end, such as `[Digital]` or `(True PDF)`, are left out.

A few names can mean two things, and a computer cannot tell which:

| File name | The doubt |
|-----------|-----------|
| `Wired 03-2024`, or `03.pdf` in a folder `2024` | The third month, or the third issue of the year |
| `The New Yorker 03-12-2024` | March 12 or December 3 |
| `Wired 2024-07-08` | July 8. If you meant July and August, write `Jul-Aug 2024`. |

There is no need to rename those. BookOrbit first looks at the other names of the same magazine: if one of them says `14-2024`, the numbers cannot be months. If that does not settle it, it [asks you once](/magazines/issue-dates#answer-one-question).

### Details inside the file

PDFs often carry a title and a date of their own. For magazines, BookOrbit ignores both, since they tend to say `Layout 1` and the day somebody exported the file. The name and the place in the folder always count. A comic archive with a `ComicInfo.xml` is the one exception: its date is used when the file name has none.

### Test a name first

To see what a name will turn into, open the library's **Metadata** section and select **Configure** next to **Regex**. Type a path as it would lie in the library, select **Preview** and read the result.

<img src="/images/magazines/rule-preview.webp" alt="Preview of the path The New Yorker/1928/The New Yorker 1928-03-17.pdf, read as the series The New Yorker and the issue Mar 17, 1928" class="img-lg img-bordered" />

## Check the first scan

As soon as there is one magazine, the sidebar shows **Magazines** under **Browse**. Open it.

<img src="/images/magazines/magazines-grid.webp" alt="The Magazines page with Adventure, Air Wonder Stories, Amazing Stories and Harper's Bazar, each with its covers, number of issues, latest issue and reading progress" class="img-lg img-bordered" />

| What you see | What to change |
|--------------|----------------|
| A magazine called after a topic, such as `Tech` | Several magazines lie directly in that folder. Give each one a folder inside it. |
| One magazine twice | The folders have different names, such as `Wired` and `Wired Magazine`. Use one name, or [merge them](/magazines/troubleshooting#one-magazine-appears-twice). |
| Two magazines mixed into one | Two folders have the same name. Add what tells them apart: `Wired UK`, `Wired USA`. |
| A row called **No date** on a magazine's page | Some names give no clear date. [Issue Dates](/magazines/issue-dates) shows how to settle them. |
| Missing files | Look at **Import** in the **Scanning** section. With **Only these**, every format that is not ticked is skipped. |

## Use it on a library you already have

A library that was created with **File as Book** or **Series folders** can become a magazine library, and keeps its reading progress.

<img src="/images/magazines/magazines-existing-library.webp" alt="The option Files are magazine issues turned on in the Scanning section of an existing library" class="img-lg img-bordered" />

1. Open **Settings > Libraries**, then **Edit library** from the library's `...` menu.
2. Under **Scanning**, turn on **Files are magazine issues** and select **Save changes**.
3. Open **Edit library** again and go to **Metadata**.
4. Select **Apply rules to existing books**.

Step 4 is needed because a scan only reads files that changed. It sets the magazine, the title, the date and the number of every issue from its file name, and leaves locked fields alone.

## A few issues among your books

Three issues of a magazine in a library of novels do not need a library of their own. Open one of them, select **Edit Metadata**, and look for the **Series** row:

<img src="/images/magazines/editor-issue.webp" alt="Edit Metadata for an issue of Amazing Stories: the Series row with the kind Magazine, and the Issue Date November 1928" class="img-lg img-bordered" />

1. Enter the name of the magazine.
2. Set the kind to **Magazine**. The date field now says **Issue date**.
3. Enter the date, such as `November 1928` or `Mar 18, 2024`, and save.

Choosing another kind turns the issue back into a book.
