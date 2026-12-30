---
title: "Adding & Following Shows"
description: "Follow a show that is already on your server, find a new one by name or by its feed address, keep a personal feed private, and bring your list from another podcast app."
---

You have followed some shows for years, in an app on your phone. A friend on your server already follows a few of the same ones. And there is the members' feed you pay for, whose address you would rather nobody else saw.

BookOrbit keeps one list of shows for the whole server. Following a show that is already on it takes one click. Adding a new one puts it on the list for everybody, unless you keep it private. And a whole list from another app comes in as one file.

## Follow a show already on the server

Open **Podcasts > Shows** and switch from **Following** to **On this server**. Every shared show that someone has added is there, with **Follow** at the end of its row. This needs only the **Podcasts** permission. Before you follow your first show there are no tabs yet: select **See shows on this server** instead.

<img src="/images/podcasts/shows-on-server.webp" alt="The Shows tab with On this server selected, listing every shared show with its recent weeks and Following" class="img-xl img-bordered" />

You can follow up to 1,000 shows.

## Add a new show

**Add a show**, at the top of the Podcasts page, needs the **Add podcasts** permission. It has three ways in: **Search**, **Feed address** and **Import a list**. The [iPhone and iPad app](/podcasts/iphone-and-ipad#find-your-podcasts) and the [Android app](/podcasts/android#find-your-podcasts) add a show by name or address too.

<img src="/images/podcasts/add-search.webp" alt="Add a show with directory results for NPR, a Follow button on each show not yet followed and Following on the one already followed" class="img-xl img-bordered" />

### Search for it

Type at least two letters of the show's name or its host, then **Search**. The results come from the Apple Podcasts directory. The **Where** column says when a show is already **Following** or **On this server**.

Select **Preview** to see the show and its latest episodes before you decide. **Add and follow** puts it on the server and follows it. For a show that is already on the server, the button is **Follow**. **Follow** on a search result does both in one step, and adds a new show as shared unless its address looks personal. To keep a show private, use **Preview**.

The **Home** page has ideas too, under [Shows you might like](/podcasts/web#shows-to-try-or-older-episodes).

Your server asks the directory, not your browser. It sends the words you searched for and nothing about you, and it keeps the answers for a day, so the same search again does not leave the server. The pictures beside the results are the exception: your browser or app loads them straight from Apple, or from the publisher in a preview. The server asks Apple at most 15 times a minute, for everyone together and counting the suggestions on **Home**; beyond that, **Search is busy** says how long to wait.

### Paste its feed address

Use **Feed address** for a show the search does not find, and for personal or paid feeds. Paste the address from the show's website or from your podcast app, then **Check address**. Addresses that begin with `feed:`, `itpc:`, `pcast:` or `podcast:` are read as ordinary web addresses.

Your server will not open an address on your own network, such as `192.168.1.20` or `localhost`. That keeps a feed address from being used to look inside it.

## Private shows

A private show is yours alone. Only you see it, follow it and play it. Not even an administrator sees it in a list; the storage report counts its files without naming it.

<img src="/images/podcasts/preview-private.webp" alt="A personal feed checked by its address, with its latest episodes, the private notice and Keep this show private turned on" class="img-xl img-bordered" />

Turn on **Keep this show private** in the preview to add a show that way. BookOrbit turns it on for you when the address looks personal:

- it carries a login, such as `https://name:password@example.com/feed`. Such a show is always private, and the switch cannot be turned off;
- it has a key in it: a part after the `?` named `uid`, or with a name that ends in `token`, `key`, `auth`, `secret`, `sig`, `signature`, `pass`, `password` or `access`;
- it has `private` or `subscriptions` in its path;
- it comes from a membership service: Patreon, Supercast, Supporting Cast, Memberful, Transistor's subscriber feeds or Acast's access feeds.

If you turn the switch off for a feed that looks personal, everyone here can see and play the show, but only you see its address.

A private show cannot be shared later. To share it, add its public address again.

### Make a shared show private

A show you added that nobody else follows can still become private: **Actions > Make private** on the show's page. It cannot be undone, and it is not offered once someone else follows the show. Someone with **Manage podcasts** can do it for the person who added the show.

Private shows need the server's [encryption key](/podcasts/set-up#the-encryption-key). Without it, adding one and making one private are refused, with a message that names the variable an administrator must set.

## Import your list from another app

Most podcast apps can export the shows you follow as an OPML file. Choose **Import a list**, drop the file or choose it, and BookOrbit counts the shows in it.

<img src="/images/podcasts/import-report.webp" alt="A finished import with counts of added, already here, skipped and failed shows, and the two that failed with the reason" class="img-xl img-bordered" />

1. Turn on **Keep these shows private** if the whole list should be private. When it is off, each address gets the same check as above, so personal feeds are private either way.
2. Select **Import these shows**. You can leave the page: the import carries on and is listed in **Jobs**, where you can also stop it.
3. At the end, the report counts the shows **added**, those **already here, now followed**, those **skipped**, and those that **failed**, with the reason for each failure. While the page still holds the file, **Run the file again** sends it once more; shows you already follow are skipped. Otherwise, choose the file again.

A file can be up to 1 MB and list up to 500 shows; split a bigger one into smaller lists. You can run one import at a time, and imports on the server run one after another, so yours may wait for someone else's first. A finished import's report is kept for 30 days.

Importing needs the server's [encryption key](/podcasts/set-up#the-encryption-key), even for a list of public shows, because the list waits on the server while it is worked through.

## Export your list

**Export my shows**, in the menu at the top right of the Podcasts page, downloads `bookorbit-podcasts.opml` with every show you follow. Private shows, and shared shows whose address looks personal, are listed by title only, without an address. No address with a login is ever written to the file.

## Unfollow or delete a show

To unfollow, select **Following** on the show's page, then **Unfollow**. Its episodes leave the **Episodes** tab and the new and suggested lists on **Home**. An episode you had started stays at the top of **Home** and under **In progress** until you finish it or mark it played. Your place in each episode and your choices for the show are kept, so following again picks up where you left off.

When nobody on the server follows a show any more, BookOrbit clears it away: after 7 days its stored files, except episodes someone has starred, has in Up Next, or is partway through and has played in the last 60 days, and episodes the publisher took down, and after 30 days the show itself, with everyone's place in it. Following it again before then keeps it. A shared show stays for as long as the server has a file that may be the last copy: one of an episode the publisher took down, or of a show whose feed keeps failing. Delete such a show yourself when nobody needs it.

**Delete show** removes a show, its episodes, its stored files and everyone's progress in it at once. It cannot be undone. The person who owns a private show can delete it; a shared show needs both **Podcasts** and **Manage podcasts**.

## If adding does not work

| What you see | What to try |
|--------------|-------------|
| **This address does not return a podcast feed.** | The address leads to a web page, not to the feed. Look on the show's site for a link named RSS or Feed. |
| **This feed asks for a login.** | Use the personal address from the publisher, which carries its own key. |
| **This address points to a private network, so the server will not open it.** | The feed is on your own network. Your server does not open such addresses. |
| **Search is not reachable right now.** | The directory did not answer. Add the show by its feed address instead. |
| **Explicit shows are hidden for this account, so this one cannot be added.** | An administrator has hidden explicit podcasts for you. |
| **One of your imports is still running.** | Wait for it to finish, or stop it in **Jobs**. |
