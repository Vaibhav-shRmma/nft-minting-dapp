use anchor_lang::prelude::*;
declare_id!("6ri9nGdvokVAchj7HzZ5PSbMgLBgXD6y356M3sJE1vAJ");

#[program]
pub mod nft_minter {
    use super::*;
// function called before minting:-tracks who minted and increase mint count
    pub fn register_mint(ctx: Context <RegisterMint>, metadata_url: String) -> Result<()>{
        let registry = &mut ctx.accounts.registry;
        registry.total_mints += 1;
        registry.last_minter = ctx.accounts.user.key();

        let record = &mut ctx.accounts.mint_record;
        record.owner = ctx.accounts.user.key();
        record.metadata_url = metadata_url;
        record.mint_index = registry.total_mints;
        record.timestamp = Clock::get()?.unix_timestamp;

        emit!(MintRegistered {
            minter: ctx.accounts.user.key(),
            mint_index: registry.total_mints,
        });
        Ok(())
    }

    pub fn initialize_registry(ctx: Context<InitializeRegistry>) -> Result<()> {
        let registry = &mut ctx.accounts.registry;
        registry.total_mints = 0;
        registry.authority = ctx.accounts.authority.key();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeRegistry<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + Registry::INIT_SPACE,
        seeds = [b"registry"],
        bump

    )]
    pub registry: Account<'info, Registry>,

    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(metadata_url: String)]
pub struct RegisterMint<'info> {
    #[account(mut, seeds = [b"registry"], bump)]
    pub registry: Account<'info, Registry>,
    #[account(
        init,
        payer = user,
        space = 8 + MintRecord::INIT_SPACE,
        seeds = [b"mint_record", user.key().as_ref(), &registry.total_mints.to_le_bytes()],
        bump
    )]
    pub mint_record: Account<'info, MintRecord>,

    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
#[derive(InitSpace)]
pub struct Registry {
    pub total_mints: u64,
    pub last_minter: Pubkey,
    pub authority: Pubkey,
}

#[account]
#[derive(InitSpace)]
pub struct MintRecord {
    pub owner: Pubkey,
    #[max_len(200)]
    pub metadata_url: String,
    pub mint_index: u64,
    pub timestamp: i64,
}

#[event]
pub struct MintRegistered {
    pub minter: Pubkey,
    pub mint_index: u64,
}