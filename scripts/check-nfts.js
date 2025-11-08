const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Checking NFTs for address:", deployer.address);

  // Get contract addresses
  const contractAddresses = require("../contract-addresses.json");
  
  // Get NFT Collection contract
  const NFTCollection = await ethers.getContractFactory("NFTCollection");
  const nftCollection = NFTCollection.attach(contractAddresses.NFT_COLLECTION);

  // Get owned tokens
  const tokens = await nftCollection.getOwnedTokens(deployer.address);
  console.log("Owned NFTs:", tokens.map(t => t.toString()));

  // Get details for each token
  for (let tokenId of tokens) {
    const rarity = await nftCollection.getTokenRarity(tokenId);
    const dailyReward = await nftCollection.getTokenDailyReward(tokenId);
    const ability = await nftCollection.getTokenSpecialAbility(tokenId);
    const uri = await nftCollection.tokenURI(tokenId);
    
    console.log(`\nNFT #${tokenId}:`);
    console.log("Rarity:", ["NORMAL", "RARE", "EPIC", "LEGENDARY"][rarity]);
    console.log("Daily Reward:", ethers.formatEther(dailyReward), "GCWAN");
    console.log("Special Ability:", ability);
    console.log("Token URI:", uri);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error:", error);
    process.exit(1);
  });