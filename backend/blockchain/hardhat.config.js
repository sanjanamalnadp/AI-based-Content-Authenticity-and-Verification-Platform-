import "dotenv/config";
import { webcrypto } from "node:crypto";
import hardhatToolboxMochaEthers from "@nomicfoundation/hardhat-toolbox-mocha-ethers";

if (!globalThis.crypto) {
  globalThis.crypto = webcrypto;
}

const defineArrayMethod = (name, implementation) => {
  if (!(name in Array.prototype)) {
    Object.defineProperty(Array.prototype, name, {
      value: implementation,
      writable: true,
      configurable: true,
    });
  }
};

defineArrayMethod("toReversed", function () {
  return [...this].reverse();
});

defineArrayMethod("toSorted", function (compareFn) {
  return [...this].sort(compareFn);
});

defineArrayMethod("toSpliced", function (start, deleteCount, ...items) {
  const copy = [...this];
  copy.splice(start, deleteCount ?? copy.length - start, ...items);
  return copy;
});

defineArrayMethod("with", function (index, value) {
  const copy = [...this];
  const normalizedIndex = index < 0 ? copy.length + index : index;

  if (normalizedIndex < 0 || normalizedIndex >= copy.length) {
    throw new RangeError("Invalid index");
  }

  copy[normalizedIndex] = value;
  return copy;
});

const ALCHEMY_AMOY_URL = process.env.ALCHEMY_AMOY_URL || "";
const WALLET_MNEMONIC = process.env.WALLET_MNEMONIC || "";
const hasAmoyUrl = Boolean(ALCHEMY_AMOY_URL.trim());
const hasWalletMnemonic = Boolean(WALLET_MNEMONIC.trim());
const hasCompleteAmoyConfig = hasAmoyUrl && hasWalletMnemonic;

if (hasAmoyUrl && !hasWalletMnemonic) {
  console.warn("WALLET_MNEMONIC is not set. Add it to enable Amoy deployment.");
}

if (!hasAmoyUrl && hasWalletMnemonic) {
  console.warn("ALCHEMY_AMOY_URL is not set. Add it to enable Amoy deployment.");
}

const config = {
  solidity: "0.8.24",
  networks: {
    ...(hasCompleteAmoyConfig && {
      amoy: {
        type: "http",
        url: ALCHEMY_AMOY_URL,
        accounts: {
          mnemonic: WALLET_MNEMONIC,
          path: "m/44'/60'/0'/0",
          initialIndex: 0,
          count: 1,
        },
      },
    }),
  },
  plugins: [hardhatToolboxMochaEthers],
};

export default config;
