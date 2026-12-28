---
title: "External Metadata Providers"
description: "Add metadata sources that run beside BookOrbit, for more languages, manga, audiobooks and genres."
---

You search for details on a Polish novel and the built-in sources return little or nothing. No single set of sources covers every language or kind of book. An external metadata provider fills a gap: a small service that runs beside BookOrbit and answers its searches from a source of its own.

<img src="/images/external-metadata-providers/external-providers-tab.webp" alt="External tab under Metadata Providers, with MangaBaka and LubimyCzytac active, FantLab turned off and two ready-made providers below" class="img-bordered" />

BookOrbit calls a provider over the network and never runs its code, so adding one needs no BookOrbit update. Once turned on, it works like a built-in source: it joins manual searches, can be used in [Field Rules](/metadata#field-rules), and shows its own icon and colour on its results.

External providers need BookOrbit v3.6.0 or later. Adding, changing and removing them needs the **Metadata config** permission; see [Users & Permissions](/users).

## Choose a provider

These are the ready-made providers. The **Docs** link on each one's card opens its source and settings.

### Books by language

| Provider | What it is good for |
|----------|---------------------|
| **BnF** | French books from the national library: publishers, dates and ISBNs. Summaries are less common |
| **Databáze knih** | Czech and Slovak books and audiobooks: descriptions, covers, series and ratings |
| **Douban** | Chinese books: authors, publishers, ratings and ISBN lookups. No covers |
| **FantLab** | Russian-language science fiction and fantasy: series, genres and ratings |
| **Kakao** | Korean books. Only for people who already use Kakao's search API |
| **Libris** | Swedish books and audiobooks from the National Library of Sweden |
| **LubimyCzytac** | Polish books: series, genres and ratings |
| **Moly** | Hungarian books and audiobooks: editions, narrators, tags and ratings |
| **Yandex Books** | Russian books, audiobooks and comics. No ISBNs |
| **YES24** | Korean books and comics |

### Manga, audiobooks and genres

| Provider | What it is good for |
|----------|---------------------|
| **MangaBaka** | Manga, manhwa, manhua and light novels. Reads the volume number from the title |
| **J-Novel Club** | Light novels and manga that J-Novel Club publishes in English, volume by volume |
| **AudiobookDB** | Audiobooks: narrators, publishers, series, ISBNs and running times |
| **AudioSilo** | Audiobooks from a community catalogue: narrators, running times and series |
| **Soundbooth Theater** | English audiobooks from that studio's own store |
| **Romance.io** | Romance: community topics, ratings and spice level |

Databáze knih and Moly are published by their own authors, outside the BookOrbit project. Several providers read a website's public pages, so check that this use fits the site's terms.

## Run it beside BookOrbit

1. Under **Settings > Metadata > Providers**, open the **External** tab.
2. Under **Available to install**, select **Copy Compose** on the provider's card.
3. Paste it under `services:` in the Docker Compose file that runs BookOrbit.
4. Run `docker compose up -d`.

The pasted service looks like this. Keep its name, because the address you give BookOrbit relies on it.

```yaml
services:
  mangabaka:
    image: ghcr.io/bookorbit/mangabaka-provider:0.1.0
    restart: unless-stopped
```

Services in one Compose file share a network, so the provider needs no published ports and no volumes. Every ready-made provider listens on port 8080. A provider can also run on another machine, as long as BookOrbit can reach its address.

### AudiobookDB, Kakao and YES24

These three need an API key from the service they read. **Copy Compose** does not add the key yet; that arrives with the next release. Until then, add the `environment` lines to the pasted service yourself, and put the key in the `.env` file beside your Compose file. Without it, the provider stops as soon as it starts. For YES24:

```yaml
services:
  yes24:
    image: ghcr.io/bookorbit/yes24-provider:0.1.1
    restart: unless-stopped
    environment:
      YES24_API_KEY: ${YES24_API_KEY}
```

| Provider | Key variable |
|----------|--------------|
| **AudiobookDB** | `AUDIOBOOKDB_API_KEY` |
| **Kakao** | `KAKAO_REST_API_KEY` |
| **YES24** | `YES24_API_KEY` |

Kakao stops accepting new use of its search API on 2 January 2027 and shuts it down on 2 April 2027, both Korea time.

## Add it in BookOrbit

1. On the **External** tab, select **Add** on the provider's card. The address is filled in and **Allow private address** is on. For a provider with no card, select **Add provider** and enter its address.
2. Select **Save**. The provider is added turned off.
3. Select **Test**. BookOrbit reports how long a sample search took and how many results it found.
4. Close the panel and turn on the provider's switch.

<img src="/images/external-metadata-providers/add-external-provider.webp" alt="Add external provider panel with the address http://audiosilo:8080, an empty authorization header, Allow private address turned on and a 10 second timeout" class="img-lg img-bordered" />

The sample search is for *Frankenstein*, so a specialist source can pass the test with no results.

| Setting | What to enter |
|---------|---------------|
| **Address** | Where BookOrbit reaches the provider, such as `http://mangabaka:8080` |
| **Authorization header** | Leave empty unless the provider asks for one |
| **Allow private address** | On for a provider in Docker or on your network, off for one on the internet |
| **Timeout (seconds)** | How long to wait for an answer, from 2 to 30. Starts at 10 |

A provider that only BookOrbit can reach needs no header. If others can reach it, set `AUTH_TOKEN` on the provider and enter the same value as the **Authorization header**. BookOrbit stores it encrypted, which needs `BOOK_REQUEST_ENCRYPTION_KEY` in the server environment.

## Use it in searches and field rules

### Search by hand

Open a book, go to **Edit Metadata** and select **Search**. An active provider is searched along with the built-in sources, even before it is in any field rule.

### Fill fields automatically

A new provider is in no field rule, so **Auto-fill**, auto-fetch and Library Dock lookups do not ask it yet. You have two ways to add it:

- On the **External** tab, select **Use in field rules**, shown once the provider is on. It goes to the end of every global rule it can fill, and the change is saved at once.
- Under **Settings > Metadata > Field Rules**, use **Add** on the fields you want, then save.

In most fields the first source with a value wins, so drag the provider forward where its answer should count. For manga, that might mean MangaBaka first for title, series and cover. A library with its own rule for a field keeps it, so add the provider there too.

## Check on a provider

BookOrbit checks every provider that is turned on once every six hours. The label beside each one says how it went.

| Status | What it means |
|--------|---------------|
| **Ready** | Working, but turned off |
| **Active** | Working and turned on |
| **Last check failed** | The latest check failed. The provider is still searched |
| **Unreachable** | BookOrbit cannot reach it, and leaves it out of searches |
| **Incompatible** | The address answers, but not as a provider BookOrbit can use |
| **Key changed** | It now reports a different identity. Remove it and add it again |
| **Header unreadable** | The saved header cannot be decrypted. Enter it again |

## Update a provider

**Copy Compose** pins a version, so a provider changes only when you decide.

1. Change the version number in your Compose file. The current versions are listed in [directory.json](https://github.com/bookorbit/bookorbit-metadata-providers/blob/main/directory.json).
2. Run `docker compose up -d`.
3. Open the provider in BookOrbit and select **Test**, which picks up the new version at once.

## Remove a provider

Select the provider's name, open **More actions** (the three dots) and pick one:

| Choice | What happens |
|--------|--------------|
| **Remove provider** | Keeps its ids, ratings and field-rule entries, ready if you add it again |
| **Remove and delete its data** | Also deletes the ids and ratings stored from it. This cannot be undone |

Then stop its container with `docker compose rm -sf mangabaka`, using your provider's service name, and delete the service from the Compose file.

## If you used LubimyCzytac or Aladin

Both were built into BookOrbit before v3.6.0. After an upgrade, the ids and links already on your books are kept, and field rules that name either one skip it. If anything still relies on them, the **External** tab shows **Some sources are no longer built in**.

- **LubimyCzytac** is now an external provider. Run it, add it and turn it on as above. It uses the same key, so your stored ids and field rules carry over.
- **Aladin** is retired, with no provider to replace it: Aladin announced the end of its API for 30 October 2026. Remove it from your field rules. The Aladin key saved in BookOrbit is deleted during the upgrade.

## What a provider can see

BookOrbit sends a provider the title, author and ISBN of books it asks about, whether it wants a book or an audiobook, and the provider's own id for a book already matched. It sends nothing else about your library or users. A provider passes some of this to the site it reads, so that site can tell which books you look up.

The list under **Available to install** is read from GitHub at most once a day, and only when someone opens the **External** tab. To stop that, set `METADATA_PROVIDER_DIRECTORY_URL=off`. BookOrbit then shows the list that came with your version, which can be out of date.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| An AudiobookDB, Kakao or YES24 container keeps restarting | Add its API key; see [AudiobookDB, Kakao and YES24](#audiobookdb-kakao-and-yes24) |
| **That address is on a private network** | Turn on **Allow private address** |
| **BookOrbit could not reach a provider at that address** | Use the service name, not `localhost`, which means BookOrbit's own container. Check `docker compose ps` |
| **That address answered, but not with usable provider info** | Check the address for a missing or extra path |
| **The provider refused the authorization header** | Enter the same value as the provider's `AUTH_TOKEN` |
| **A provider with the same key is already registered** | It is already under **Your providers** |
| **Set BOOK_REQUEST_ENCRYPTION_KEY before saving** | Generate one with `openssl rand -hex 32`, set it in `.env` and run `docker compose up -d` |
| A search says the provider took too long | Raise **Timeout (seconds)** |
| A search says the provider hit its rate limit | Wait a while, then search again |
| No results for a book you know is there | Check the book's title and author. FantLab finds more with Russian titles |
| Manual search works, but auto-fetch ignores it | Add it to the field rules, including a library's own rules |

## Build your own

A provider is a small web service that describes itself, searches and, optionally, looks up one book by id. Any language that can serve JSON will do.

- The [building guide](https://github.com/bookorbit/bookorbit/blob/main/docs/BUILDING_METADATA_PROVIDERS.md) has the full contract.
- [Starters in Rust and Go](https://github.com/bookorbit/bookorbit-metadata-providers/tree/main/starters) give you a working provider to copy.
- The [conformance checker](https://github.com/bookorbit/bookorbit-metadata-providers/tree/main/conformance) tests it without BookOrbit.

To have yours offered under **Available to install**, open a pull request that adds it to `directory.json` in the [providers repository](https://github.com/bookorbit/bookorbit-metadata-providers).
