import { Program, AnchorProvider } from "@coral-xyz/anchor";
import { Connection, PublicKey } from "@solana/web3.js";
import { AnchorWallet } from "@solana/wallet-adapter-react";
import idl from "./nft_minter_idl.json";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const idlJson = idl as any;

export function getProgram(connection: Connection, wallet: AnchorWallet) {
  const provider = new AnchorProvider(connection, wallet, { commitment: "confirmed" });
  return new Program(idlJson, provider);
}

export async function registerMintOnChain(
  program: Program<any>,
  metadataUri: string
) {
  // find registry pda
  const [registryPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("registry")],
    program.programId
  );

  // fetch registry data
  const registry = await (program.account as any)["registry"].fetch(registryPda);
  // get mint index
  const mintIndex = registry.totalMints.toNumber();

  // create mint record pda
  const [mintRecordPda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("mint_record"),
      program.provider.publicKey!.toBuffer(),
      Buffer.from(new Uint8Array(new BigInt64Array([BigInt(mintIndex)]).buffer)),
    ],
    program.programId
  );

  // call smart contract
  await program.methods
    .registerMint(metadataUri)
    .accounts({
      registry: registryPda,      // global storage
      mintRecord: mintRecordPda,  // this nft record
      user: program.provider.publicKey!, // user -> wallet
    })
    .rpc(); // sends transaction to the blockchain and waits for confirmation
}