---
id: yield-and-vaults
title: Yield Strategies & Vault Fees
sidebar_position: 3
---

# Yield Strategies & Vault Fees

Independent creators and small production studios often hold operating reserves in stablecoins between album cycles, brand campaigns, or tour legs. Creative Finance integrates established DeFi infrastructure — **Aave** and **Yearn** on **Base** — so users can evaluate transparent, on-chain liquidity and yield strategies rather than letting USDC sit idle.

## How Vault Strategies Work

A DeFi vault is a smart contract that routes deposited assets (primarily **USDC**) into automated lending or liquidity protocols according to predefined rules:

- **Aave integration:** Deposits supply liquidity to Aave's over-collateralized lending markets on Base, where borrowers pay variable interest determined by real-time pool utilization.
- **Yearn integration:** Yearn vault architecture automates strategy accounting and compounding logic, reducing the manual overhead of claiming and reinvesting rewards.

Interest rates are **variable** and depend entirely on market supply and demand inside the underlying lending protocols. Past APY figures never guarantee future returns.

## Transparent Performance Fee Structure

Many financial products obscure their fee models behind complex spread markups. Creative Finance documents its vault performance fee tiers plainly and enforces the minimum member floor directly on-chain through the **Bouncer** smart contract:

| Account Status | Performance Fee | Fee Receiver |
| --- | --- | --- |
| **Non-Member** | **20%** (fixed, read-only) | Creative Finance Treasury |
| **Creative / Professional / Brand Member** | **10% minimum floor** (configurable upward by vault managers) | Creator/Brand Fee Receiver address (where exposed) |

### Distribution Breakdown

For managed vaults applying performance fee `F`, the fee distribution follows a transparent programmatic formula:

- **Aave allocation:** `50%` of the fee share (`F × 0.5`).
- **Yearn share:** `10%` of the remaining manager share.
- **Net manager share:** `Net_Manager = (F × 0.5) × 0.9`

Because these parameters are checked on-chain by the Vault Factory and Bouncer contract, users can audit the exact fee configuration before making a deposit.

## Liquidity Optimization Controls

For eligible tiers (such as Professional/Investor accounts), Creative Finance supports advanced Aave capital-efficiency features designed for experienced users:

- **Aave E-Mode (Efficiency Mode):** Allows higher borrowing efficiency when collateral and borrowed assets are tightly correlated in price (for example, stablecoin-to-stablecoin strategies).
- **Isolation Mode Controls:** Helps compartmentalize risk exposure when interacting with newer or more volatile collateral types so potential price shocks cannot silently drain unrelated core positions.

## Evaluating DeFi Risks Before Depositing

Before allocating operating funds to any on-chain vault, review these core risk factors:

1. **Smart contract risk:** Bugs in vault contracts, Aave, Yearn, or Base infrastructure could result in partial or total loss of funds.
2. **Stablecoin risk:** Although USDC is designed to track the US dollar, de-pegging or issuer events remain possible.
3. **Liquidity & withdrawal risk:** High borrowing utilization in lending pools can temporarily delay withdrawals until liquidity replenishes.
4. **Rate volatility:** Variable APYs can drop quickly during low borrowing demand.

Read [Memberships, Risk Controls & Reporting](/finance/memberships-and-risk) to learn how Nexus Mutual coverage options, Health Factor alerts, and financial exports help manage ongoing operations.
