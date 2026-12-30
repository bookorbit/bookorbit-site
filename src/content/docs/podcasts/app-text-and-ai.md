---
title: "Text, Chapters, Summaries & Questions"
description: "Read along with an episode in the BookOrbit app, get chapters and a summary, ask about what was said, and see what leaves your phone."
---

Halfway through a long interview somebody names a book, and by the time you are home you remember only that it had a lighthouse on the cover. You want to find that minute without dragging the scrubber back and forth, or ask what was said.

:::note[Since BookOrbit v4.0.0]
This needs an up-to-date BookOrbit app for iPhone and iPad or for Android, and a server running BookOrbit v4.0.0 or later with [podcasts set up](/podcasts/set-up).

- **Summaries, chapters and answers** are written by the AI your administrator [connects to the server](/podcasts/transcripts-chapters-ai#set-up-the-servers-ai-for-podcasts). They cost you nothing and do not need BookOrbit Premium.
- **Transcripts made on your own device** need iOS or iPadOS 26. The Android app shows text from the publisher and your server, and transcripts an iPhone or iPad has shared.
- **Finding sponsors on your own iPhone or iPad** needs Apple Intelligence and BookOrbit Premium.
:::

## Prepare an episode

On iPhone or iPad, open an episode and choose **Prepare Episode**. The app gets the transcript, then the server's AI writes the chapters and the summary. An episode that has chapters of its own keeps them and gets the summary.

On Android, the button on an episode's page says what is missing: **Get summary and chapters**, **Get a summary**, **Get chapters** or **Get the transcript**. Your server does the work.

<img src="/images/podcasts/app-prepare.webp" alt="An episode page on iPhone with the Prepare Episode button and the line under it saying what will be made" class="img-sm img-bordered" />

The page says where the work stands. While your iPhone or iPad makes a transcript, keep BookOrbit open. Once the server is writing, you can leave the app. If you leave the Android app while your server prepares an episode you asked for, a notification tells you when it is ready, as long as notifications are allowed.

To have this happen for every new download, turn on **Prepare Every Download** in **More > Settings > Podcasts** (on iPad, **More > Podcasts**). On Android it is **Prepare every download** in **Library > Podcasts > ⋮ > Podcast settings**, and where your server makes transcripts, the app also offers it once when you download an episode. A show's own settings can turn it on or off for that show.

## Where the text comes from

| Source | When |
|--------|------|
| The show's publisher | Some feeds offer a transcript. The server fetches it with the episode. |
| Your server | If your administrator has set up transcription, the server makes it, also while the app is closed. |
| Your iPhone or iPad | Otherwise your device transcribes the downloaded episode, on iOS or iPadOS 26. |

Where the server makes transcripts but is busy or could not make one, the episode's page can offer **Do It Now on This iPhone** (or iPad). Transcribing on a device needs the episode downloaded, so without BookOrbit Premium it takes one of the [7 places for downloads](/podcasts/iphone-and-ipad).

A transcript made on a device is shared through your server with everyone who can see the episode, without saying whose device made it. It stays on your device when the show does not say which language it is in, or when your device can only transcribe that language with its simpler dictation model.

## Read along

In the player, **Text** shows the transcript with the line you are hearing marked. Tap a line to play from there, and use **Find in text** to search for a word. A publisher's timings can be rough, and then the screen says **Times from the publisher may be off**.

<img src="/images/podcasts/app-read-along.webp" alt="The podcast player on iPhone with Text switched on: the transcript with the line being heard marked, and the player controls below" class="img-sm img-bordered" />

Text that already exists on the server shows on iOS or iPadOS 18.4 and later, and on Android 12 and later; only making it on an iPhone or iPad needs iOS or iPadOS 26.

## Chapters and summary

Chapters from the server's AI appear in the player's **Chapters** list and on the episode's page. The summary opens from the episode's page or from **More > Summary** in the player (the **⋮** button on Android). Both are made once for an episode and shared with everyone who can see it.

<img src="/images/podcasts/app-summary.webp" alt="The Summary sheet on iPhone with a short description of the episode and its main points" class="img-sm img-bordered" />

AI can get things wrong. Episodes under 10 minutes get no AI chapters.

## Ask about an episode

**Ask About This Episode**, in the player's **More** menu and on the episode's page (**Ask about this episode** on Android), answers questions from the transcript. An answer can show the time it comes from; tap it to hear that part. An answer goes only to you, and asking needs a connection to your server.

<img src="/images/podcasts/app-ask.webp" alt="Ask About This Episode on iPhone, with suggested questions and a field to type one" class="img-sm img-bordered" />

## What leaves your phone or tablet

Making a transcript on your iPhone or iPad sends no audio anywhere. The finished text goes to your own BookOrbit server, except in the two cases above.

Before the server's AI is used for you the first time, the app asks **Use Your Server's AI?** (on Android, **Send transcripts to your server's AI?**) and says what is sent: the episode's transcript and any question you type, to the AI provider your administrator chose. Your name and listening history are not sent. The same screen has a **Do this for every download** switch when you start from **Prepare Episode**, or on Android from one of the **Get** buttons. If your server uses a paid service to make transcripts, the question also says that the episode's audio can be sent to it.

<img src="/images/podcasts/app-server-ai.webp" alt="The question Use Your Server's AI on iPhone, saying what is sent to the AI provider, with the buttons Use Server and Not Now" class="img-sm img-bordered" />

**Not Now** still gets you what can be made without the server's AI. On Android, it asks again when you next choose to get a summary or chapters, or send a question.

To take your yes back later:

- **iPhone:** turn off **Use Your Server's AI** under **Podcasts** in **More > Settings > Reading Help**.
- **iPad:** the same switch is in **More > General**.
- **Android:** turn off **Use your server's AI** under **Podcasts** in **More > Settings > Reading help**. It counts for your account, so your other Android phones follow.

Turning the switch on again asks you first. Each iPhone or iPad keeps its own answer, so turn it off on each one you use. On iPhone and iPad, tapping **On This Device Only** in Reading Help stops it too.

[Transcripts, Chapters & AI](/podcasts/transcripts-chapters-ai) has the server's side: the limits, the cost and everything a provider receives.

## Why can't I...

| What you see | What to try |
|--------------|-------------|
| **Text isn't available** | A device older than iOS 26, or one that cannot transcribe the show's language, shows only text from the server. If the message says the episode's file has changed, play it again. |
| **Text needs a connection** | Connect to your server, or download the episode. |
| **No text yet** on Android | The publisher has none, and your server has not made one. If your server makes transcripts, choose **Get the transcript** on the episode's page. |
| No **Prepare Episode**, or on Android no **Get** button | Everything is already there, or nothing can be made: no transcript can be had (the publisher has none, your server does not make them and your device cannot), or there is one and the server's AI is off or not agreed to. |
| No summary or chapters | Ask your administrator whether **Podcast insights** is on. A very short or very long transcript gets none, and your monthly share of the server's AI can be used up. On iPhone and iPad, **On This Device Only** in Reading Help also keeps them away; turning on **Use Your Server's AI** there ends that. |
| No **Ask About This Episode** | It needs **Podcast insights** on the server. On iPhone and iPad it also needs your agreement: **Not Now** and **On This Device Only** hide it, so turn on **Use Your Server's AI**. On Android, switching **Use your server's AI** off in Reading help hides it too. On the episode's page it appears once there is a transcript. |
| The work stopped | Open BookOrbit again. An iPhone or iPad only transcribes while the app is open. |
