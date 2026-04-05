import * as anchor from "@coral-xyz/anchor";
import { readFileSync } from "fs";
import { join } from "path";

async function main() {
  process.env.ANCHOR_PROVIDER_URL = "https://api.devnet.solana.com";
  process.env.ANCHOR_WALLET = `${process.env.HOME}/.config/solana/id.json`;

  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const idlPath = join(process.cwd(), "target/idl/nft_minter.json");
  const idl = JSON.parse(readFileSync(idlPath, "utf-8"));

  const program = new anchor.Program(idl, provider);

  const [registryPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("registry")],
    program.programId
  );

  await program.methods
    .initializeRegistry()
    .accounts({
      registry: registryPda,
      authority: provider.wallet.publicKey,
    })
    .rpc();

  console.log(" Registry initialized!");
}

main().catch(console.error);