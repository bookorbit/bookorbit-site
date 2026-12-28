---
title: "API Keys"
description: "Let scripts and other apps use BookOrbit without your password, with only the access each one needs."
---

A home dashboard that shows your library needs a way to sign in. Your password would let it do everything you can. An API key lets you give it less: read access only, a few permissions, or a single library. When the dashboard is retired, you revoke its key and nothing else changes.

<img src="/images/api-keys/api-keys-page.webp" alt="API keys page listing three active keys and one expired key, each with its access, permissions, libraries, expiry and last use" class="img-bordered" />

Every key belongs to one person, acts as that person and never has more access than they do. API keys need BookOrbit v3.8.0 or later.

## Before you start

Creating a key needs the **Create API keys** permission. An administrator grants it under **Settings > Users**; see [Users & Permissions](/users). Once you have it, your keys are under **Settings > You > API keys**.

## Create a key

1. Open **Settings > You > API keys** and select **Create key**.
2. Under **Name**, say where the key will be used, such as `Reading stats widget`.
3. Choose how long it lasts and what it can reach.
4. Select **Create key**.

<img src="/images/api-keys/create-api-key.webp" alt="Create API key dialog with a name, expiry choices, Read only access, all libraries and a list of extra permissions" class="img-md img-bordered" />

The choices are fixed once the key exists. Only its name can be changed later, so create a new key when a script needs different access.

| Setting | What you choose | Starts as |
|---------|-----------------|-----------|
| **Expires after** | 30 days, 90 days, 365 days or never | 90 days |
| **Access** | **Read only** or **Read and write** | Read only |
| **Libraries** | All your libraries, or only some of them | All, including ones added later |
| **Extra permissions** | Any of your permissions that a key may hold | None |
| **Administrator access** | Offered to superusers only | Off |

- **Read only** keys can look things up, including searching and counting books. Anything that would change something is refused.
- **Extra permissions** are needed for actions such as downloading books or editing metadata. Reading your libraries and your own reading data needs none. A key loses a permission as soon as you lose it.
- **Only some libraries** hides every other library from the key, both for reading and for changes.
- **Administrator access** gives the key your superuser powers. It cannot be combined with a library limit. Without it, a superuser's key behaves like a regular user's key.

## Copy the key

BookOrbit shows the key once, straight after you create it. Select **Copy** and store it where the script reads its secrets.

<img src="/images/api-keys/copy-api-key.webp" alt="Dialog showing a new key with a Copy button, a warning that it is shown only once and two example commands" class="img-md img-bordered" />

A key starts with `bok_` and is 53 characters long. BookOrbit keeps only a hash of it, so a lost key cannot be recovered. **Regenerate** it instead.

## Use the key

Send the key in either of these headers on a request to `/api/v1`:

```bash
curl -H "Authorization: Bearer $BOOKORBIT_API_KEY" https://books.example.com/api/v1/auth/me
```

```bash
curl -H "X-Api-Key: $BOOKORBIT_API_KEY" https://books.example.com/api/v1/auth/me
```

The answer to `/api/v1/auth/me` lists the permissions the key has right now, which makes it a quick first test.

- A key placed in the address is ignored, so it never lands in proxy logs or browser history.
- A request that carries two different credentials is refused.
- Socket.IO connections take the key as `auth.token` when they connect.
- Kobo, KOReader and OPDS do not use API keys. Each keeps its own sign-in.

For the list of routes, set `SWAGGER_ENABLED=true` on the server and open `/api/docs`. The raw OpenAPI file is at `/api/docs-json`.

## What a key cannot do

Some things need a person signed in, whatever access the key has:

- Creating, renaming, regenerating or revoking API keys.
- Changing a password, ending sessions or editing a profile.
- Creating users, changing their permissions or resetting their passwords.
- Using the Jobs page, AI settings or Story Guides.

## Look after your keys

Give each script its own key, so revoking one does not break the others. Grant the least it needs and prefer an expiry.

- **Last used** shows when and from which address a key was last seen. Revoke keys that have gone quiet.
- **Regenerate** replaces the secret and keeps the settings. The old key stops working at once.
- **Revoke** ends one key, and **Revoke all** ends every key you have. Neither can be undone.
- Changing your password or signing out other sessions does not revoke keys.

A bulk action started with a key keeps running after the request ends, and stops once the key is revoked or expires.

Revoked and expired keys stay listed for 90 days, then they are removed. Each person can have up to 25 active keys.

## Manage keys for other people

With **Manage users**, open a person under **Settings > Users** and go to their **API keys** section. You can see, issue and revoke their keys. Only a superuser can manage a superuser's keys.

A key stops working when its owner loses **Create API keys**, is suspended or is deleted. Restoring the permission or the account brings the key back, unless it has been revoked or has expired.

## Settings for the whole server

With **App settings**, open **Settings > Server > Users & Access > API keys**.

<img src="/images/api-keys/api-keys-server-settings.webp" alt="Server settings with the Allow API keys switch and the Maximum key lifetime list set to No limit" class="img-bordered" />

- **Allow API keys** turns every key off or back on without revoking any of them.
- **Maximum key lifetime** limits how long a new or regenerated key can last. Existing keys keep their expiry.

The audit log records each key as it is created, renamed, regenerated or revoked. Actions a key performs are recorded under its owner, with the key's name beside them.

## Troubleshooting

| What you see | What to try |
|--------------|-------------|
| `401 Invalid API key` | Check that the whole key was copied. It may have been revoked, regenerated or expired. |
| `API_KEYS_DISABLED` | An administrator has turned keys off for the server. |
| `API_KEY_READ_ONLY` | Create a **Read and write** key. |
| `API_KEY_ROUTE_FORBIDDEN` | The action needs a person signed in. A different key will not help. |
| `403` on an action you can do yourself | Create a key with the matching permission or library. |
| `429 Too Many Requests` | More than 30 invalid keys arrived from one address in a minute. Fix the key, then wait a minute. |
