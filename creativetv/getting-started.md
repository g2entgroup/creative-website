---
id: getting-started
title: Getting Started & Uploading
sidebar_position: 2
---

# Getting Started & Uploading

Creative TV is designed so independent artists and fans can get started in minutes — no browser wallet extensions or cryptocurrency jargon required. This guide explains how authentication, smart accounts, video uploads, and analytics work under the hood.

## Passwordless Onboarding with Account Kit

When you visit [Creative TV](https://tv.creativeplatform.xyz) and sign in, authentication is handled by **Alchemy Account Kit** using ERC-4337 account abstraction:

1. **Choose your login method:** Sign in using your email address, social account, or passkey.
2. **Automatic smart account creation:** Behind the scenes, Creative TV provisions a **ModularAccountV2** smart contract account on **Base** tied to your identity.
3. **Gas sponsorship & batched actions:** For supported onboarding actions, paymaster gas sponsorship reduces or eliminates the need to hold ETH just to interact with the app. Bundled transactions also allow complex multi-step actions (such as approving and executing a contract call) to confirm cleanly in a single flow.
4. **Persistent sessions:** Session signatures allow seamless playback and creator interactions without forcing a wallet popup on every click, automatically refreshing as sessions approach expiration.

This architecture lets newcomers experience Web3 ownership benefits immediately while advanced users can still inspect and verify every on-chain action on [Basescan](https://basescan.org).

## Uploading Video to Livepeer

Creative TV uses **Livepeer** for decentralized video storage, transcoding, and CDN delivery. Every upload passes through a resilient pipeline:

### 1. Resumable TUS Uploads

Large video files — such as HD music videos, concert recordings, or podcast episodes — are uploaded using the **TUS resumable upload protocol**. Unlike single-shot HTTP uploads that fail completely if your Wi-Fi flickers, TUS breaks transfers into chunks and resumes automatically from the last confirmed byte.

### 2. Adaptive Transcoding

Once your upload finishes, Livepeer transcodes the source file into multiple adaptive bitrate renditions (for example, 1080p, 720p, and 480p). Viewers automatically receive the smoothest playback quality for their device and connection speed without buffering stalls.

### 3. Optional AI Enhancements

Livepeer's media pipeline also supports optional AI processing — including **automated transcription and translation** — helping creators add captions, improve accessibility, and reach international audiences faster.

## Preparing High-Quality Metadata

Strong metadata helps both viewers and search engines understand your release:

- **Title:** Lead with the artist name and release title (for example, `All In — Official Music Video`).
- **Description:** Summarize the release, credit collaborators (producers, directors, featured artists), and include links to related releases or your community channels.
- **Thumbnail:** Provide a high-contrast 16:9 image that remains legible on mobile feeds.
- **Access settings:** Choose whether the video is publicly discoverable or restricted to holders of a specific membership pass or meToken.

## Analytics & Performance Tracking

Inside the creator dashboard, view tracking and engagement metrics help you understand which releases resonate most with your audience. Combined with the **Leaderboard** on Creative TV, these insights help emerging artists build visible momentum and demonstrate real audience interest to collaborators and brands.

Continue to [Livestreaming & Token-Gated Access](/creativetv/livestreaming-and-gating) to learn how to host live broadcasts and protect subscriber-only content.
