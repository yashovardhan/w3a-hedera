import type { Web3AuthContextConfig } from "@web3auth/modal/react";
import { WEB3AUTH_NETWORK, type Web3AuthOptions } from "@web3auth/modal";
import { CHAIN_NAMESPACES } from "@web3auth/no-modal";

const clientId = import.meta.env.VITE_WEB3AUTH_CLIENT_ID;
if (!clientId) {
  console.warn(
    "VITE_WEB3AUTH_CLIENT_ID is not set. Get a Client ID from https://dashboard.web3auth.io"
  );
}

const hederaTestnetChainConfig = {
  chainNamespace: CHAIN_NAMESPACES.EIP155,
  chainId: "0x128",
  rpcTarget: "https://testnet.hashio.io/api",
  displayName: "Hedera Testnet",
  blockExplorerUrl: "https://hashscan.io/testnet",
  ticker: "HBAR",
  tickerName: "Hedera",
  decimals: 8,
  logo: "https://images.web3auth.io/hedera.svg",
};

const web3AuthOptions: Web3AuthOptions = {
  clientId: clientId ?? "",
  web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
  chains: [hederaTestnetChainConfig],
  defaultChainId: "0x128",
};

const web3AuthContextConfig: Web3AuthContextConfig = {
  web3AuthOptions,
};

export default web3AuthContextConfig;
