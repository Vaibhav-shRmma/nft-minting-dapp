"use client";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Link from "next/link";
import NFTGallery from "@/components/NFTGallery";
import StatsBar from "@/components/StatsBar";


const WalletMultiButton = dynamic(
  () => import("@solana/wallet-adapter-react-ui").then(m => m.WalletMultiButton),
  { ssr: false }
);

export default function Dashboard() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    if (!publicKey) return;
    connection.getBalance(publicKey).then((b) => setBalance(b / 1e9));
  }, [publicKey, connection]);

  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-purple-400">MINTER</h1>
          <WalletMultiButton />
        </div>

        {!publicKey ? (
          <div className="text-center mt-24 text-gray-400">
            <p className="text-xl mb-4">Connect your Phantom wallet to start minting</p>
          </div>
        ) : (
          <>
            <StatsBar balance={balance} />
            <div className="flex justify-between items-center mt-10 mb-4">
              <h2 className="text-lg font-semibold">Your NFTs</h2>
              <Link
                href="/mint"
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm transition"
              >
                + Mint New NFT
              </Link>
            </div>
            <NFTGallery />
          </>
        )}
      </div>
    </main>
  );
}