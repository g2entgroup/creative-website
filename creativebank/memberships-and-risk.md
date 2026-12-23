---
id: memberships-and-risk
title: Memberships, Risk Controls & Reporting
sidebar_position: 4
---

# Memberships, Risk Controls & Reporting

Creative Finance pairs **Unlock Protocol** memberships with practical risk-monitoring and tax-reporting tools so independent creators, professionals, and brands can treat their creative work like a well-run business.

## Unlock Protocol Membership Tiers

Instead of relying on a closed billing database, Creative Finance checks membership status directly on **Base Mainnet** using **Unlock Protocol** NFT keys. Membership grants verifiable access to reduced vault fees, fee-receiver configuration, and specialized tools across the Creative ecosystem:

- **Creator Membership:** Designed for active independent artists, producers, and video creators. Unlocks the 10% on-chain performance fee floor in Creative Finance alongside livestreaming, AI agent workflows, and prediction markets on Creative TV.
- **Professional Membership:** Built for power users, managers, and creative-economy professionals requiring advanced analytics, Aave E-Mode liquidity options, and early access to ecosystem opportunities and governance roles.
- **Brand Membership:** Tailored for sponsors and agencies running collaborative campaigns with verifiable on-chain tracking, custom DAO matching, native ecosystem placement, and configurable fee-receiver addresses.

See [Creators](/creators), [Fans](/fans), and [Brands](/brands) for current membership pricing and ecosystem benefits.

> **Note on verification:** When you sign in, `MembershipContext` calls `getHasValidKey(address)` against the corresponding Unlock Protocol lock on Base. If your key expires, you can renew directly on-chain to restore member benefits.

## Risk Management & Coverage Options

Proactive risk awareness separates durable creative treasuries from reckless speculation. Creative Finance includes several protective layers:

### Health Factor Monitoring & Alerts

For positions involving borrowing or collateralized exposure, Creative Finance monitors your **Health Factor** continuously. Automated alerts warn you well before positions approach liquidation thresholds, giving you time to add collateral or repay debt.

### On-Chain Indexing & Operational Visibility

By combining **Alchemy** activity feeds with structured **Goldsky** indexing pipelines, the dashboard surfaces real-time position changes, fee events, and incoming transfers so you never have to piece together raw hex logs by hand.

### Nexus Mutual & Underwriting Options

To help mitigate smart contract risk, Creative Finance incorporates **Nexus Mutual** covered vault options and underwriting frameworks for eligible Brand and Professional tiers. Always read the specific coverage terms, exclusions, and claim criteria of any third-party protection protocol before relying on it.

## Financial Reporting & Tax Exports

Bookkeeping is one of the biggest pain points for independent creators working across both Web2 sponsors and Web3 tools. Creative Finance records wallet-linked transaction histories inside a dedicated serverless PostgreSQL ledger (CockroachDB) and provides:

- **Earnings summaries:** Track cumulative deposits, vault performance, splits, and fee distributions over custom date ranges.
- **CSV exports:** Download clean spreadsheet-ready transaction histories to hand off to your accountant or import into bookkeeping software.
- **PDF statements:** Generate readable summaries for internal studio reviews, grant applications, or brand reconciliation.

> **Tax disclaimer:** Creative Platform does not provide legal, tax, or accounting advice. Cryptocurrency swaps, token earnings, and DeFi yield may create taxable events depending on your jurisdiction. Always consult a qualified tax professional when filing returns.

## Further Reading

- [Security & Risks](/community/security/risks) — Ecosystem-wide security guidance.
- [AML & KYC Policy](/community/legal/aml-kyc) — Our non-custodial compliance and third-party reliance framework.
- [Managing Creator Revenue on Base](/blog/managing-creator-revenue-on-base) — Practical guide to creator treasury workflows.
