"use client";
import { useState } from "react";
import { useWallet, useAnchorWallet, useConnection } from "@solana/wallet-adapter-react";
import { uploadToPinata } from "@/lib/pinata";
import { mintNFT } from "@/lib/metaplex";
import { getProgram, registerMintOnChain } from "@/lib/anchor";

export default function MintForm() {
  const wallet = useWallet();
  const anchorWallet = useAnchorWallet();
  const { connection } = useConnection();

  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [attributes, setAttributes] = useState([{ trait_type: "", value: "" }]);
  const [status, setStatus] = useState<"idle" | "uploading" | "registering" | "minting" | "done" | "error">("idle");
  const [mintedAddress, setMintedAddress] = useState("");
  const [error, setError] = useState("");

  const addAttribute = () => setAttributes([...attributes, { trait_type: "", value: "" }]);

  const handleMint = async () => {
    if (!file || !name || !wallet.publicKey || !anchorWallet) return;
    try {
      setStatus("uploading");
      const metadataUri = await uploadToPinata(file, { name, description, attributes });

      setStatus("registering");
      const program = getProgram(connection, anchorWallet);
      await registerMintOnChain(program, metadataUri);

      setStatus("minting");
      const assetAddress = await mintNFT(wallet, metadataUri, name);

      setMintedAddress(assetAddress);
      setStatus("done");
    } catch (e: any) {
      setError(e.message);
      setStatus("error");
    }
  };

  const statusMessages = {
    uploading: " Uploading to IPFS...",
    registering: " Registering on-chain...",
    minting: " Minting NFT...",
    done: ` Minted! Asset: ${mintedAddress.slice(0, 8)}...`,
    error: `❌ ${error}`,
    idle: "",
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-6 max-w-lg mx-auto space-y-5">
      <h2 className="text-xl font-bold text-white">Mint a New NFT</h2>

      {/* Image upload */}
      <div>
        <label className="text-sm text-gray-400 mb-1 block">Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-700 file:text-white"
        />
      </div>

      {/* Name */}
      <div>
        <label className="text-sm text-gray-400 mb-1 block">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="My Cool NFT"
          className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 text-sm border border-gray-700 focus:outline-none focus:border-purple-500"
        />
      </div>

      {/* Description */}
      <div>
        <label className="text-sm text-gray-400 mb-1 block">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 text-sm border border-gray-700 focus:outline-none focus:border-purple-500"
        />
      </div>

      {/* Attributes */}
      <div>
        <label className="text-sm text-gray-400 mb-2 block">Attributes (traits)</label>
        {attributes.map((attr, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              value={attr.trait_type}
              onChange={(e) => {
                const copy = [...attributes];
                copy[i].trait_type = e.target.value;
                setAttributes(copy);
              }}
              placeholder="Trait"
              className="flex-1 bg-gray-800 text-white rounded-lg px-3 py-1.5 text-sm border border-gray-700"
            />
            <input
              value={attr.value}
              onChange={(e) => {
                const copy = [...attributes];
                copy[i].value = e.target.value;
                setAttributes(copy);
              }}
              placeholder="Value"
              className="flex-1 bg-gray-800 text-white rounded-lg px-3 py-1.5 text-sm border border-gray-700"
            />
          </div>
        ))}
        <button onClick={addAttribute} className="text-purple-400 text-xs mt-1 hover:text-purple-300">
          + Add trait
        </button>
      </div>

      {/* Mint button */}
      <button
        onClick={handleMint}
        disabled={status !== "idle" || !file || !name}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition"
      >
        {status === "idle" ? "Mint NFT" : statusMessages[status]}
      </button>
    </div>
  );
}