import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { walletAdapterIdentity } from "@metaplex-foundation/umi-signer-wallet-adapters";
import { mplCore, createV1 } from "@metaplex-foundation/mpl-core";
import { generateSigner } from "@metaplex-foundation/umi";
import { WalletContextState } from "@solana/wallet-adapter-react";

export async function mintNFT(
    wallet: WalletContextState,
    metadataUri:string,
    name: string
): Promise<string> {
    const umi = createUmi(process.env.NEXT_PUBLIC_RPC_URL|| "https://api.devnet.solana.com")
    .use(walletAdapterIdentity(wallet))
    .use(mplCore());

    const assetSigner = generateSigner(umi);

    await createV1(umi, {
        asset: assetSigner,
        name,
        uri: metadataUri,
    }).sendAndConfirm(umi);

    return assetSigner.publicKey.toString();
}