import { useNFTs } from "@/hooks/useNFTs";
import NFTCard from "./NFTCard";

export default function NFTGallery() {
  const { nfts, loading } = useNFTs();

  if (loading) {
    return (
      <div className="text-center text-gray-500 py-12">
        Loading your NFTs...
      </div>
    );
  }

  if (nfts.length === 0) {
    return (
      <div className="text-center text-gray-600 py-12 border border-dashed border-gray-800 rounded-2xl">
        No NFTs yet — mint your first one!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {nfts.map((nft) => (
        <NFTCard key={nft.id} nft={nft} />
      ))}
    </div>
  );
}