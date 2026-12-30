---
title: "Transcripts, Chapters & AI"
description: "Where an episode's transcript and chapters come from, what the server's AI makes from them, what that costs, and what leaves your server."
---

A two-hour interview, and somewhere in the middle the guest named a book you meant to write down. Chapters would take you to the right part; a transcript would let you find the word; a summary would tell you whether the episode was worth starting at all.

Some of that comes from the publisher, some is made by your server or your iPhone or iPad, and the rest is written by an AI that the administrator connects. This page says which is which, what each costs, and what leaves your server. Transcripts, summaries and AI chapters are read in the [iPhone, iPad and Android apps](/podcasts/app-text-and-ai). The browser shows the chapters that come with an episode.

## Transcripts

A transcript is the episode as text, with the time of each line. The apps show it under **Text** in the player. There are three sources.

| Source | How it works |
|--------|--------------|
| **The publisher** | Some feeds link a transcript to each episode. When the server stores the episode's file, it fetches that transcript too, up to 8 MB. JSON, WebVTT, SRT, HTML and plain text are read, the formats with times first. |
| **Your server** | Once an administrator has [added a machine or a paid service](/podcasts/set-up#let-the-server-make-transcripts), the server makes transcripts itself, also while every app is closed. |
| **Your iPhone or iPad** | Where the server does not make them, the app can transcribe the episode on the device, on iOS or iPadOS 26, through **Prepare Episode** or **Prepare Every Download**. When the server is busy or could not make one, the episode's page can offer **Do It Now on This iPhone** (or iPad). |

Text that is already on the server shows on iOS or iPadOS 18.4 and later, and on Android 12 and later. A transcript made on an iPhone or iPad is shared through your server with everyone who can see the episode, without saying whose device made it. It stays on the device when the show does not say which language it is in, or when the device can only transcribe that language with its simpler dictation model.

Which languages an iPhone or iPad can transcribe depends on Apple. For a language it cannot, the player says that text isn't available in that language (**Text isn't available in Spanish**, for example), and only text from the server shows.

A transcript of a [private show](/podcasts/add-and-follow#private-shows) stays with its owner, as the show does.

### When a transcript is made

On iPhone and iPad, **Prepare Episode** on an episode's page gets it a transcript, and then chapters and a summary. An episode that has chapters of its own keeps them. **Prepare Every Download**, in **More > Settings > Podcasts** (on iPad, **More > Podcasts**), does the same for each new download, and a show's own settings offer **Prepare Downloads** (titled **Prepare Episodes** once your server does the work): **Same as my setting**, **Always** or **Never**.

On Android, the button on an episode's page says what is missing: **Get summary and chapters**, **Get a summary**, **Get chapters** or **Get the transcript**. **Prepare every download** is in **Library > Podcasts > ⋮ > Podcast settings**, and a show's settings offer **Prepare episodes**: **My setting**, **Always** or **Never**.

While the server does the work, the episode's page says **Making the transcript** and **On your server**, and you can close the app. While your iPhone or iPad does it, keep BookOrbit open.

A server that makes transcripts also prepares new episodes of a show that someone has set to **Always**, before anyone downloads them. A publisher's timed transcript is used as it is. While **Sponsor skip** is on, the server listens to the episode anyway, to find the sponsors in the audio it really has.

The server lists this work in **Jobs** as **Episode transcript**: **Getting the audio**, then **Making the transcript**. A failed one says why, for example **Nothing here knows its language**.

## Chapters

An episode's chapters come from the file itself when it has them, read by the server once the file is stored. Otherwise they come from the publisher's feed. The browser shows these chapters on the episode's page, with the line **Times come from the publisher and can be a few seconds off** for the feed's.

An episode of 10 minutes or more that has no chapters of its own can get chapters written by the server's AI. Those show in the apps.

## Summaries, chapters and answers made by AI

From an episode's transcript, the AI your administrator connected to the server writes:

- **chapters**, for an episode that has none;
- **a summary** of what the episode is about;
- **answers** to questions you ask about the episode.

It also marks **sponsor segments**, so the apps can offer to [skip them](#skipping-sponsors).

Chapters, a summary and sponsor segments are made once for an episode, whoever asked first, and then shared with everyone who can see it. An answer goes only to the person who asked. Before the server's AI is used for you the first time, the app asks: **Use Your Server's AI?** on iPhone and iPad, **Send transcripts to your server's AI?** on Android.

The server's AI needs a transcript to work from. An episode with fewer than 200 words of transcript, or more words than the administrator allows, gets no chapters, summary or sponsor segments from it.

Its work is listed in **Jobs** as **Podcast insight**: **Finding chapters**, **Writing the summary** or **Looking for sponsors**, and then **Ready in the app**. When one fails, the job says why, for example **The AI refused, or gave no usable answer**.

## Set up the server's AI for podcasts

The server's AI for podcasts is the feature **Podcast insights** in **Settings > Server > AI**, which needs the **App settings** permission. [Setting Up AI](/ai/connect-a-provider) covers providers, models and spending; for podcasts:

1. Give the **Fast** slot a model. Podcast insights use only that one.
2. Switch on **Podcast insights** under **Features**, and confirm what it sends (see [below](#what-leaves-your-server)). The page records who confirmed it and when.
3. Open its row to set the limits.

<img src="/images/podcasts/ai-podcast-insights.webp" alt="The AI features table with Podcast insights opened to its four limits" class="img-xl img-bordered" />

| Limit | Starts at | What it does |
|-------|-----------|--------------|
| **Longest episode (words)** | 60,000 | Nothing is made for longer episodes. From 5,000 to 200,000. |
| **Made at once** | 1 | The rest wait their turn. From 1 to 3. |
| **Each person, per month (dollars)** | $1 | A person's share of the spending, when the model has prices. |
| **Each person, requests per month** | 300 | Applies when the model has no prices. A long episode takes several requests. |

For the two limits per person, an empty field removes the limit; the first two always need a number. The server's monthly limit, and the feature's own share if you set one, apply as well.

## What it costs

| Made by | What it costs |
|---------|---------------|
| The publisher, your own machine or your own phone | Nothing. |
| A paid transcription service | What the service charges. A service has a monthly limit of hours, 20 unless you change it (empty means no limit), and rests until the next month once it is reached. |
| The server's AI | What the provider charges for reading and writing. A long transcript takes several requests. |

For listeners, everything the server makes is free: it needs no BookOrbit Premium. What the server's AI writes is paid from the server's AI budget, out of the share of the person who asked first; everyone after them reads it for free. A person who reaches their share waits for the next month.

On iPhone and iPad, BookOrbit Premium adds four things for podcasts: more than 7 downloaded episodes on a device at once, finding sponsors with your own device, episodes on Apple Watch, and podcast statistics. On Android, it adds more than 7 downloaded episodes and podcast statistics. Everything else about podcasts is free.

## Skipping sponsors

The apps mark the sponsor segments of an episode on the scrubber, unless the administrator turns off **Sponsor skip** in **Settings > Server > Podcasts**. It starts on. What happens at a segment is set under **Skip Sponsors**, in **More > Settings > Podcasts** on iPhone and **More > Podcasts** on iPad, and on Android in **Library > Podcasts > ⋮ > Podcast settings**:

- **Show a Button**, which is how it starts: a button in the player skips the segment. Nothing is skipped without a tap.
- **Automatically**: the segment is skipped as playing reaches it, with a short sound. **Undo** in the player brings it back. A segment you go to yourself plays, and so does one you go back to within a minute.
- **Off**: segments are neither looked for nor marked.

The server's AI finds the segments, which is free. The app asks for that on your behalf only once you have agreed to the server's AI, a question it puts when you prepare an episode or ask about one; segments already found for someone else show either way. Where the server cannot, your iPhone or iPad can find them itself with Apple Intelligence. That needs BookOrbit Premium and works for English episodes only, and on a server that has its own AI, what your device finds stays on the device. On a server with no AI for podcasts, it is sent to the server and shared with everyone who can see the episode, unless the transcript itself stays on the device.

AI finds the segments, so it can miss one, or skip something that isn't a sponsor. The server keeps a segment only when its AI is confident about it, and when it lasts between 10 seconds and 10 minutes.

While **Sponsor skip** is off, no sponsor segments are sent to the app, also those made before.

## What leaves your server

| Where it goes | What is sent, and when |
|---------------|------------------------|
| The show's publisher | Requests for the feed, episode files, artwork, chapters and transcripts, as feeds are checked and episodes are fetched. Each names `BookOrbit/` and the server's version. |
| The Apple Podcasts directory | The words someone types into the search of **Add a show**. For suggestions, requests for Apple's charts by genre and country, taken from the categories and languages of followed shows, and for the details of the shows in them. |
| Your own transcription machine | The audio of each episode it transcribes, over your network. The machine deletes it when done. |
| A paid transcription service | The audio of each episode it transcribes, only if the administrator added a service. |
| The AI provider your administrator chose | An episode's text, when the server's AI makes something from it. |

The AI provider gets the episode's transcript, its title, length and language, and the show's title. It gets them when someone asks for chapters, a summary or an answer, when an episode is prepared, and when sponsors are looked for. For a question it also gets the question itself, the episode's summary if there is one, and the earlier questions and answers of the same conversation. For a question about a long episode, only the parts of the transcript likely to hold the answer are sent, with samples of the rest.

None of this carries an account name, an email address or what anyone has listened to. A [private show](/podcasts/add-and-follow#private-shows) goes to a paid transcription service or to the AI provider only while its owner agrees to the server's AI.

## Remove a transcript or a summary

Someone with **Manage podcasts** can remove a wrong transcript, or a poor summary or set of chapters, in the apps. Removing a transcript also removes what AI made from it. A removed transcript, summary or set of chapters is made again only when someone asks for it. Each removal is recorded in the audit log.

## If something is missing

| What you see | What to try |
|--------------|-------------|
| No transcript arrives from the server | Open **Settings > Server > Podcasts > Transcripts**. Each machine or service says what keeps it from working, and a failed transcript is in **Jobs** with its reason. |
| No summary or chapters on any episode | **Podcast insights** is off, or the **Fast** slot has no model. |
| No summary or chapters on one episode | It has fewer than 200 words, or more than the limit, or it runs under 10 minutes and so gets no chapters. |
| Nothing new is written for one person | Their share of the month is used up, or they have not agreed to the server's AI in an app. On iPhone and iPad, **On This Device Only** in Reading Help also keeps summaries and chapters away. |

[Text, Chapters, Summaries & Questions](/podcasts/app-text-and-ai#why-cant-i) answers the same questions from the listener's side.
