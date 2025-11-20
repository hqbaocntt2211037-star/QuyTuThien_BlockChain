const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
    console.log("🚀 Deploying CharityPlatform smart contract...");
    
    // Get network info
    const network = hre.network.name;
    const chainId = hre.network.config.chainId;
    console.log(`📡 Network: ${network} (Chain ID: ${chainId})`);

    // Get deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log(`💼 Deploying with account: ${deployer.address}`);
    
    const balance = await deployer.getBalance();
    console.log(`💰 Account balance: ${hre.ethers.utils.formatEther(balance)} ETH`);

    // Deploy the contract
    const CharityPlatform = await hre.ethers.getContractFactory("CharityPlatform");
    
    console.log("📝 Deploying contract...");
    const charityPlatform = await CharityPlatform.deploy();
    
    await charityPlatform.deployed();
    
    console.log(`✅ CharityPlatform deployed to: ${charityPlatform.address}`);
    console.log(`🔗 Transaction hash: ${charityPlatform.deployTransaction.hash}`);

    // Update contract address in frontend files
    await updateContractAddress(charityPlatform.address, network);
    
    // Create sample campaigns for testing
    if (network === "localhost" || network === "hardhat") {
        console.log("🌱 Creating sample campaigns...");
        await createSampleCampaigns(charityPlatform);
    }

    // Save deployment info
    await saveDeploymentInfo(charityPlatform.address, network, chainId);
    
    console.log("🎉 Deployment completed successfully!");
}

async function updateContractAddress(contractAddress, network) {
    console.log("📄 Updating contract address in frontend files...");
    
    // Update web3-connection.js
    const web3ConnectionPath = path.join(__dirname, "../js/web3-connection.js");
    if (fs.existsSync(web3ConnectionPath)) {
        let content = fs.readFileSync(web3ConnectionPath, "utf8");
        
        // Replace contract address
        content = content.replace(
            /contractAddress\s*=\s*['"][^'"]*['"]/g,
            `contractAddress = '${contractAddress}'`
        );
        
        fs.writeFileSync(web3ConnectionPath, content);
        console.log("✅ Updated web3-connection.js");
    }
}

async function createSampleCampaigns(contract) {
    const sampleCampaigns = [
        {
            title: "Hỗ trợ trẻ em vùng cao",
            description: "Quyên góp sách vở và đồ dùng học tập cho trẻ em vùng cao Sapa",
            targetAmount: hre.ethers.utils.parseEther("10"), // 10 ETH
            duration: 30 * 24 * 60 * 60, // 30 days
            category: "Giáo dục"
        },
        {
            title: "Xây dựng nhà tình thương",
            description: "Xây dựng nhà cho các gia đình khó khăn tại vùng lũ miền Trung",
            targetAmount: hre.ethers.utils.parseEther("50"), // 50 ETH
            duration: 60 * 24 * 60 * 60, // 60 days
            category: "Nhà ở"
        },
        {
            title: "Phẫu thuật tim cho trẻ em",
            description: "Quyên góp chi phí phẫu thuật tim bẩm sinh cho các bé",
            targetAmount: hre.ethers.utils.parseEther("20"), // 20 ETH
            duration: 45 * 24 * 60 * 60, // 45 days
            category: "Y tế"
        }
    ];

    try {
        for (let i = 0; i < sampleCampaigns.length; i++) {
            const campaign = sampleCampaigns[i];
            const tx = await contract.createCampaign(
                campaign.title,
                campaign.description,
                campaign.targetAmount,
                campaign.duration,
                campaign.category
            );
            await tx.wait();
            console.log(`✅ Created campaign: ${campaign.title}`);
        }
    } catch (error) {
        console.error("❌ Error creating sample campaigns:", error);
    }
}

async function saveDeploymentInfo(contractAddress, network, chainId) {
    const deploymentInfo = {
        contractAddress,
        network,
        chainId,
        deployedAt: new Date().toISOString(),
        deploymentBlock: await hre.ethers.provider.getBlockNumber(),
    };

    const deploymentPath = path.join(__dirname, "../deployment.json");
    fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
    console.log("💾 Saved deployment info to deployment.json");
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("❌ Deployment failed:", error);
        process.exit(1);
    });
