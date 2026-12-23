---
id: livestreaming-and-gating
title: Livestreaming & Token-Gated Access
sidebar_position: 3
---

# Livestreaming & Token-Gated Access

Live video builds a level of community trust and immediacy that pre-recorded feeds rarely match. Creative TV combines **Livepeer** low-latency livestreaming with on-chain **token-gating** so creators can turn live premieres, listening parties, studio sessions, and Q&As into meaningful member experiences.

## Setting Up a Livestream

Livestreaming is included with the **Creator Membership** (see [Creators](/creators) for current membership details). Once unlocked:

1. **Create a stream session:** Open your creator dashboard and initialize a new livestream to receive your RTMP ingest URL and stream key.
2. **Connect broadcasting software:** Paste your ingest settings into OBS Studio, Streamlabs, or any RTMP-compatible mobile encoder.
3. **Verify stream health:** Use a stable wired or high-bandwidth connection, set keyframes to 2 seconds, and test audio levels before announcing your broadcast.
4. **Go live:** As soon as your encoder connects, Livepeer transcodes and distributes your feed globally across its adaptive delivery network.

> **Security tip:** Treat your stream key like a password. Never display it on screen during a broadcast or commit it to public repositories.

## Token-Gating Exclusive Content

Not every video or livestream needs to be wide open. Creative TV supports **token-gated playback** so you can reward supporters who hold specific on-chain credentials:

- **Unlock Protocol memberships:** Gate full streams or archived replays behind your community membership pass (NFT key) on Base.
- **Creator meToken gating:** Require viewers to hold a minimum balance of your personal **meToken** to unlock live studio sessions, early album drops, or behind-the-scenes footage.

### How Gated Playback Verification Works

When a viewer opens a token-gated stream or video, Creative TV performs a server-verified access check before issuing playback authorization:

1. The viewer authenticates with their Creative TV smart account (and any linked wallet addresses associated with their profile).
2. The backend verifies a signed authentication token (JWT) and checks current on-chain ownership or meToken balance against the creator's gate threshold.
3. Livepeer's webhook-backed playback policy grants stream access only to authorized sessions, preventing unauthorized viewers from scraping raw playback URLs.

This gives creators reliable, programmable paywalls without locking fan relationships inside a single closed social network.

## Accessibility & Global Reach with AI Tools

Through Livepeer AI workflows integrated into Creative TV's backend routes, creators can enrich recorded streams and uploads with:

- **Automated transcription** to generate searchable text and captions for deaf or hard-of-hearing viewers.
- **Translation workflows** so international fans can engage with English-language interviews, tutorials, and documentaries.
- **Highlights and metadata reuse** to turn long live sessions into concise clips, show notes, and promotional posts.

## Turning Live Moments Into Ongoing Value

Livestreams do not have to disappear when the broadcast ends. After wrapping a session, publish the replay on your channel, attach collaborator credits, register original segments as programmable IP, or link viewers directly to your **Creative Finance** and community channels.

Next: [Monetization, Splits & Programmable IP](/creativetv/monetization-and-ip).
