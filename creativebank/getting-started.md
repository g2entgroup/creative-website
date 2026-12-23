---
id: getting-started
title: Account Setup & Funding
sidebar_position: 2
---

# Account Setup & Funding

Managing creator finances on-chain should feel as straightforward as logging into a modern SaaS dashboard. This guide explains how to sign in to [Creative Finance](https://finance.creativeplatform.xyz), fund your Base wallet with fiat, swap creator tokens into stablecoins, and review your transaction history.

## 1. Sign In & Create Your Embedded Wallet

Creative Finance uses **Privy** for authentication and embedded wallet management:

- **Supported logins:** Sign in quickly using **Email OTP** (one-time passcode) or **Google OAuth**.
- **Embedded wallet provisioning:** On first login, an embedded Ethereum-compatible wallet is created for you automatically on **Base**. You do not need to install MetaMask or manually configure RPC endpoints.
- **Stable wallet identity:** Your wallet address serves as your persistent identifier across on-chain transactions, activity feeds, and membership checks.

Users who already hold an external wallet (such as Coinbase Wallet or another EVM wallet) can connect directly if preferred.

## 2. Fund Your Wallet via Coinbase Onramp

To bring US dollars onto Base without leaving Creative Finance, the platform integrates **Coinbase Onramp**:

### Express Checkout (Headless v2 Flow)

For supported mobile and desktop browsers, **Express Checkout** enables fast funding using **Apple Pay** or **Google Pay** directly inside the funding workflow.

### All Payment Methods (Popup Fallback)

If you prefer traditional **debit card** or **ACH bank transfer** options, Creative Finance routes you smoothly to Coinbase's popup checkout flow while preserving your wallet reference for uninterrupted transaction tracking.

Because Coinbase Onramp is operated by a regulated Money Services Business, identity verification (KYC) and fraud screening occur directly within Coinbase's secure interface. Creative Platform never collects or stores your government ID, SSN, or bank account credentials.

## 3. Convert Creator Earnings to USDC

When fans engage with your catalog or buy your **meToken**, or when collaborators pay into smart contract splits, balances arrive on Base. Inside Creative Finance you can:

1. **Review incoming tokens** across your real-time Alchemy-powered wallet activity feed.
2. **Swap supported tokens** (including meTokens and supported stablecoins such as USDS, DAI, GHO, or USDT) into **USDC on Base**.
3. **Confirm transaction details:** Always review network gas estimates and expected output amounts before approving a swap.

## 4. Tracking Activity & Withdrawing

Every deposit, swap, vault interaction, and fee distribution appears in your wallet ledger indexed on Base:

- **Real-time monitoring:** Alchemy RPC and activity APIs ensure balances and transfers update promptly after on-chain confirmation.
- **Off-ramping to your bank:** When you need to pay studio bills, rent, or production invoices, transfer USDC to your regulated Coinbase account or supported off-ramp provider to withdraw USD directly to your bank account.

## Best Practices for Account Security

- **Protect your login email:** Enable two-factor authentication (2FA) on the Google or email account linked to your Privy login.
- **Verify network selection:** Creative Finance operates on **Base Mainnet** in production. Confirm that external deposits sent from exchanges are routed over the Base network — sending assets on the wrong network can result in permanent loss or difficult recovery.
- **Bookmark the official URL:** Always access the dashboard directly at `https://finance.creativeplatform.xyz`.

Next: [Yield Strategies & Vault Fees](/finance/yield-and-vaults).
