import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const GenesisRegistryModule = buildModule("GenesisRegistryModule", (m) => {
  const registry = m.contract("GenesisRegistry");
  return { registry };
});

export default GenesisRegistryModule;
