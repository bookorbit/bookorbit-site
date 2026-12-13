---
title: "Issue Dates"
description: "What the No date row means, how one answer dates many issues, how to fill in dates in order, and how to correct a single issue."
---

Somebody named nine files `Amazing Stories 04-1928` to `Amazing Stories 12-1928`. You look at the covers and know at once that these are months. The names alone do not say so. Another magazine uses exactly the same pattern for issue 4 to issue 12 of a year, and a program that picks one of the two is wrong half of the time, in silence.

So BookOrbit does not guess. An issue that it cannot date for certain goes into a row called **No date** on its magazine's page, where you can see it, and you settle it in the **Issue dates** window. In the case above that takes one click for all nine.

## The No date row

<img src="/images/magazines/undated-issues.webp" alt="The No date row on the page of Amazing Stories with 15 issues: 9 need one answer, 6 give no date, and the Issue dates button" class="img-lg img-bordered" />

The row tells you what kind of work is waiting:

- **Need one answer**: the names hold a date that can be read two ways. One question settles them all.
- **Give no date**: there is nothing to read, as in `scan_0043.pdf`. These need a date from you.

Undated issues can be opened and read like any other. Nothing forces you to date them.

Select **Issue dates** in the row, or at the top of the page. You need permission to edit metadata in the library; without it, the button is not there.

## Answer one question

<img src="/images/magazines/issue-dates-question.webp" alt="The Issue dates window for Amazing Stories asking what the 04 in 04-1928 means, with the answers A month and An issue number, above a list of the undated files" class="img-xl img-bordered" />

The question shows a piece of a real file name and what each answer would make of it. The boxes below hold both readings until you decide. Choose one, and the dates appear:

<img src="/images/magazines/issue-dates-answered.webp" alt="The same window after choosing A month: nine files dated from April to December 1928, and the button Save 9 dates" class="img-xl img-bordered" />

Look down the list. If the dates match the covers, select **Save**. If they do not, select **Change** and choose the other answer. Nothing is stored until you save.

BookOrbit remembers the answer for this magazine. New files with such names are dated the same way, and you are not asked again. If the magazine is in more than one library, the answer counts in all of them.

These are the questions that can come up:

| The name ends like | The question |
|--------------------|--------------|
| `04-1928`, or `04` in a folder `1928` | Is 04 a month or an issue number? |
| `03-12-1927` | Which number is the month? |
| `1923-07-08` | Is 08 a day or a second month? Asked only if other files of the magazine are named like `1923-07`. |

Often there is no question, because the files answer it themselves. One name with `14-1928` proves that the numbers are not months, and one with `03-25-1927` proves that the month comes first.

### When the usual reading is wrong

A name like `Wired 2024-03` is read as March 2024 without asking, since that is what it nearly always means. If your magazine numbers its issues this way, open **Issue dates** and choose **All**. The window says how such names are read and has a **Change** button.

## Fill in dates in order

Four scans without any date, but you know they are January to April 1929. Type one date, and let BookOrbit count on from there:

<img src="/images/magazines/fill-in-order.webp" alt="Four scan files selected in the Issue dates window, with the first date January 1929, every month, and the button Fill January to April 1929" class="img-xl img-bordered" />

1. Tick the issues, from the first to the last. They are filled in the order of the list.
2. Type the date of the first one behind **from**.
3. Choose the time between two issues: a day, a week, two weeks, a month, two months, a quarter or a year.
4. Select **Fill**. The button names the first and the last date, so you can check it before you press.
5. Look at the covers beside the dates, correct what is off, and select **Save**.

If an issue was never published, fill the run up to the gap first, then start again after it.

## Type a single date

Every field in the window can be edited, also under **All**, where the issues that have a date are.

| Field | What to enter |
|-------|---------------|
| **Date** | The date on the cover: `December 1930`, `Mar 12, 1927`, or only `1930` if that is all you know. For a double issue, `Jul-Aug 2024`. |
| **Number** | The issue number, such as `57`, or `7-8` for a double number |
| **Name on the cover** | What the issue is called if it is more than a date, such as `Fall Quarterly` |
| **Special** | Ticked for annuals, gift guides and other extras |

Write the month as a word if there is any doubt. `04/03/1928` is a different day in different countries, and the field says so instead of picking one.

A single issue can also be changed on its own page, under **Edit Metadata**. The date is in the field **Issue date**.

## How issues are ordered

Issues are sorted by date. What the date does not say is filled in like this:

- **A month without a day** comes at the beginning of that month. A year without a month comes at the beginning of the year.
- **A season** has a fixed place: winter in January, spring in April, summer in July, fall in October. `Winter 2023-2024` belongs to January 2024.
- **A double issue** takes the place of its first month or day.
- **A special** stands beside the regular issue of the same date, and is marked **Special**.
- **Two issues of the same date** are ordered by their number.
- **An issue without a date** comes last when the oldest is first, and at the top when the newest is first, so you do not miss it.

### Magazines with numbers only

Some magazines have nothing but numbers: `Edge 391.pdf`, `Edge 392.pdf`. If no issue of a magazine has a date, there is no **No date** row and nothing is asked of you. The issues form one list by number, with the highest first.

A year folder helps here. `Edge/2024/Edge 391.pdf` is known to be from 2024 and is placed in that year, in order of the numbers.

## What keeps your dates, and what replaces them

A date that you typed stays when the library is scanned. Two things can replace it:

- **The file gets a new name that contains a date.** Then the new name counts.
- **Someone selects Apply rules to existing books** in the library's settings. Then every file name that gives a clear date is read again.

If neither should happen, open the issue, select **Edit Metadata** and lock the date. A locked date also stays as it is in the **Issue dates** window, which marks it with a lock. A date that you gave to a file without one, such as `scan_0043.pdf`, is safe either way, because its name has nothing to say.

BookOrbit does not write to your files unless you turn that on under **File updates**.
