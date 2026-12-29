---
title: "Setting Up Each Service"
description: "What you need for ntfy, Telegram, Discord, Pushover, email, Apprise and webhooks, where to click there and in BookOrbit, and the limits of each."
---

Each part of this page takes you from nothing to a first message through one service. Read only the one you want.

| Service | Good for | You need | Cover |
|---|---|---|:---:|
| [ntfy](#ntfy) | A phone, in two minutes | The free ntfy app | Yes |
| [Telegram](#telegram) | A person or a group already on Telegram | A bot, which is free | Yes |
| [Discord](#discord) | A server you already have | The right to manage its webhooks | Yes |
| [Pushover](#pushover) | A phone that has Pushover already | An account and a paid app | Yes |
| [Email](#email) | People who want no app at all | A mail server in BookOrbit | Yes |
| [Apprise](#apprise) | Everything else, such as Signal or Matrix | Your own Apprise server | No |
| [Webhook](#webhook) | Home Assistant, n8n, a script | An address that takes a POST | No |

:::note[Not released yet]
Notification channels arrive with the next BookOrbit release. They are not part of v3.14.0.
:::

## Where to start

The first step is the same for all of them:

- **For the whole server**: open **Settings > Server > Notification channels** and select **Add channel**. This needs the **App settings** permission.
- **For yourself**: open **Settings > Notifications**, tab **Your channels**. Select **Add channel**, or pick a service right there if you have none yet.

What stands under **Shared by this server** was set up by an admin and needs only your topic, key or address. Under **With your own account** you bring everything yourself.

Then pick the service and give the channel a **Name**. The steps below go on from there.

Tokens, addresses and keys are stored encrypted. After saving, they are not shown again, only replaced.

## ntfy

[ntfy](https://ntfy.sh) shows messages on phones and computers. You make up a **topic**, a kind of channel name. The app listens to it, and BookOrbit writes to it. You can use the public server at ntfy.sh without an account, or run your own.

1. In BookOrbit, enter the **Server**: `https://ntfy.sh`, or the address of your own.
2. Enter a **Topic** that nobody would guess, such as `books-7f3kq9xd`. On a public server, whoever knows the topic can read along.
3. On your phone, install the ntfy app for [Android](https://play.google.com/store/apps/details?id=io.heckel.ntfy) or [iPhone](https://apps.apple.com/us/app/ntfy/id1625396347). Tap **+** and enter the same topic. If you do not use ntfy.sh, enter your server there too.
4. In BookOrbit, select **Send a test**, then **Save**.

<img src="/images/notifications/ntfy.webp" alt="A new ntfy channel with server, topic and access token filled in, and the answer that the test was sent" class="img-md img-bordered" />

:::caution[250 messages a day]
ntfy.sh takes [250 messages a day](https://docs.ntfy.sh/publish/#limitations) for free. They count for your whole BookOrbit server, not for each channel or person. If several people use it, run your own ntfy server.
:::

### Your own ntfy server

- **Access token**: only needed when the topic is protected. Make one with `ntfy token add bookorbit`, where `bookorbit` is a user on your ntfy server who may write to the topic.
- **Covers**: ntfy shows them when it accepts attachments, which needs [`attachment-cache-dir` and `base-url`](https://docs.ntfy.sh/config/#attachments) in its settings. Without them, messages come without a cover. If you add them later, open the channel in BookOrbit and save it once more. If readers use your server, that is the shared channel.
- **iPhone**: messages can take hours unless your ntfy server has [`upstream-base-url: "https://ntfy.sh"`](https://docs.ntfy.sh/config/#ios-instant-notifications). It then wakes the phone through ntfy.sh, without sending the message there.

## Telegram

A bot of your own writes to you or to a group.

1. In Telegram, open [@BotFather](https://t.me/botfather) and send `/newbot`. Choose a name, and a username that ends in `bot`. The answer has the token.
2. In BookOrbit, paste it into **Bot token**.
3. In Telegram, open your new bot and press **Start**. For a group, add the bot to the group instead.
4. In BookOrbit, select **Look for chats** and pick the chat.
5. Select **Send a test**, then **Save**.

<img src="/images/notifications/telegram.webp" alt="A new Telegram channel with the bot token entered and two chats found, a private one and a group" class="img-md img-bordered" />

:::caution[Make a bot just for BookOrbit]
Telegram gives what is written to a bot to one program only. If Home Assistant or a second BookOrbit already uses the bot, its chats cannot be found.
:::

- **A chat is missing?** Telegram keeps what was written to a bot for [a day](https://core.telegram.org/bots/api#getting-updates). Write something in the chat and select **Look again**. The same goes if you pressed **Start** in a new bot before its token was in BookOrbit: Telegram does not pass that on.
- **Groups** take [20 messages a minute](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) from a bot. BookOrbit slows down by itself.
- **The token is a password.** Whoever has it can write as your bot.

## Discord

BookOrbit posts in a channel of your Discord server through a webhook. You need the **Manage Webhooks** permission there.

1. In Discord, open **Server Settings > Integrations** and select **Create Webhook**.
2. Choose the channel it posts to, and select **Copy Webhook URL**.
3. In BookOrbit, paste it into **Webhook address**.
4. Select **Send a test**, then **Save**.

<img src="/images/notifications/discord.webp" alt="The section The message of a new Discord channel, with its language, the switch Hide book details and a preview of the post with the cover" class="img-md img-bordered" />

**To post in a thread**, add `?thread_id=` and the number of the thread to the end of the address. A forum always needs this, because it has nothing but threads. To get the number, turn on **Developer Mode** under **User Settings > Advanced** in Discord. Then right-click the thread and copy its ID.

Whoever has the address can post in that channel. It cannot be shared with readers for this reason, but anybody can use Discord with a webhook of their own.

## Pushover

[Pushover](https://pushover.net) sends messages to its own app. The app is free for 30 days and then a [one-time purchase](https://pushover.net/pricing) for each platform you use.

1. Sign in at [pushover.net](https://pushover.net). Your **user key** is on the first page.
2. Under **Create an Application**, make one called BookOrbit. You get its token.
3. In BookOrbit, enter the **Application token** and the **User or group key**.
4. Select **Send a test**, then **Save**.

A group key reaches everybody in that group.

An account can send [10,000 messages a month](https://pushover.net/api#limits) for free, counted over all its applications. A message to a group counts once for each person in it. When they are used up, the channel is paused. The count starts again on the first of the month; send a test then, and the channel runs again.

## Email

Mails go out through a mail server that is already set up in BookOrbit.

1. Under **Settings > Email**, [add your mail server](/email#providers) if there is none. It has to be marked **System** or **Shared**. A mail server that only one person uses cannot send for a channel.
2. In the channel, choose the **Mail server**.
3. Under **Send to**, enter up to 10 addresses. Each gets a mail of its own, so nobody sees the others.
4. Select **Send a test**, look in the spam folder too, then select **Save**.

Mail providers have their own limits for a day. **Problems only** keeps the number low.

**When a reader adds their address**, BookOrbit sends a code of six digits to it. Nothing else goes there before the code is entered. It works for 30 minutes and five tries, and somebody can get five codes a day. Another address needs a new code.

## Apprise

[Apprise](https://github.com/caronc/apprise-api) is a small server that passes messages on to more than 100 other services. Use it for a service that is not on this page.

1. Run Apprise next to BookOrbit. Its image is `caronc/apprise`, and it listens on port `8000`.
2. Open it in your browser and save the addresses of your services under a configuration key. The key is a name you make up.
3. In BookOrbit, enter the **Apprise server**, such as `http://apprise:8000`, and the **Configuration key**.
4. Under **Tags**, name those services that should get the message, or leave it empty for all of them.
5. Select **Send a test**, then **Save**.

:::caution[The key is a secret]
Whoever knows the key and can reach the Apprise server can write to everything saved under it. If the server has no login, that person can also read what is saved, passwords included. Choose a key nobody would guess, and keep Apprise off the internet.
:::

- **This server asks for a login** is for an Apprise server that is protected with a user name and password.
- **A test that is refused** although the key is right can mean that your Apprise server only takes messages for a tag. Enter one under **Tags**.
- **Partly delivered** in the log means that one of the services behind the key failed, or none has the tag. BookOrbit does not send such a message again, because the others would get it twice. The log of Apprise says which one it was.

## Webhook

A webhook calls an address with a small JSON text for each event. Use it for Home Assistant, n8n or a script.

1. Enter the **Address**.
2. Copy the **Signing secret** if your program checks where a message came from. After saving, it is not shown again. A receiver that does not check it can ignore it.
3. If the receiver asks for a header, such as `Authorization`, use **Add a header**.
4. Select **Send a test**, then **Save**.

**What it receives** shows an example. All types and fields, and how to check a signature, are in [Webhooks in detail](https://github.com/bookorbit/bookorbit/blob/main/docs/NOTIFICATION_CHANNELS.md#webhooks).

For a webhook at an address in your home network, you need the **App settings** permission.

### Home Assistant

1. In Home Assistant, make an automation with a [webhook trigger](https://www.home-assistant.io/triggers/webhook/) and copy its address.
2. Enter it in BookOrbit as the **Address**. The address is the secret here, so keep it to yourself.
3. In the actions of the automation, use what BookOrbit sent:

```jinja
{{ trigger.json.type }}
{{ (trigger.json.data.book | default({})).title | default('', true) }}
```

The second line is the title of the book. It stays empty when a message has none, such as a test or a scan. New books come as a list in `trigger.json.data.books`.

By default, Home Assistant only takes calls from the local network, which is right when both run at home.

### Slack and others with a format of their own

Some services only understand their own kind of JSON. For these, give the webhook a text of its own. For Slack:

1. In Slack, [create an app](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/), turn on **Activate Incoming Webhooks**, and select **Add New Webhook to Workspace**. Copy its address.
2. Enter it in BookOrbit as the **Address**.
3. Under **What it receives**, choose **My own**, and put this in place of what is in the box:

   ```json
   { "text": "{{title}}\n{{message}}\n{{url}}" }
   ```

4. Select **Send a test**, then **Save**.

<img src="/images/notifications/webhook-own-text.webp" alt="A webhook with a text of its own for Slack, the variables that can be put in, and the sample message as it is sent" class="img-md img-bordered" />

BookOrbit fills in the title of the message, its other lines and the link. The buttons under the box put in more variables, and [Webhooks in detail](https://github.com/bookorbit/bookorbit/blob/main/docs/NOTIFICATION_CHANNELS.md#own-text) says what each one holds.

:::caution[What to keep out of the text]
- **Passwords and keys.** The text is not stored encrypted, and the form shows it again. A key belongs in a header: use **Add a header**.
- **Titles that Slack takes for commands.** A title goes into the text as it is, and a request can have any title. Slack reads `<!channel>` as a call to everybody in the channel, and `<address|words>` as a link. [This text](https://github.com/bookorbit/bookorbit/blob/main/docs/NOTIFICATION_CHANNELS.md#slack) shows titles as they are written.
:::

## Let readers use a shared channel

Not everybody in the house wants to create a bot. When you open a shared channel to readers, they use its server, bot or account for messages of their own, and never see its token.

1. Open the shared channel with the pencil.
2. Under **Readers**, turn on the switch.
3. Select **Save**.

| Service | What the switch is called | What a reader does |
|---|---|---|
| **ntfy** | **Let readers use this server** | Picks a topic, and adds it in the ntfy app |
| **Telegram** | **Let readers use this bot** | Selects **Open Telegram**, presses **Start** there, then **I pressed Start** |
| **Pushover** | **Let readers use this application token** | Enters their own user key |
| **Email** | **Let readers use this mail server** | Enters their address, then the code from the mail |
| **Apprise** | **Let readers use this server** | Enters a configuration key of their own |

Webhooks and Discord cannot be opened, because their address leads to one place only.

Good to know before you turn it on:

- **Readers get only their own news**, never what the shared channel sends. What each can choose [depends on their permissions](/notifications/overview#what-you-can-choose).
- **ntfy and Apprise**: a reader can write to any topic or key they know on that server. Open only a server where that does no harm. For ntfy, also enter the **Address for the ntfy app**, the one phones can reach, and make sure that phones may read their topics there.
- **Limits are shared.** What readers send counts for the same ntfy server, bot, mail server or Pushover account.
- **Turning the channel off** in the list only stops its own messages. Readers can go on using it. To stop that, turn off the switch under **Readers**, or delete the channel. Their channels are paused then, and start again if you open it again.
