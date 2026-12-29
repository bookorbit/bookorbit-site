---
title: "Alerts on This Device"
description: "Let the browser on your phone or computer show BookOrbit's messages, without another app or account."
---

You want to know when a requested book is ready, but not install yet another app for it. Your browser can tell you. **Alerts on this device** show up like the messages of any app, on the lock screen of a phone or in the corner of a computer, also when BookOrbit is closed.

:::note[Not released yet]
Alerts on this device arrive with the next BookOrbit release, together with the other [notification channels](/notifications/overview).
:::

## Turn alerts on

1. Open **Settings > Notifications** and the tab **Your channels**.
2. Under **Alerts on this device**, select **Turn on**.
3. Your browser asks whether BookOrbit may send notifications. Allow it. Chrome on Android closes this question after a few seconds; select **Turn on** again to bring it back.

<img src="/images/notifications/this-device.webp" alt="The tab Your channels with the card Alerts on this device and its button Turn on" class="img-lg img-bordered" />

The device is now in the list with the mark **This device**. Select the pencil to send a test or to [choose what is sent](/notifications/overview#choose-what-is-sent).

Every browser is a device of its own. Turn alerts on in each one that should show them.

Alerts have been tested in Chrome on macOS and Android, and in Firefox on macOS. Safari, Edge and the iPhone have not been tested yet.

## iPhone and iPad

On an iPhone or iPad, only a website on the Home Screen may show alerts. This needs iOS or iPadOS 16.4 or later.

1. Open BookOrbit in **Safari**.
2. Tap **Share**, then **Add to Home Screen**. If there is a switch **Open as Web App**, leave it on. Tap **Add**.
3. Open BookOrbit from the new icon, and sign in if it asks.
4. Go to **Settings > Notifications**, tab **Your channels**, and tap **Turn on**.

<img src="/images/notifications/this-device-iphone.webp" alt="The tab Your channels on an iPhone, with the three steps that put BookOrbit on the Home Screen" class="img-sm img-bordered" />

If you do not see **Add to Home Screen**, scroll to the end of the list, tap **Edit Actions** and add it.

This is the website on your Home Screen, not the [BookOrbit app](/mobile-apps). The two do not get in each other's way.

## The server needs https

Browsers only allow alerts on a secure address. If you open BookOrbit at an address like `http://192.168.1.20:3000`, there is no **Turn on**. When the server knows a secure address of its own, the page has a link to it.

For the admin: put BookOrbit behind a [reverse proxy with https](/installation#reverse-proxy), and set `APP_URL` to that address. The server also has to be able to reach the push services of the browser makers on the internet. It does not have to be reachable from there.

## How long alerts keep coming

Alerts belong to your sign-in in that browser.

- **When you sign out**, they stop at once. They also stop when you end that sign-in from another device, or change your password. Sign in again in the same browser, and they start again by themselves.
- **When you do not open BookOrbit there for 90 days**, they stop. Open it, and they start again. After another 90 days, the device is removed from your list.
- **On a computer**, the browser has to be running. It shows what it missed when you start it.
- **On an Android phone** that lies unused, the system can hold alerts back. They arrive when the phone wakes up.
- **When a device was off**, it gets the messages of the last 24 hours.

### Shared computers

**Sign out when you leave a computer that others use.** That is what ends your alerts there. Closing the window is not enough, and neither is waiting until the sign-in runs out: alerts with titles on them would go on.

When somebody else signs in in the same browser, your alerts stop. That person gets none until they turn them on.

## Who can read them

Alerts travel through the push service of your browser's maker: Google, Mozilla, Apple or Microsoft. BookOrbit encrypts each one for your browser, so they can see that something was sent, but not what it says.

On the device itself, an alert is as visible as any other. **Hide book details** in the settings of the device leaves titles and authors out.

## If no alerts show up

| What you see | What to try |
|---|---|
| **This browser does not let BookOrbit show notifications.** | It was refused once, and the browser does not ask again. Allow notifications for the site in the settings of the browser, often behind the icon beside the address. Private windows never allow them. |
| **The browser could not set up alerts.** | Its settings may block push messages. Try another browser. |
| **Test sent.**, but nothing pops up | The device keeps the browser quiet. Look at the notification settings of the system, and at Focus or Do Not Disturb. |
| **Stopped here** in your list | This browser no longer allows alerts from BookOrbit. Select **Turn on** and allow them again. |
| **Signed out** in your list | You have signed out in that browser. Sign in there again. |
| **Takes no alerts** in your list | Open BookOrbit in that browser once. |
| The same device is there twice | The data of the site was cleared in the browser, so it counts as new. Delete the old one. |
