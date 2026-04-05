"use client";
import MintForm from "@/components/MintForm";
import Link from "next/link";

export default function MintPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/"
            className="text-gray-400 hover:text-white text-sm transition"
          >
            ← Back
          </Link>
          <h1 className="text-2xl font-bold text-purple-400">Mint NFT</h1>
        </div>

        <MintForm />
      </div>
    </main>
  );
}