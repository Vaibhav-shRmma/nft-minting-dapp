import { NFTAsset } from "@/hooks/useNFTs";

export default function NFTCard({ nft }: { nft: NFTAsset }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-600 transition">
      {nft.image ? (
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-600 text-sm">
          No image
        </div>
      )}
      <div className="p-4">
        <p className="text-white font-semibold text-sm">{nft.name}</p>
        {nft.description && (
          <p className="text-gray-400 text-xs mt-1 line-clamp-2">
            {nft.description}
          </p>
        )}
        <p className="text-gray-600 text-xs mt-2 truncate">
          {nft.id.slice(0, 12)}...
        </p>
      </div>
    </div>
  );
}