import { useAccount, useBalance, useDisconnect } from "wagmi";
import { useWeb3AuthConnect } from "@web3auth/modal/react";
import { formatUnits } from "viem";

function App() {
  const { connect } = useWeb3AuthConnect();
  const { address, isConnected } = useAccount();
  const { data: balance, isLoading: balanceLoading } = useBalance({ address });
  const { disconnect } = useDisconnect();

  const hederaAccountId = address
    ? `0.0.${address.toLowerCase().replace(/^0x/, "")}`
    : null;

  return (
    <div className="app">
      <header>
        <h1>Web3Auth × Hedera</h1>
        <p className="subtitle">Test app — connect and view your Hedera identity</p>
      </header>

      <main>
        {!isConnected ? (
          <section className="card">
            <p>Sign in with Web3Auth to get an EVM-compatible key. On Hedera this maps to an account alias.</p>
            <button type="button" onClick={() => connect()} className="primary">
              Connect
            </button>
          </section>
        ) : (
          <section className="card">
            <h2>Account</h2>
            <dl className="account-dl">
              <dt>EVM address</dt>
              <dd>
                <code className="mono">{address}</code>
              </dd>
              <dt>Hedera account ID (alias)</dt>
              <dd>
                <code className="mono">{hederaAccountId ?? "—"}</code>
              </dd>
              <dt>Balance</dt>
              <dd>
                {balanceLoading
                  ? "Loading…"
                  : balance != null
                    ? `${formatUnits(balance.value, balance.decimals)} ${balance.symbol}`
                    : "—"}
              </dd>
            </dl>
            <p className="note">
              On Hedera, your address is the EVM address alias (
              <a href="https://docs.hedera.com/hedera/core-concepts/accounts/account-properties" target="_blank" rel="noopener noreferrer">
                account properties
              </a>
              ). Format: <code>0.0.&lt;evm_address&gt;</code>. Transfers use this ID.
            </p>
            <button type="button" onClick={() => disconnect()} className="secondary">
              Disconnect
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
