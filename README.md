# README.md

# Flare Marketplace Demo

## Contract Address  
**0x66A51288fC74CbfC46037969cbCdf6064775c3dC**  
Explorer: https://coston2-explorer.flare.network/address/0x66A51288fC74CbfC46037969cbCdf6064775c3dC
<img width="1352" height="767" alt="image" src="https://github.com/user-attachments/assets/1477987f-ba53-4d8b-8436-c23e8d5d902f" />

---

## Description  
This project provides a minimal, frontend-integrated marketplace dApp built on the Flare Network.  
Users can create and remove marketplace listings stored on-chain, as well as browse all available listings pulled directly from the deployed smart contract.

The UI is built with Next.js and Wagmi, connecting to the Flare test network through standard wallet providers.  
The implementation demonstrates how to read contract state, write transactions, handle confirmations, and manage reactive UI updates.

---

## Features  

### 🔹 On-Chain Marketplace  
- Add listings with a title and price  
- Remove listings by ID  
- View total listings count  
- Fetch and display detailed listing data (id, owner, title, price, active status)

### 🔹 Wallet Integration  
- Wallet-gated UI (only visible when connected)  
- Automatic transaction confirmation and success feedback  
- Error handling for reverted transactions

### 🔹 Full Smart Contract Interaction  
- Uses viem/wagmi hooks for reading & writing  
- Auto-refreshes after successful transactions  
- Clean separation of concerns through custom hooks (`useMarketplaceContract`)

### 🔹 Developer Friendly  
- Modularized contract ABI and address  
- Self-contained sample UI component for easy integration  
- TypeScript interfaces for stronger safety

---

## How It Solves the Problem  

Managing decentralized marketplace data requires an interface that can:  
1. **Read dynamic on-chain state**  
2. **Write new entries and modify existing ones**  
3. **Provide clear UX for asynchronous blockchain operations**

This project solves these challenges by:  

### ✔ Providing a simple UI for interacting with a marketplace contract  
The frontend exposes intuitive fields for creating listings and removing them, making marketplace management accessible.

### ✔ Automatically handling asynchronous blockchain states  
The custom contract hook manages:  
- Pending transactions  
- Confirmation waiting  
- Error surface  
- Automatic refreshing of on-chain data  

### ✔ Demonstrating real-world dApp patterns  
This implementation shows how to integrate:  
- Contract reads (`useReadContract`)  
- Writes (`useWriteContract`)  
- Transaction watchers (`useWaitForTransactionReceipt`)  
- UI state handling with React  

### ✔ Ideal for learning or extending  
Developers can easily modify this as a base to build:  
- NFT marketplaces  
- Tokenized asset listings  
- Rental/auction systems  
- On-chain service directories  

---

If you need additional views, event listeners, or pagination for listings, feel free to request enhancements!


