const hre = require("hardhat");

async function main() {
    console.log("Deploying CharityPlatform contract...");
    
    // Get the ContractFactory
    const CharityPlatform = await hre.ethers.getContractFactory("CharityPlatform");
    
    // Deploy the contract
    const charityPlatform = await CharityPlatform.deploy();
    
    // Wait for the deployment to be mined
    await charityPlatform.deployed();
    
    console.log(`CharityPlatform deployed to: ${charityPlatform.address}`);
    
    // Create some sample campaigns for testing
    console.log("Creating sample campaigns...");
    
    try {
        // Get signers
        const [deployer, addr1, addr2] = await hre.ethers.getSigners();
        
        // Sample campaign 1 - Education
        const deadline1 = Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60); // 30 days from now
        await charityPlatform.createCampaign(
            "Hỗ trợ xây dựng trường học cho trẻ em vùng cao",
            "Chiến dịch quyên góp xây dựng trường học cho 200 trẻ em tại vùng núi cao Sapa, Lào Cai.",
            "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=250&fit=crop&auto=format&q=80",
            hre.ethers.utils.parseEther("50"), // 50 ETH target
            deadline1,
            addr1.address,
            "education"
        );
        
        // Sample campaign 2 - Disaster Relief
        const deadline2 = Math.floor(Date.now() / 1000) + (15 * 24 * 60 * 60); // 15 days from now
        await charityPlatform.createCampaign(
            "Cứu trợ khẩn cấp cho nạn nhân lũ lụt miền Trung",
            "Hỗ trợ khẩn cấp thực phẩm, nước sạch và thuốc men cho 500 gia đình bị ảnh hưởng bởi lũ lụt.",
            "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=250&fit=crop&auto=format&q=80",
            hre.ethers.utils.parseEther("100"), // 100 ETH target
            deadline2,
            addr2.address,
            "disaster"
        );
        
        // Sample campaign 3 - Medical
        const deadline3 = Math.floor(Date.now() / 1000) + (60 * 24 * 60 * 60); // 60 days from now
        await charityPlatform.createCampaign(
            "Điều trị ung thư cho em bé 5 tuổi",
            "Hỗ trợ chi phí điều trị ung thư máu cho em Minh An, 5 tuổi, con của gia đình có hoàn cảnh khó khăn.",
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop&auto=format&q=80",
            hre.ethers.utils.parseEther("20"), // 20 ETH target
            deadline3,
            addr1.address,
            "medical"
        );
        
        console.log("Sample campaigns created successfully!");
        
        // Make some sample donations
        console.log("Making sample donations...");
        
        await charityPlatform.connect(addr1).donate(1, "Chúc mình thành công!", false, {
            value: hre.ethers.utils.parseEther("5")
        });
        
        await charityPlatform.connect(addr2).donate(2, "Mong mọi người được an toàn", false, {
            value: hre.ethers.utils.parseEther("10")
        });
        
        await charityPlatform.connect(deployer).donate(3, "", true, { // Anonymous donation
            value: hre.ethers.utils.parseEther("2")
        });
        
        console.log("Sample donations made successfully!");
        
        // Get platform stats
        const stats = await charityPlatform.getPlatformStats();
        console.log("\nPlatform Statistics:");
        console.log(`Total Campaigns: ${stats._totalCampaigns}`);
        console.log(`Total Donated: ${hre.ethers.utils.formatEther(stats._totalDonated)} ETH`);
        console.log(`Total Supporters: ${stats._totalSupporters}`);
        console.log(`Active Campaigns: ${stats._activeCampaigns}`);
        
    } catch (error) {
        console.log("Error creating sample data:", error.message);
    }
    
    // Save deployment info
    const deploymentInfo = {
        contractAddress: charityPlatform.address,
        deployer: (await hre.ethers.getSigners())[0].address,
        network: hre.network.name,
        blockNumber: await hre.ethers.provider.getBlockNumber(),
        deploymentTime: new Date().toISOString()
    };
    
    console.log("\nDeployment Info:");
    console.log(JSON.stringify(deploymentInfo, null, 2));
    
    // Write to file for frontend integration
    const fs = require('fs');
    const path = require('path');
    
    const deploymentPath = path.join(__dirname, '..', 'deployment.json');
    fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
    
    console.log(`\nDeployment info saved to: ${deploymentPath}`);
    console.log("\nNext steps:");
    console.log("1. Update js/smart-contract.js with the contract address:");
    console.log(`   this.contractAddress = '${charityPlatform.address}';`);
    console.log("2. Start the frontend: npm start");
    console.log("3. Connect MetaMask and start using the dApp!");
}

// Handle errors
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
