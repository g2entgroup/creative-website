---
id: frontend-stack
title: Frontend Stack
sidebar_position: 2
---

# Frontend Stack

The Creative Platform suite spans several focused web applications — including Creative TV (`tv.creativeplatform.xyz`), Creative Finance (`finance.creativeplatform.xyz`), Mixtape (`mixtape.creativeplatform.xyz`), and Creative Pixels (`create.creativeplatform.xyz`) — alongside this documentation and marketing site (`creativeplatform.xyz`). Choosing consistent, well-supported frontend technologies keeps development fast and makes it easier for new contributors to move across repositories.

## Core Application Stack

Our primary product applications are built on a modern React and TypeScript stack:

- **[Next.js](https://nextjs.org) (App Router):** Server and client rendering, API route handlers, optimized asset delivery, and clean file-based routing across complex multi-view apps.
- **React & TypeScript:** Strongly typed UI components, hooks, and API contracts that catch integration bugs early in review.
- **Tailwind CSS & shadcn/ui:** Utility-first styling paired with accessible, composable UI primitives built on Radix UI. Consistent design tokens help maintain responsive layouts across desktop and mobile devices.

## Web3, Auth & Media Infrastructure

Because creators and fans should not have to wrestle with browser extensions or seed phrases just to watch a video or manage earnings, our frontend stack integrates specialized infrastructure SDKs:

- **Alchemy Account Kit:** Powers passwordless authentication (email, social login, passkeys) and ERC-4337 smart contract accounts on Base, enabling gas sponsorship and batched transactions.
- **Privy:** Handles authentication (Email OTP, Google OAuth) and embedded wallet management in Creative Finance so users can bridge seamlessly between fiat on-ramps and on-chain vaults.
- **Viem & Wagmi:** Type-safe Ethereum client utilities and React hooks for contract reads, transaction simulations, wallet state, and multi-chain network handling.
- **Livepeer:** Decentralized video transcoding, low-latency livestreaming, TUS resumable uploads, and playback components with support for token-gated streams.

## Documentation & Marketing Site

This website (`creativeplatform.xyz`) is built with **[Docusaurus](https://docusaurus.io/)**:

- Markdown and MDX authoring for fast, reviewable documentation updates and blog posts.
- Built-in sitemap generation, semantic navigation, and Algolia search indexing.
- Static build output (`yarn build`) with strict broken-link checking enabled to catch dead internal references before deployment.

## Contributor Workflow

When contributing frontend improvements to any Creative Platform repository:

1. **Follow repository conventions:** Check the repository's `README.md` and `CLAUDE.md` / `AGENTS.md` files for branch naming, environment setup, and formatting rules.
2. **Keep accessibility front and center:** Use semantic headings (`h1`–`h3`), descriptive `alt` text on meaningful images, proper keyboard navigation, and clear form labels.
3. **Verify locally before opening a PR:** Run the project's build and type-check commands and confirm there are no broken links, hydration warnings, or console errors.
4. **Coordinate in Discord:** Share UI previews and technical questions in the [Creative Discord](https://discord.com/servers/creative-779364937503604777) before making large architectural changes.

For documentation edits on this site, see [Editing Documentation](/community/contributing/editing-documentation).
