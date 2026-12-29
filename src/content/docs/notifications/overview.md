---
title: "Notification Channels"
description: "Hear about requests, failed jobs and new books without opening BookOrbit: on a phone, in a chat, by email or in a program of your own."
---

Maya Ortiz asked for a book on Friday evening. Sam Whitfield, who approves [requests](/book-requests), opened BookOrbit again on Sunday and found it under the bell. By then the weekend was over, and so was the plan to read.

The bell only helps while BookOrbit is open. A **notification channel** sends the same news somewhere you look anyway: to your phone, a chat, an email address, or a program of your own. Sam gets "Maya Ortiz asked for a book" with the title, the cover and a link that opens the request. Maya gets "The Moonstone is ready" on a phone, without asking anybody.

<img src="/images/notifications/shared-channels.webp" alt="The page Notification channels with six shared channels, each with its service, what it sends and when its last message was delivered" class="img-bordered" />

:::note[Not released yet]
Notification channels arrive with the next BookOrbit release. They are not part of v3.14.0.
:::

## Two kinds of channels

| | Shared channels | Your channels |
|---|---|---|
| **For** | The household, or whoever runs the server | One person |
| **Tell about** | What happens to everybody | Your own requests, the jobs you may run, new books in your libraries |
| **Where** | **Settings > Server > Notification channels** | **Settings > Notifications**, tab **Your channels** |
| **Who** | People with **App settings** | Everybody with **Notifications** |
| **How many** | 50 for the server | 20 for each person |

Both can use [ntfy, Telegram, Discord, Pushover or a webhook](/notifications/services). Shared channels can also use email and Apprise. You can use those two when an admin has opened a shared one to readers. Your own channels have one more: [alerts on this device](/notifications/this-device), which need no app and no account.

## Add your first channel

1. Open the page for your kind of channel and select **Add channel**. If you have none yet, the services are listed on the page.
2. Pick a service. [Setting Up Each Service](/notifications/services) goes through all of them. For a phone, **ntfy** is the quickest.
3. Fill in **Where it goes**.
4. Select **Send a test**, and check that "Test message from BookOrbit" arrived.
5. Look at **What it sends**. **Requests and problems** is chosen, which fits most people.
6. Select **Save**.

The switch in the list turns a channel off and on. **Test** beside it sends another test at any time.

## Choose what is sent

Start from one of three sets:

| Start from | What you get |
|---|---|
| **Requests and problems** (**My requests and problems** for your own channels) | Book requests and new books, and of everything else only what went wrong |
| **Problems only** | Only what went wrong or needs somebody |
| **Everything** | All of it |

Then change single rows if you like. Most have three positions: **Off**, **Problems** and **All**.

<img src="/images/notifications/what-it-sends.webp" alt="The section What it sends, with Requests and problems chosen, the single events of Book requests open, and Off, Problems and All for library scanning, metadata fetching and more" class="img-md img-bordered" />

- **Book requests** opens a list of single events, such as **New request**, **Needs a release** or **Failed**. One of them, **Requested, no approval needed**, is off at first: it tells you about people who may download without asking. In your own channels, **My book requests** has the three positions like the other rows, unless you manage requests.
- **New books added** is only on or off. See [New books](#new-books).
- **A set you do not change** stays up to date by itself. When your permissions change or a later version adds an event, the channel follows. As soon as you change a row, the list stays as you left it.

This choice has nothing to do with the bell. What shows there is set in the tab **Under the bell**.

### New books

**New books added** sends one message for all books that come into a library in a row. It says how many there are and names the first five. A scan that finds 300 books is one message.

- **It takes a minute.** The message goes out about a minute after the last book, or about a minute after the end of a scan. A book that is moved in that minute counts for the library it is in by then.
- **A requested book is named once.** A channel that has sent "The Moonstone is ready" leaves that book out of the new books.
- **In a shared channel**, choose the libraries in the same row. **All libraries** also covers those that are added later.
- **In your own channels**, it covers the libraries you can open and have not hidden. With [content restrictions](/users#content-restrictions) on your account, you get "New books in Fiction", without a number and without titles.

### What you can choose

Your own channels only offer what you could see in BookOrbit too:

| To hear about | You need |
|---|---|
| Your book requests | **Request books** |
| Everybody's book requests | **Manage book requests** |
| New books, achievements | Nothing |
| Library scanning | **Manage libraries** |
| Metadata fetching, author enrichment | **Metadata config** |
| Library Dock | **Library Dock** |
| File write-back, file rename | **Edit metadata** |
| Bulk rename | **Edit metadata** or **Manage libraries** |
| Bulk actions | **Edit metadata**, or the permission to generate read-aloud or story guides |
| Read-aloud generation, story guides | The permission to generate them |
| Email delivery | **Send by email** |
| Data migration | **App settings** |

A permission that is taken away counts at once, also for messages that still wait. What you do with requests yourself, such as asking for a book or approving one, is not sent to your own channels.

### Libraries in shared channels

For new books, only superusers can choose **All libraries**. Others with **App settings** choose from the libraries they have access to.

- **A channel for more libraries**, made by a superuser, can still be edited by the others. They can take libraries away from it, but not add one, and not change where it sends to.
- **In the delivery log**, new books of a library you cannot see have no titles and no library name.
- **A channel stays as it is** when the person who made it loses access to a library later.
- **Book requests are different.** A shared channel names every requested book, whatever its maker can see.

## What a message says

A message has a title, a few details, a link, and with most services the cover. It never has a file path, an email address or the text of an error. When something failed, it says what failed and "Open BookOrbit to see why."

Who sees it is up to the service. The words pass through it, and in a shared channel everybody who reads the channel reads them. To keep titles to yourself, turn on **Hide book details**: a message then says "New book request", without the book and without a name. The library, the numbers and the link stay.

Messages in your own channels are in your language. For a shared channel, choose one under **Language**. A webhook has this field only with [a text of its own](/notifications/services#slack-and-others-with-a-format-of-their-own), because the standard text has no words to translate.

:::tip[No link in the messages?]
BookOrbit puts the address in `APP_URL` in front of every link. While that is `localhost`, links are left out, because they would lead nowhere on a phone. An admin sets it in the [environment](/installation#environment-variables).
:::

## Several messages at once

Nobody wants 40 pings after a bulk action. The first message goes out at once. What follows of the same kind in the next 10 minutes arrives together, as one message that names up to five and counts the rest. When the same thing keeps failing, such as the scan of a library, you hear of it again after three hours, not every few minutes.

Webhooks are the exception. A program gets every event by itself.

## The delivery log

**Did it go out?** For shared channels, the tab **Delivery log** has every message of the last 30 days, with the answer of the service. **Problems** and **Waiting** narrow it down.

<img src="/images/notifications/delivery-log.webp" alt="The delivery log with delivered messages, one that is tried again later and one that failed, each with the answer of the service" class="img-lg img-bordered" />

A message that failed has **Resend** beside it. The menu at the end of a row has **Send again** for any message, **Try now** for one that waits for its next try, and **Send now** for one that is held back to be joined with others. Your own channels have no log. Their list shows how the last message went.

## When a service is down

BookOrbit keeps trying for a day: after half a minute at first, then less and less often. New messages wait their turn, so nothing is lost while your ntfy server restarts.

After a day without success, the channel is **paused**, and you get a notice under the bell. It is also paused, at once, when trying again cannot help: the Discord webhook was deleted, the bot was blocked, the monthly limit is used up.

To start it again, open the channel with **Fix it** or the pencil:

- **Something was wrong in the settings?** Correct it and select **Save**.
- **The service was at fault and works again?** Select **Send a test**. When the test arrives, the channel starts again.

Messages that waited until then are marked **Failed** and are not sent by themselves. In a shared channel, use **Resend** in the log for those you still want, once the channel runs again.

## If nothing arrives

Send a test first. It tells you what the service answered.

| What you see | What to try |
|---|---|
| **Test sent.**, but nothing on the phone | The service took it, so look there: the same topic, the same account, notifications allowed for its app. For email, look in the spam folder. |
| **No connection** or **Timed out** | Is the service running, and can the BookOrbit server reach it? In Docker, `localhost` is the BookOrbit container itself. Use the name of the other container or the address of the machine. |
| **Name not found** | Check the spelling. Names that end in `.local` are often unknown inside a container. Use the IP address. |
| **Certificate problem** | The certificate has expired, does not fit the address, or comes from an authority the server does not know. |
| **Login needed** or **Refused** | Enter the token or password again. For ntfy, the token must be allowed to write to this topic. |
| **Leads elsewhere** | The address redirects. Enter the one it leads to, often with `https`. |
| **Address not allowed** | Your own channels can only use addresses on the internet. For a service at home, ask an admin to [open a shared channel to readers](/notifications/services#let-readers-use-a-shared-channel). |
| **Limit used up** or **Too many messages** | The service has had enough for today or this month. See its limits on [the page of services](/notifications/services). |
| **Secret unreadable** | The server has lost the key that protects saved tokens, often after a restore. Bring it back [from the backup](/backup-and-restore#what-to-back-up), or enter the token again. |
| The test arrives, but no messages do | Look at **What it sends**, at the switch in the list, and at the permissions above. New books take about a minute. |
| Messages arrive without a cover | A webhook, Apprise and alerts on a device never have one. An ntfy server only shows covers when it accepts attachments. |

## The pages in this section

| Page | For when you ask |
|------|------------------|
| [Setting Up Each Service](/notifications/services) | What do I need for Telegram, and where do I click? |
| [Alerts on This Device](/notifications/this-device) | Can my browser just tell me? |
| [Webhooks in detail](https://github.com/bookorbit/bookorbit/blob/main/docs/NOTIFICATION_CHANNELS.md) | How do I write a program that receives them? |
