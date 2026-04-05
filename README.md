# MINTER — NFT Minting dApp on Solana

A beginner-friendly NFT minting dApp built on Solana devnet. Upload an image, add metadata, and mint it as an NFT — all from the browser.

## What it does

- Connect your Phantom wallet
- Upload an image + fill in name, description, traits
- Image and metadata get stored on IPFS via Pinata
- NFT gets minted on Solana using Metaplex Core standard
- Your minted NFTs show up in your personal gallery

## Tech Stack

| Layer | Technology |
|---|---|
| Smart Contract | Anchor (Rust) |
| NFT Standard | Metaplex Core SDK |
| Frontend | Next.js + Tailwind CSS |
| Storage | Pinata (IPFS) |
| Wallet | Phantom Wallet Adapter |
| Network | Solana Devnet |

## Getting Started

### Prerequisites
- Node.js v18+
- Rust + Solana CLI + Anchor CLI
- Phantom browser extension
- Pinata account (free tier works)

### 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/nft-minting-dapp.git
cd nft-minting-dapp

### 2. Install frontend dependencies
cd frontend
npm install

### 3. Set up environment variables
Create frontend/.env.local:
-NEXT_PUBLIC_RPC_URL=https://api.devnet.solana.com

-NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt_here 

-NEXT_PUBLIC_PROGRAM_ID=your_program_id_here

### 4. Build and deploy the Anchor program
anchor build
anchor deploy --provider.cluster devnet

### 5. Initialize the registry (once only)
npx ts-node scripts/init.ts

### 6. Copy IDL to frontend
cp target/idl/nft_minter.json frontend/src/lib/nft_minter_idl.json

### 7. Run the app
cd frontend
npm run dev

Open http://localhost:3000 in your browser.

## Project Structure

nft-minting-dapp/
├── programs/         # Anchor smart contract (Rust)
├── scripts/          # One-time setup scripts
├── target/           # Compiled program + IDL (auto-generated)
└── frontend/
    └── src/
        ├── app/          # Next.js pages
        ├── components/   # UI components
        ├── hooks/        # React hooks
        └── lib/          # Pinata, Metaplex, Anchor helpers

## Notes

- This runs on Solana devnet — no real money involved
- Get free devnet SOL at https://faucet.solana.com
- NFTs are viewable on https://explorer.solana.com/?cluster=devnet

## License

MIT
