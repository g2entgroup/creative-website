---
id: chainlink
title: Chainlink Integrations
sidebar_position: 1
---

# Chainlink Integrations

Creative Platform has used **Chainlink** decentralized oracle services to support provably fair randomness and off-chain account verification in creator campaigns and community tooling. Oracles bridge the gap between deterministic smart contracts and external data sources or cryptographic randomness that cannot safely be generated on-chain alone.

## Chainlink VRF (Verifiable Random Function)

Chainlink VRF generates cryptographic random numbers paired with on-chain proofs that anyone can verify. In creator campaigns and community prize pools, verifiable randomness ensures that winner selection cannot be predicted or manipulated by validators, campaign organizers, or participants.

The standard request lifecycle works as follows:

1. **Query the request fee:** The caller retrieves the required ERC-20 fee token address and amount.
2. **Approve the fee spend:** The caller approves the RNG contract to spend that exact ERC-20 amount.
3. **Submit the randomness request:** The RNG contract transfers the fee, initiates the off-chain VRF job, and returns a request identifier and lock block.
4. **Poll for fulfillment:** The caller checks whether the random number has been delivered for the given `requestId`.
5. **Retrieve the random value:** Once fulfilled, the caller reads the verifiable random output to finalize winner selection or campaign logic.

### Get the Request Fee

Many RNG services require tokens in order to operate. To get the cost of the RNG you may do so using:

```solidity
function getRequestFee() external view returns (address feeToken, uint256 requestFee);
```

This function returns two values:

* **feeToken:** the ERC-20 token that needs to be paid
* **requestFee:** the amount of the token that needs to be paid

### Request a Random Number

Once the user has approved the RNG service spend, they may request a random number like so:

```solidity
function requestRandomNumber() external returns (uint32 requestId, uint32 lockBlock);
```

This function returns two values:

* **requestId:** the unique identifier for this RNG request
* **lockBlock:** the commitment block for this RNG request. Users of the RNG request shouldn't make any changes after the `lockBlock`, otherwise the RNG may be less secure. For example, a prize strategy locks all ticket sales and transfers after the `lockBlock`, because they affect winner selection. Once the request is complete, the strategy unlocks tickets.

### Check if Request is Complete

The user may check if a request is complete:

```solidity
function isRequestComplete(uint32 requestId) external view returns (bool isCompleted);
```

### Retrieve Random Number

```solidity
function randomNumber(uint32 requestId) external returns (uint256 randomNum);
```

## Off-Chain Social Verification (Historical Twitter Verify)

In earlier versions of the Creative Platform, community developers built a **Chainlink-powered Twitter Verification** integration to link a creator's or brand's wallet address to a verified public social handle without relying on a centralized database.

Using a Chainlink external adapter, the contract requested verification of a public proof post linking the wallet address and social account, charging a one-time oracle fee of **0.1 LINK** to cover gas and oracle node execution. While modern Creative Platform apps now streamline onboarding with email and social login via [Alchemy Account Kit and Privy](/creativetv/getting-started), this architecture remains a useful reference for developers designing permissionless social-to-wallet attestations.

A technical walkthrough recorded by community developer *@Crispymangoes* demonstrates how the contract and Chainlink oracle request worked end-to-end: [Chainlink Twitter Verification Walkthrough (YouTube)](https://www.youtube.com/watch?v=BdV3zOOZjCo).

## Further Reading

- [Smart Contract Deployments](/community/networks/deployments) — Active mainnet contract addresses across Base, Polygon, Optimism, and Arbitrum.
- [Smart Contract Guidelines](/community/contributing/smart-contract-guidelines) — Security and engineering standards for contributors.
- [Security & Risks](/community/security/risks) — Overview of smart contract, oracle, and DeFi operational risks.
