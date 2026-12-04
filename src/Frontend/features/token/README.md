# Nexora Token feature

- `TokenPage.jsx`: assembles the overview and wallet.
- `components/`: chart, tokenomics, virtual wallet and action dialog.
- `hooks/useTokenWallet.js`: local state and optional browser persistence.
- `services/demo-wallet.js`: pure demo accounting using integer micro-units.
- `services/token.api.js`: overview data access boundary.
- `data/token.fixture.js`: clearly labelled sample market/sale/activity figures.
- `styles/token.css`: scoped responsive teal/blue UI.

Public routes are `/about-token` and `/wallet` (redirect). The NEX token wallet is intentionally separate from game credits. Amounts allow up to six decimal places; demo withdrawals require a `DEMO-` recipient. No blockchain, exchange or real financial backend is connected. Storage keeps only the latest 50 records and is a single-browser demo, not a secure financial ledger.

For backend integration, replace the fixture service with validated server metadata and the browser ledger with authenticated server operations. Obtain verified project contract/resources from the project owner; do not use another token's addresses. Never put private keys or seed phrases in this frontend.
