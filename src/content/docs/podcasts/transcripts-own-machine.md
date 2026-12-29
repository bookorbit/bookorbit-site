---
title: Transcripts on Your Own Machine
description: "Run BookOrbit's transcript worker on your server or another computer: which machines can do it, how to start it, and what to do when a test fails."
---

:::note[Since BookOrbit v4.0.0]
This needs a server running BookOrbit v4.0.0 or later with [podcasts set up](/podcasts/set-up).
:::

BookOrbit can write down what is said in a podcast episode. The transcript worker does the listening: a small optional program that runs beside BookOrbit or on another computer in the same network. BookOrbit sends it one episode at a time and gets text with times back. No sound leaves your machines, and nothing is paid per hour.

The worker needs no access to libraries or to BookOrbit's data folder. It answers only to the key it was started with. [Setting Up Podcasts](/podcasts/set-up#use-your-own-machine) shows how to add it in BookOrbit.

## Which machine can do it

The worker tries what the machine has, best first, and keeps the first way that works:

| Machine                                        | Listens with                | Download | Free memory needed         | Speed measured     |
| ---------------------------------------------- | --------------------------- | -------- | -------------------------- | ------------------ |
| Mac with an Apple processor, outside Docker    | Whisper large, on graphics  | 0.6 GB   | 1.5 GB                     | 11 times real time |
| NVIDIA card, or an AMD card, on x64            | Whisper large, on graphics  | 0.7 GB   | 1.5 GB                     | not measured       |
| Intel graphics, 11th generation Core and newer | Parakeet v3, on graphics    | 1.2 GB   | 2.5 GB                     | 12 times           |
| Any other x64 or ARM processor                 | Parakeet v3, on processor   | 1.2 GB   | 4.5 GB on x64, 3 GB on ARM | 6 to 8 times       |
| A processor on which Parakeet does not work    | Whisper small, on processor | 0.2 GB   | 1.3 GB                     | 2 to 5 times       |

"12 times real time" means that an hour of sound takes five minutes. The figures come from one machine each and are there to compare, not to promise.

- The memory has to be free beside what the machine needs for everything else. With less, the test says "Not enough memory" and tries the next way, an episode waits until it is free again, and an engine that takes more than is free is stopped. The need does not grow with the length of an episode.
- Intel graphics older than the 11th generation are not covered by Intel's current driver. Those machines use the processor.
- Docker on a Mac cannot reach Apple's graphics. The worker runs there, on the processor; started outside Docker it is faster and needs less memory.
- Whisper writes about 100 languages. Parakeet v3 writes 25: Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese, Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian. A machine keeps one way for all episodes, so that one with Parakeet leaves out episodes in other languages.
- An episode can be up to 12 hours and 2 GB.

### Only English podcasts

`TRANSCRIPT_WORKER_MODEL=small.en` makes the worker try a lighter Whisper model first, which knows no language but English. It is a download of 0.2 GB. On the Mac it was about twice as fast as Whisper large in the worker's test, and had 2.5% instead of 1.8% of the words different in a 16-minute episode, most of all in names.

BookOrbit gives a machine with it only episodes whose feed says English or no language at all. One that says English and is spoken in another language comes back as poor English. When the model does not work on a machine, the test goes on with the ways above.

Start the worker with the setting, then test the machine again in BookOrbit: the old way is kept until then. On a Mac, `TRANSCRIPT_WORKER_MODEL=small.en mac.sh` sets it and `TRANSCRIPT_WORKER_MODEL= mac.sh` takes it back.

## Start it

The **Add machine or service** dialog under **Settings > Server > Podcasts > Transcripts** shows the Linux and Mac commands with a key already filled in. The same key belongs into BookOrbit, together with the worker's address, such as `http://192.168.1.20:8790`.

### Linux, with Docker

```bash
docker run -d --name bookorbit-transcripts --restart unless-stopped \
  -p 8790:8790 -v bookorbit-transcripts:/data \
  $(for d in /dev/dri/renderD*; do [ -e "$d" ] && echo "--device $d --group-add $(stat -c %g "$d")"; done) \
  -e TRANSCRIPT_WORKER_KEY='<key>' \
  ghcr.io/bookorbit/bookorbit-transcript-worker:latest
```

The third line passes in AMD or Intel graphics with the group that may use them, and adds nothing on a machine that has none.

An NVIDIA card needs the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) and one more line before the image's name:

```bash
  --gpus all -e NVIDIA_DRIVER_CAPABILITIES=all \
```

To keep the key out of the command and out of `docker inspect`, put it into a file, mount that file, and set `TRANSCRIPT_WORKER_KEY_FILE` to its path instead of `TRANSCRIPT_WORKER_KEY`. The user with ID 1000 in the container has to be able to read it.

### Mac with an Apple processor

[Homebrew](https://brew.sh) installs what the worker needs; Node.js has to be version 24 or newer.

```bash
brew install node pnpm ffmpeg
git clone --depth 1 https://github.com/bookorbit/bookorbit.git ~/bookorbit-transcripts
TRANSCRIPT_WORKER_KEY='<key>' ~/bookorbit-transcripts/workers/transcripts/mac.sh
```

The script builds the worker and adds a login item for the current user, so that it starts at every login and again after a fault. The key is kept in a file only this user can read. Models, the key and the log are in `~/.bookorbit-transcripts`.

- `mac.sh run` runs it in the Terminal window instead, without a login item.
- `mac.sh remove` stops it, removes the login item and the key, and asks before it deletes the models.
- macOS may ask whether `node` may accept incoming connections. BookOrbit reaches the worker only with "Allow".
- A Mac that sleeps does not listen. BookOrbit goes on when it is awake again.

### In BookOrbit's Compose file

The worker is in `docker-compose.yml` behind a profile. Add to `.env`:

```dotenv
COMPOSE_PROFILES=transcripts
TRANSCRIPT_WORKER_KEY=<key>
```

Then `docker compose up -d`, and give BookOrbit the address `http://transcript-worker:8790`. Several profiles are separated by commas. To pass in AMD or Intel graphics, add this to `docker-compose.override.yml`, with the number that `stat -c %g /dev/dri/renderD128` prints:

```yaml
services:
  transcript-worker:
    devices:
      - /dev/dri/renderD128:/dev/dri/renderD128
    group_add:
      - "992"
```

An install from before podcasts first needs the `transcript-worker` service and volume from the current `docker-compose.yml`. With Compose the container is `bookorbit-transcript-worker` and the volume `bookorbit_transcript-worker`: use these names where this page says `bookorbit-transcripts`, and update with `docker compose pull` and `docker compose up -d`.

## The test

The worker listens to nothing before it is tested. The test, started from BookOrbit, takes the machine's ways one after the other. For each it downloads the engine and the model, listens to one minute of a known recording, and compares the words with the true ones. A way is passed over when

- it cannot start, needs more memory than is free, or stops with a fault,
- an hour of sound would take longer than an hour,
- more than 35% of the words are wrong.

The first way that is good enough is kept, also over a restart. Test again after changing the hardware. Every download has a fixed address and checksum, is resumed after an interruption, and is kept in the data folder, so that it is needed only once.

## What the worker does with an episode

The audio is written to the data folder, decoded, and listened to at low priority with half of the processor's threads. All sound is deleted when the episode is done, fails or is stopped. The text stays until BookOrbit has fetched it, for a day at the longest. One episode runs at a time. An episode that is cut off by a restart is sent again.

## Settings

| Variable                     | Default                                       | Meaning                                                            |
| ---------------------------- | --------------------------------------------- | ------------------------------------------------------------------ |
| `TRANSCRIPT_WORKER_KEY`      |                                               | The key, at least 16 characters. `openssl rand -hex 32` makes one. |
| `TRANSCRIPT_WORKER_KEY_FILE` |                                               | A file with the key, instead of the key itself                     |
| `TRANSCRIPT_WORKER_THREADS`  | half of the processor's                       | Processor threads the listening may use                            |
| `TRANSCRIPT_WORKER_MODEL`    | the best the machine can use                  | `small.en` for [English podcasts only](#only-english-podcasts)     |
| `TRANSCRIPT_WORKER_PORT`     | `8790`                                        | Port                                                               |
| `TRANSCRIPT_WORKER_HOST`     | `0.0.0.0`                                     | Address to listen on                                               |
| `TRANSCRIPT_WORKER_DATA_DIR` | `~/.bookorbit-transcripts`, `/data` in Docker | Models, engines, and the running episode. A folder of its own      |

The key and the audio travel over plain HTTP. Keep the port inside the home network or a VPN, and do not forward it to the internet.

## Update

- Docker: `docker pull ghcr.io/bookorbit/bookorbit-transcript-worker:latest`, then `docker rm -f bookorbit-transcripts` and the start command again. The volume keeps the models.
- Mac: `git -C ~/bookorbit-transcripts pull`, then `~/bookorbit-transcripts/workers/transcripts/mac.sh`. The key and the settings are kept.

A version with a newer model downloads it before the next episode and removes the old one. When a version no longer has the way that was kept, BookOrbit asks for a new test.

## When something does not work

The log says what each way did: `docker logs bookorbit-transcripts`, or `~/.bookorbit-transcripts/worker.log` on a Mac.

| What the test says                                        | What helps                                                                                                                  |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Graphics are not among the ways                           | The container was not given the card. Check that `/dev/dri/renderD128` exists on the machine and start the container again. |
| "OpenVINO found no Intel graphics it can use"             | Older than the 11th generation, or the group in `--group-add` is not the one `stat -c %g /dev/dri/renderD128` prints.       |
| "No Vulkan driver for the NVIDIA graphics card was found" | `NVIDIA_DRIVER_CAPABILITIES=all` is missing, or the NVIDIA Container Toolkit is not installed.                              |
| "Not enough memory"                                       | Close other programs, or raise the container's memory limit.                                                                |
| "Not from this worker", in the log                        | The data folder has other things in it, which the worker would delete. Give it an empty one.                                |

To see how fast a tested machine is with a recording of your own, and how much memory it takes:

```bash
docker run --rm -v bookorbit-transcripts:/data -v "$PWD":/sound:ro \
  $(for d in /dev/dri/renderD*; do [ -e "$d" ] && echo "--device $d --group-add $(stat -c %g "$d")"; done) \
  ghcr.io/bookorbit/bookorbit-transcript-worker:latest node dist/measure.js /sound/episode.mp3
```

On a Mac: `node ~/bookorbit-transcripts/workers/transcripts/dist/measure.js episode.mp3`.

## Credits and licences

The test recording is part of BookOrbit's repository and the image. The rest is not: the worker or its image fetches it from the publisher. The image holds OpenVINO, ffmpeg and the graphics drivers, never a model.

| What                                                | From                                                                                                                                                                      | Licence                                                   |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Parakeet TDT 0.6B v3, speech model                  | [NVIDIA](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3), converted for OpenVINO by [FluidInference](https://huggingface.co/FluidInference/parakeet-tdt-0.6b-v3-ov)   | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Whisper large-v3-turbo, small and small.en, models  | [OpenAI](https://github.com/openai/whisper), converted by [whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp)                                                     | MIT                                                       |
| whisper.cpp                                         | [ggml-org](https://github.com/ggml-org/whisper.cpp), built by [Storyteller](https://gitlab.com/storyteller-platform)                                                      | MIT                                                       |
| OpenVINO                                            | [Intel](https://github.com/openvinotoolkit/openvino)                                                                                                                      | Apache 2.0                                                |
| Compute Runtime and Graphics Compiler, in the image | [Intel](https://github.com/intel/compute-runtime)                                                                                                                         | MIT                                                       |
| The recording the test uses                         | Chapter 12 of Pride and Prejudice by Jane Austen, read for [LibriVox](https://librivox.org), [archive.org item](https://archive.org/details/pride_prejudice_krs_librivox) | Public domain                                             |
