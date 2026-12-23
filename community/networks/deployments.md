---
id: deployments
title: Smart Contract Deployments
sidebar_position: 1
---

# Smart Contract Deployments

This reference consolidates all active **mainnet** smart contract deployments across the Creative Platform ecosystem. Whenever you interact with a contract directly or verify a transaction in your wallet, cross-check the contract address against this table and confirm it on the corresponding block explorer.

> **Security notice:** Deprecated testnet deployments (including Polygon Mumbai) have been removed from this reference. Always double-check that your wallet is connected to the intended mainnet network before signing any transaction.

## Primary Network: Base

**Base** is the primary Layer-2 network for current Creative Platform products, including Creative TV, Creative Finance, meTokens, Unlock Protocol memberships, and SimplePredictionMarket deployments. Its low transaction fees and Ethereum security inheritance make it practical for everyday creator actions such as splits, token-gating, and USDC yield workflows.

Block explorer: [basescan.org](https://basescan.org)

| Name | Type | Address |
| --- | --- | --- |
| ManagedAccountFactory | Managed Account Factory | `0xE90DebFD907F5B655f22bfC16083E45994d708bE` |
| Creative Marketplace | MarketplaceV3 | `0x6b69543bD0D96041ecB3affECFE1E5d5C9e8DFeC` |
| Diamond | Diamond | `0xba5502db2aC2cBff189965e991C07109B14eB3f5` |
| MetokenFactory | MetokenFactory | `0xb31Ae2583d983faa7D8C8304e6A16E414e721A0B` |
| Big Staking | StakeERC721 | `0xCc5447e03b827CE620BCfC8D3b4edF3043D43704` |
| Big Vote | Vote | `0xe26e4c90e38Bf7a2753e97397307DD6fA7e576A2` |
| Creative Vote | Vote | `0x24609A5CBe0f50b67E0E7D7494885a6eB19404BF` |
| SimplePredictionMarket | SimplePredictionMarket | `0x821c88f0022A90bE4C0B85D3AA3B7B709Ede981A` |
| CREATE3Factory | CREATE3Factory | `0x2D8234BfC4e05E122176C37e4A97c4b7Ab6f2efB` |
| CRTV Juneteenth | OpenEditionERC721 | `0x214cDD4C76Aa2A632Cc64AF522326f2a1f191908` |
| BIG Coin LP | DEX | `0xADC9c9270A394fB84CF28E28D45e2513CEAD35Bb` |
| BigCoin | ERC20 | `0x7DFECBf3bf20eA5B1fAce4f6936be71be130Bd56` |

## Polygon

**Polygon PoS** hosts earlier Creative Platform releases, collaborative revenue splits, legacy marketplace contracts, and Creative Organization DAO governance deployments. Creators holding legacy assets minted prior to the Base migration can inspect and manage them here.

Block explorer: [polygonscan.com](https://polygonscan.com)

| Name | Type | Address |
| --- | --- | --- |
| Monster Splits | Split | `0x2A9E6455c6881B5d9D077689D2C1C5D98D138880` |
| AirdropERC20Claimable | Airdrop ERC20 Claimable | `0xf7cB477d34164E839e4dcc664a27339188121a0f` |
| ManagedAccountFactory | Managed Account Factory | `0xE90DebFD907F5B655f22bfC16083E45994d708bE` |
| Creative Marketplace | MarketplaceV3 | `0x73fc5ce98Ea878F134bf277aa94765D71a0cDC4F` |
| CreativeTvFactory | CreativeTvFactory | `0x477684302C60B08F554058c2248e94EF37B12F71` |
| DecentralizedStableCoin | DecentralizedStableCoin | `0xfEEA5e6d00Ba985A416b12D9cC34Dc71345411eD` |
| BigCoin | DecentralizedStableCoin | `0x21a113A51B4351A8FB9211613E290E6c71e08bB9` |
| BigCoin | ERC20 | `0xCc273dBf63548a9C4d31Db1cf1be37FCC02b4EA1` |
| UrbanUpriseCrew | UrbanUpriseCrewNFT | `0xca17D20f1A3d14c6ea977333CdE6185eF9C759f3` |

## Optimism

**Optimism** hosts historical governance, treasury, auction, and meToken infrastructure contracts deployed during Creative Platform's multi-chain expansion.

Block explorer: [optimistic.etherscan.io](https://optimistic.etherscan.io)

| Name | Type | Address |
| --- | --- | --- |
| Auction | Auction | `0x122455e85E1484b299966795C748d0c5e4d1b7F1` |
| Governor | Governor | `0xAa42C1e7E767CEfCD41536aA73e03bDf16Cf1C34` |
| Treasury | Treasury | `0x85A56A9572145260d40e8D8F55c8468C18773DA0` |
| ManagedAccountFactory | Managed Account Factory | `0xE90DebFD907F5B655f22bfC16083E45994d708bE` |
| Diamond | Diamond | `0xdD830E2cdC4023d1744232a403Cf2F6c84e898D1` |
| MetokenFactory | MetokenFactory | `0x7BE650f4AA109377c1bBbEE0851CF72A8e7E915C` |
| BigCoin | ERC20 | `0x5DaAA73663347B1167839fE739ed863C2DA5d032` |
| G2 - Monster | ERC721 | `0x4eD76F0DbE01197112b239E14A99b8cf5924778f` |

## Arbitrum

**Arbitrum One** contains legacy token drop and liquidity pool contracts maintained for historical compatibility and community reference.

Block explorer: [arbiscan.io](https://arbiscan.io)

| Name | Type | Address |
| --- | --- | --- |
| Big Coin | TokenDrop | `0x56C600F9D24B318cF2931c28747ECD2E92160716` |
| CreateSwap LP Token | DEX | `0x68f2e853Ae8E715A4f1Bf9B4c8423fdF329724c6` |

## Verifying Contracts & Security Best Practices

Before interacting with any smart contract address:

1. **Match the full address:** Compare both the opening and closing characters of the address shown in your wallet prompt against the table above — phishing interfaces often spoof similar prefixes.
2. **Confirm verified source code:** On Basescan, Polygonscan, Optimistic Etherscan, or Arbiscan, look for the verified contract checkmark indicating that the deployed bytecode matches the published Solidity source.
3. **Review token approvals:** When approving ERC-20 allowances (for example, USDC deposits or swaps), prefer exact-amount approvals rather than unlimited approvals wherever supported.
4. **Stay informed on risks:** Review our [Security & Risks](/community/security/risks) documentation and [Smart Contract Guidelines](/community/contributing/smart-contract-guidelines) before integrating with or building on top of Creative Platform contracts.
