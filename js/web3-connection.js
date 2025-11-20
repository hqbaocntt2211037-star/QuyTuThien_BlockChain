// Web3 Connection and Blockchain Integration
class Web3Connection {
    constructor() {
        this.web3 = null;
        this.account = null;
        this.contract = null;
        this.contractAddress = '0x1234567890123456789012345678901234567890'; // Replace with actual contract address
        this.contractABI = [
            // Campaign Contract ABI - Replace with actual ABI
            {
                "inputs": [],
                "name": "getTotalCampaigns",
                "outputs": [{"type": "uint256"}],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [{"type": "uint256", "name": "_campaignId"}],
                "name": "getCampaignDetails",
                "outputs": [
                    {"type": "string", "name": "title"},
                    {"type": "string", "name": "description"},
                    {"type": "uint256", "name": "targetAmount"},
                    {"type": "uint256", "name": "raisedAmount"},
                    {"type": "address", "name": "beneficiary"},
                    {"type": "bool", "name": "isActive"}
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [{"type": "uint256", "name": "_campaignId"}],
                "name": "donate",
                "outputs": [],
                "stateMutability": "payable",
                "type": "function"
            },
            {
                "inputs": [{"type": "uint256", "name": "_campaignId"}],
                "name": "getDonations",
                "outputs": [
                    {"type": "address[]", "name": "donors"},
                    {"type": "uint256[]", "name": "amounts"},
                    {"type": "uint256[]", "name": "timestamps"}
                ],
                "stateMutability": "view",
                "type": "function"
            }
        ];
        this.init();
    }

    async init() {
        await this.loadWeb3();
        await this.loadAccount();
        this.loadContract();
        this.updateUI();
        this.setupEventListeners();
    }

    async loadWeb3() {
        // Modern dApp browsers
        if (window.ethereum) {
            this.web3 = new Web3(window.ethereum);
            return true;
        }
        // Legacy dApp browsers
        else if (window.web3) {
            this.web3 = new Web3(window.web3.currentProvider);
            return true;
        }
        // Non-dapp browsers
        else {
            console.log('Non-Ethereum browser detected. Consider trying MetaMask!');
            return false;
        }
    }

    async connectWallet() {
        try {
            if (!this.web3) {
                alert('Vui lòng cài đặt MetaMask để tiếp tục!');
                window.open('https://metamask.io/', '_blank');
                return false;
            }

            // Request account access
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            await this.loadAccount();
            this.updateUI();
            
            // Show success message
            this.showNotification('Kết nối ví thành công!', 'success');
            return true;
        } catch (error) {
            console.error('Error connecting wallet:', error);
            this.showNotification('Lỗi kết nối ví: ' + error.message, 'error');
            return false;
        }
    }

    async loadAccount() {
        try {
            const accounts = await this.web3.eth.getAccounts();
            this.account = accounts[0];
        } catch (error) {
            console.error('Error loading account:', error);
        }
    }

    loadContract() {
        try {
            this.contract = new this.web3.eth.Contract(this.contractABI, this.contractAddress);
        } catch (error) {
            console.error('Error loading contract:', error);
        }
    }

    async disconnectWallet() {
        this.account = null;
        this.updateUI();
        this.showNotification('Đã ngắt kết nối ví', 'info');
    }

    updateUI() {
        const connectBtn = document.getElementById('connectWalletBtn');
        const walletInfo = document.getElementById('walletInfo');
        const walletAddress = document.getElementById('walletAddress');

        if (this.account) {
            connectBtn.innerHTML = '<i class="fas fa-check-circle me-2"></i>Đã kết nối';
            connectBtn.className = 'btn btn-success me-2';
            connectBtn.disabled = true;
            
            if (walletInfo) walletInfo.style.display = 'block';
            if (walletAddress) walletAddress.textContent = this.formatAddress(this.account);
        } else {
            connectBtn.innerHTML = '<i class="fas fa-wallet me-2"></i>Kết nối ví';
            connectBtn.className = 'btn btn-outline-primary me-2';
            connectBtn.disabled = false;
            
            if (walletInfo) walletInfo.style.display = 'none';
        }
    }

    formatAddress(address) {
        if (!address) return '';
        return address.substring(0, 6) + '...' + address.substring(address.length - 4);
    }

    setupEventListeners() {
        const connectBtn = document.getElementById('connectWalletBtn');
        if (connectBtn) {
            connectBtn.addEventListener('click', () => this.connectWallet());
        }

        // Listen for account changes
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                this.account = accounts[0] || null;
                this.updateUI();
            });

            window.ethereum.on('chainChanged', () => {
                window.location.reload();
            });
        }
    }

    async getCampaignDetails(campaignId) {
        try {
            if (!this.contract) {
                throw new Error('Contract not loaded');
            }

            const details = await this.contract.methods.getCampaignDetails(campaignId).call();
            return {
                title: details[0],
                description: details[1],
                targetAmount: details[2],
                raisedAmount: details[3],
                beneficiary: details[4],
                isActive: details[5]
            };
        } catch (error) {
            console.error('Error getting campaign details:', error);
            return null;
        }
    }

    async getDonations(campaignId) {
        try {
            if (!this.contract) {
                throw new Error('Contract not loaded');
            }

            const donations = await this.contract.methods.getDonations(campaignId).call();
            return {
                donors: donations[0],
                amounts: donations[1],
                timestamps: donations[2]
            };
        } catch (error) {
            console.error('Error getting donations:', error);
            return null;
        }
    }

    async donate(campaignId, amount, isAnonymous = false) {
        try {
            if (!this.account) {
                await this.connectWallet();
                if (!this.account) {
                    throw new Error('Wallet not connected');
                }
            }

            const amountWei = this.web3.utils.toWei(amount.toString(), 'ether');
            
            // Estimate gas
            const gasEstimate = await this.contract.methods.donate(campaignId)
                .estimateGas({ from: this.account, value: amountWei });
            
            // Send transaction
            const result = await this.contract.methods.donate(campaignId)
                .send({ 
                    from: this.account, 
                    value: amountWei,
                    gas: Math.floor(gasEstimate * 1.2) // Add 20% buffer
                });

            return result;
        } catch (error) {
            console.error('Error making donation:', error);
            throw error;
        }
    }

    async getTransactionDetails(txHash) {
        try {
            const tx = await this.web3.eth.getTransaction(txHash);
            const receipt = await this.web3.eth.getTransactionReceipt(txHash);
            return { tx, receipt };
        } catch (error) {
            console.error('Error getting transaction details:', error);
            return null;
        }
    }

    async getCurrentGasPrice() {
        try {
            const gasPrice = await this.web3.eth.getGasPrice();
            return this.web3.utils.fromWei(gasPrice, 'gwei');
        } catch (error) {
            console.error('Error getting gas price:', error);
            return '21';
        }
    }

    async getCurrentBlockNumber() {
        try {
            return await this.web3.eth.getBlockNumber();
        } catch (error) {
            console.error('Error getting block number:', error);
            return 0;
        }
    }

    formatCurrency(amount, currency = 'VND') {
        const number = parseFloat(amount);
        if (isNaN(number)) return '0 ' + currency;
        
        if (currency === 'VND') {
            return new Intl.NumberFormat('vi-VN').format(number) + ' VND';
        } else if (currency === 'ETH') {
            return parseFloat(amount).toFixed(4) + ' ETH';
        }
        
        return number.toLocaleString() + ' ' + currency;
    }

    formatDate(timestamp) {
        const date = new Date(timestamp * 1000);
        return new Intl.DateTimeFormat('vi-VN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);
    }

    // Utility method to convert Wei to VND (assuming 1 ETH = 70,000,000 VND)
    weiToVND(weiAmount) {
        const ethAmount = this.web3.utils.fromWei(weiAmount, 'ether');
        const vndAmount = parseFloat(ethAmount) * 70000000; // 1 ETH = 70M VND (example rate)
        return Math.round(vndAmount);
    }

    // Utility method to convert VND to Wei
    vndToWei(vndAmount) {
        const ethAmount = vndAmount / 70000000; // Convert VND to ETH
        return this.web3.utils.toWei(ethAmount.toString(), 'ether');
    }
}

// Global Web3 connection instance
let web3Connection = null;

// Initialize Web3 connection when page loads
document.addEventListener('DOMContentLoaded', () => {
    web3Connection = new Web3Connection();
});

// Global functions for easy access
window.connectWallet = () => web3Connection.connectWallet();
window.disconnectWallet = () => web3Connection.disconnectWallet();
window.getWeb3Connection = () => web3Connection;
