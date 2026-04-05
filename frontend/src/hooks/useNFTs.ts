import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { walletAdapterIdentity } from "@metaplex-foundation/umi-signer-wallet-adapters";
import { mplCore } from "@metaplex-foundation/mpl-core";
import { dasApi, DasApiInterface } from "@metaplex-foundation/digital-asset-standard-api";
import { publicKey } from "@metaplex-foundation/umi";

export type NFTAsset = {
  id: string;
  name: string;
  image: string;
  description: string;
};

export function useNFTs() {
  const wallet = useWallet();
  const [nfts, setNfts] = useState<NFTAsset[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!wallet.publicKey) return;

    const fetchNFTs = async () => {
      setLoading(true);
      try {
        const umi = createUmi(
          process.env.NEXT_PUBLIC_RPC_URL || "https://api.devnet.solana.com"
        )
          .use(walletAdapterIdentity(wallet))
          .use(mplCore())
          .use(dasApi());

        const rpc = umi.rpc as unknown as DasApiInterface;

        const assets = await rpc.getAssetsByOwner({
          owner: publicKey(wallet.publicKey!.toString()),
        });

        const resolved = await Promise.all(
          assets.items.map(async (asset: any) => {
            try {
              const res = await fetch(asset.content.json_uri);
              const meta = await res.json();
              return {
                id: asset.id,
                name: meta.name || "Unnamed",
                image: meta.image || "",
                description: meta.description || "",
              };
            } catch {
              return {
                id: asset.id,
                name: "Unknown",
                image: "",
                description: "",
              };
            }
          })
        );

        setNfts(resolved);
      } catch (e) {
        console.error("Failed to fetch NFTs:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, [wallet.publicKey]);

  return { nfts, loading };
}