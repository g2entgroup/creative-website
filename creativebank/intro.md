---
id: intro
title: Creative Finance Overview
sidebar_position: 1
---

# Creative Finance Overview

**Creative Finance** ([finance.creativeplatform.xyz](https://finance.creativeplatform.xyz)) is a non-custodial Web3 financial dashboard built on the **Base** network. It bridges the gap between on-chain creator earnings — streaming revenue, splits, meTokens, and sponsorship settlements — and practical day-to-day treasury management denominated in **USDC** and other supported stablecoins.

## Non-Custodial by Design

Unlike traditional fintech neo-banks or custodial exchanges that hold customer deposits in pooled corporate accounts, Creative Finance acts strictly as a software interface to decentralized smart contracts:

- **You control your wallet:** Embedded wallets and connected accounts remain under user control; Creative Platform, Inc. never takes custody of your digital assets or private keys.
- **Regulated fiat rails:** Converting fiat currency (USD) to or from crypto is handled exclusively through regulated third-party partners such as **Coinbase Onramp** and **Halliday**, which execute KYC/CIP identity checks and sanctions screening.
- **Transparent on-chain rules:** Vault fee floors, splits, and protocol allocations are enforced transparently in smart contracts on Base rather than hidden in fine print.

For complete regulatory and compliance details, review our [AML & KYC Policy](/community/legal/aml-kyc) and [Security & Risks](/community/security/risks) documentation.

## Core Architecture

Creative Finance separates three critical concerns for reliability and clarity:

1. **Identity & Wallet Layer (Privy + Alchemy):** Users sign in with Email OTP or Google OAuth via Privy, which provisions an embedded wallet automatically. Alchemy powers reliable RPC connectivity and real-time wallet activity indexing.
2. **Membership Layer (Unlock Protocol):** On-chain NFT membership keys on Base verify tier access (Creator, Professional, or Brand) and determine vault performance fee structures via the on-chain Bouncer contract.
3. **Ledger & Reporting Layer:** A dedicated transactional ledger maps wallet activity to user-friendly earnings histories, enabling accurate **CSV and PDF financial exports** for bookkeeping and tax preparation.

## What You Can Do With Creative Finance

- **Fund seamlessly:** Add funds using Apple Pay, Google Pay, debit card, or ACH via Coinbase Onramp Express Checkout and fallback flows.
- **Manage creator stablecoins:** Consolidate earnings from Creative TV, splits, and brand collaborations into USDC on Base.
- **Explore DeFi yield strategies:** Access Aave and Yearn smart contract vaults with transparent, membership-aware fee tiers.
- **Monitor risk & export records:** Track Health Factor alerts, explore Nexus Mutual covered vault options, and download tax-ready reports.

## Explore This Documentation

- **[Account Setup & Funding](/finance/getting-started):** How Privy authentication, embedded wallets, Coinbase Onramp funding, and stablecoin swaps work.
- **[Yield Strategies & Vault Fees](/finance/yield-and-vaults):** Understanding Aave and Yearn integrations, transparent performance fee tiers, and liquidity controls.
- **[Memberships, Risk Controls & Reporting](/finance/memberships-and-risk):** Unlock Protocol membership tiers, vault coverage, monitoring alerts, and CSV/PDF reporting.

> **Risk notice:** DeFi protocols involve smart contract, liquidity, stablecoin de-pegging, and market risks. Yield rates fluctuate continuously and are never guaranteed. Only interact with amounts you understand and can afford to commit.
