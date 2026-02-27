# Web3Auth × Hedera test app

Minimal test app: Web3Auth (Modal) + Hedera Testnet. Connect with social/login, see your EVM address, Hedera account ID alias, and HBAR balance.

## Setup

1. **Client ID**  
   Get a Web3Auth Client ID from [dashboard.web3auth.io](https://dashboard.web3auth.io). Use **Sapphire Devnet** for local development (Sapphire Mainnet does not allow localhost).

2. **Env**  
   Copy `.env.example` to `.env` and set:
   ```bash
   VITE_WEB3AUTH_CLIENT_ID=your_client_id
   ```

3. **Install and run**
   ```bash
   npm install
   npm run dev
   ```

## Hedera account ID

Your Web3Auth wallet is an ECDSA (secp256k1) key. On Hedera this is exposed as an **EVM address account alias**: the same 20-byte address used in EVM calls. In [Hedera account properties](https://docs.hedera.com/hedera/core-concepts/accounts/account-properties) terms:

- **EVM address**: `0x...` (what you see in the app).
- **Hedera account ID (alias)**: `0.0.<evm_address>` — use this in `CryptoTransfer`, `AccountBalanceQuery`, etc.

The app shows both and your HBAR balance on Hedera Testnet.
