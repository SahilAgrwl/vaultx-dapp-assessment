const VaultXTreasuryLedger = artifacts.require('VaultXTreasuryLedger');

module.exports = async function deploy(deployer, network, accounts) {
  // Standalone treasury ledger — no constructor args; owner is the deployer.
  await deployer.deploy(VaultXTreasuryLedger);
  const ledger = await VaultXTreasuryLedger.deployed();
  console.log('✅ VaultXTreasuryLedger deployed at:', ledger.address);
};
