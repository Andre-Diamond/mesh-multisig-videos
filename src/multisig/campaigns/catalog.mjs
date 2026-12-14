// One title drives the Studio ID, Studio's suggested filename and batch exports.
// Keep numbers independent of order: --numbers=02 always selects the same slot.
/** @param {string} number @param {string} title */
const film = (number, title) => {
  const slug = title.replaceAll(' ', '');
  return {number, slug, id: `Multisig-${number}-${slug}`, outName: `${number}-${title.toLowerCase().replaceAll(' ', '-')}`};
};

export const films = {
  setup: film('01', 'Shared Wallet Setup'),
  documents: film('02', 'Document Sign Off'),
  tasks: film('03', 'Batch Task Payouts'),
  history: film('04', 'Token Flow History'),
  alerts: film('05', 'Signer Email Alerts'),
  votes: film('06', 'DRep Voting Record'),
  staking: film('07', 'Treasury Staking'),
  chat: film('08', 'MCP Available Funds'),
  discovery: film('09', 'Onchain Wallet Discovery'),
  cborImport: film('10', 'CBOR Wallet Import'),
};
