// Main JavaScript for QuyTuThien Home Page
class QuyTuThienApp {
    constructor() {
        this.campaigns = [];
        this.stats = {
            totalCampaigns: 0,
            totalDonated: 0,
            totalSupporters: 0,
            blockHeight: 0,
            totalTransactions: 0,
            gasPrice: 21
        };
        this.init();
    }

    async init() {
        await this.loadStats();
        await this.loadFeaturedCampaigns();
        this.updateStatsDisplay();
        this.setupEventListeners();
        this.startRealTimeUpdates();
    }

    async loadStats() {
        try {
            // Simulate blockchain stats loading
            // In production, these would come from your smart contract or backend API
            const mockStats = {
                totalCampaigns: 1234,
                totalDonated: 5600000000, // 5.6B VND
                totalSupporters: 98000,
                blockHeight: 18456789,
                totalTransactions: 1234567,
                gasPrice: 21
            };

            // Add some randomness for demo
            this.stats = {
                ...mockStats,
                totalDonated: mockStats.totalDonated + Math.floor(Math.random() * 1000000),
                totalSupporters: mockStats.totalSupporters + Math.floor(Math.random() * 100),
                blockHeight: mockStats.blockHeight + Math.floor(Math.random() * 10),
                gasPrice: 15 + Math.floor(Math.random() * 15)
            };
        } catch (error) {
            console.error('Error loading stats:', error);
        }
    }

    async loadFeaturedCampaigns() {
        try {
            // Mock featured campaigns data
            // In production, this would come from your smart contract or backend API
            this.campaigns = [
                {
                    id: 1,
                    title: "Hỗ trợ xây dựng trường học cho trẻ em vùng cao",
                    description: "Chiến dịch quyên góp xây dựng trường học cho 200 trẻ em tại vùng núi cao Sapa, Lào Cai.",
                    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=250&fit=crop&auto=format&q=80",
                    targetAmount: 3000000000,
                    raisedAmount: 2450000000,
                    supporters: 1456,
                    daysLeft: 45,
                    location: "Sapa, Lào Cai",
                    category: "education",
                    isUrgent: true,
                    isVerified: true,
                    likes: 1234
                },
                {
                    id: 2,
                    title: "Cứu trợ khẩn cấp cho nạn nhân lũ lụt miền Trung",
                    description: "Hỗ trợ khẩn cấp thực phẩm, nước sạch và thuốc men cho 500 gia đình bị ảnh hưởng bởi lũ lụt.",
                    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=250&fit=crop&auto=format&q=80",
                    targetAmount: 5000000000,
                    raisedAmount: 4200000000,
                    supporters: 2890,
                    daysLeft: 12,
                    location: "Quảng Bình",
                    category: "disaster",
                    isUrgent: true,
                    isVerified: true,
                    likes: 2456
                },
                {
                    id: 3,
                    title: "Điều trị ung thư cho em bé 5 tuổi",
                    description: "Hỗ trợ chi phí điều trị ung thư máu cho em Minh An, 5 tuổi, con của gia đình có hoàn cảnh khó khăn.",
                    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop&auto=format&q=80",
                    targetAmount: 800000000,
                    raisedAmount: 650000000,
                    supporters: 3250,
                    daysLeft: 67,
                    location: "TP. Hồ Chí Minh",
                    category: "medical",
                    isUrgent: false,
                    isVerified: true,
                    likes: 3250
                },
                {
                    id: 4,
                    title: "Xây cầu dân sinh cho bà con vùng sâu",
                    description: "Xây dựng cầu bê tông qua suối để người dân có thể qua lại an toàn trong mùa mưa lũ.",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop&auto=format&q=80",
                    targetAmount: 2000000000,
                    raisedAmount: 800000000,
                    supporters: 890,
                    daysLeft: 89,
                    location: "Cao Bằng",
                    category: "infrastructure",
                    isUrgent: false,
                    isVerified: true,
                    likes: 890
                },
                {
                    id: 5,
                    title: "Hỗ trợ người cao tuổi neo đơn",
                    description: "Chương trình chăm sóc và hỗ trợ 100 người cao tuổi không có người thân chăm sóc.",
                    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&h=250&fit=crop&auto=format&q=80",
                    targetAmount: 1500000000,
                    raisedAmount: 1200000000,
                    supporters: 1680,
                    daysLeft: 23,
                    location: "Cần Thơ",
                    category: "elderly",
                    isUrgent: false,
                    isVerified: true,
                    likes: 1680
                },
                {
                    id: 6,
                    title: "Học bổng cho học sinh nghèo hiếu học",
                    description: "Trao học bổng cho 50 học sinh có hoàn cảnh khó khăn nhưng có thành tích học tập xuất sắc.",
                    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=250&fit=crop&auto=format&q=80",
                    targetAmount: 1000000000,
                    raisedAmount: 750000000,
                    supporters: 1120,
                    daysLeft: 156,
                    location: "An Giang",
                    category: "education",
                    isUrgent: false,
                    isVerified: true,
                    likes: 1120
                }
            ];

            // Render featured campaigns
            this.renderFeaturedCampaigns();
        } catch (error) {
            console.error('Error loading campaigns:', error);
        }
    }

    renderFeaturedCampaigns() {
        const container = document.getElementById('featuredCampaigns');
        if (!container) return;

        // Take first 3 campaigns for featured section
        const featuredCampaigns = this.campaigns.slice(0, 3);
        
        container.innerHTML = featuredCampaigns.map(campaign => `
            <div class="col-lg-4 col-md-6 mb-4 fade-in-up">
                <div class="campaign-card bg-white rounded-3 shadow-sm h-100 position-relative hover-lift">
                    ${campaign.isUrgent ? '<div class="position-absolute top-0 start-0 m-3"><span class="badge bg-danger">Cấp bách</span></div>' : ''}
                    
                    <button class="btn btn-light btn-sm position-absolute top-0 end-0 m-3 like-btn" onclick="toggleLike(${campaign.id})">
                        <i class="far fa-heart"></i>
                        <span class="like-count">${this.formatNumber(campaign.likes)}</span>
                    </button>
                    
                    <div class="campaign-image">
                        <img src="${campaign.image}" alt="${campaign.title}" class="w-100 rounded-top-3" style="height: 200px; object-fit: cover;">
                    </div>
                    
                    <div class="p-4">
                        <h6 class="fw-bold mb-2 text-truncate-2">${campaign.title}</h6>
                        <p class="text-muted small mb-3 text-truncate-3">${campaign.description}</p>
                        
                        <div class="mb-3">
                            <div class="d-flex justify-content-between mb-1">
                                <small class="text-muted">Tiến độ</small>
                                <small class="fw-bold">${Math.round((campaign.raisedAmount / campaign.targetAmount) * 100)}%</small>
                            </div>
                            <div class="progress" style="height: 6px;">
                                <div class="progress-bar" role="progressbar" style="width: ${(campaign.raisedAmount / campaign.targetAmount) * 100}%"></div>
                            </div>
                        </div>
                        
                        <div class="row text-center mb-3">
                            <div class="col-4">
                                <h6 class="fw-bold text-primary mb-0">${this.formatCurrency(campaign.raisedAmount)}</h6>
                                <small class="text-muted">Đã quyên góp</small>
                            </div>
                            <div class="col-4">
                                <h6 class="fw-bold text-success mb-0">${this.formatNumber(campaign.supporters)}</h6>
                                <small class="text-muted">Người ủng hộ</small>
                            </div>
                            <div class="col-4">
                                <h6 class="fw-bold text-info mb-0">${campaign.daysLeft}</h6>
                                <small class="text-muted">Ngày còn lại</small>
                            </div>
                        </div>
                        
                        <div class="d-flex align-items-center mb-3">
                            <i class="fas fa-map-marker-alt text-muted me-2"></i>
                            <small class="text-muted">${campaign.location}</small>
                        </div>
                        
                        <div class="d-flex align-items-center mb-3">
                            <i class="fas fa-check-circle text-success me-2"></i>
                            <small class="text-success">Đã xác minh trên blockchain</small>
                        </div>
                        
                        <div class="d-grid">
                            <a href="campaign-detail.html?id=${campaign.id}" class="btn btn-primary">
                                <i class="fas fa-eye me-2"></i>Xem chi tiết
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateStatsDisplay() {
        // Update hero stats
        this.updateElement('totalCampaigns', this.formatNumber(this.stats.totalCampaigns));
        this.updateElement('totalDonated', this.formatCurrency(this.stats.totalDonated));
        this.updateElement('totalSupporters', this.formatNumber(this.stats.totalSupporters) + 'K');
        
        // Update footer stats
        this.updateElement('blockHeight', this.formatNumber(this.stats.blockHeight));
        this.updateElement('totalTx', this.formatNumber(this.stats.totalTransactions));
        this.updateElement('gasPrice', this.stats.gasPrice + ' Gwei');
    }

    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            // Add animation
            element.style.opacity = '0';
            setTimeout(() => {
                element.textContent = value;
                element.style.opacity = '1';
            }, 150);
        }
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K';
        }
        return num.toLocaleString();
    }

    formatCurrency(amount) {
        if (amount >= 1000000000) {
            return (amount / 1000000000).toFixed(1) + 'B VND';
        }
        if (amount >= 1000000) {
            return (amount / 1000000).toFixed(0) + 'M VND';
        }
        if (amount >= 1000) {
            return (amount / 1000).toFixed(0) + 'K VND';
        }
        return new Intl.NumberFormat('vi-VN').format(amount) + ' VND';
    }

    setupEventListeners() {
        // Scroll animations
        this.setupScrollAnimations();
        
        // Search functionality
        const searchForm = document.querySelector('.hero-section form');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const searchTerm = e.target.querySelector('input').value;
                window.location.href = `campaigns.html?search=${encodeURIComponent(searchTerm)}`;
            });
        }
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observe all campaign cards
        document.querySelectorAll('.campaign-card').forEach(card => {
            observer.observe(card);
        });
    }

    startRealTimeUpdates() {
        // Update stats every 30 seconds
        setInterval(async () => {
            await this.loadStats();
            this.updateStatsDisplay();
        }, 30000);

        // Update blockchain info every 15 seconds
        setInterval(async () => {
            if (web3Connection && web3Connection.web3) {
                try {
                    const blockHeight = await web3Connection.getCurrentBlockNumber();
                    const gasPrice = await web3Connection.getCurrentGasPrice();
                    
                    this.stats.blockHeight = blockHeight;
                    this.stats.gasPrice = Math.round(gasPrice);
                    
                    this.updateElement('blockHeight', this.formatNumber(blockHeight));
                    this.updateElement('gasPrice', Math.round(gasPrice) + ' Gwei');
                } catch (error) {
                    console.error('Error updating blockchain info:', error);
                }
            }
        }, 15000);
    }
}

// Global functions
window.toggleLike = async (campaignId) => {
    const likeBtn = document.querySelector(`[onclick="toggleLike(${campaignId})"]`);
    const heartIcon = likeBtn.querySelector('i');
    const likeCount = likeBtn.querySelector('.like-count');
    
    if (!web3Connection || !web3Connection.account) {
        await web3Connection.connectWallet();
        if (!web3Connection.account) {
            web3Connection.showNotification('Vui lòng kết nối ví để thích bài đăng', 'warning');
            return;
        }
    }
    
    // Toggle like state
    const isLiked = heartIcon.classList.contains('fas');
    if (isLiked) {
        heartIcon.classList.remove('fas');
        heartIcon.classList.add('far');
        likeBtn.classList.remove('liked');
        const currentCount = parseInt(likeCount.textContent.replace('K', '').replace('M', '')) || 0;
        likeCount.textContent = app.formatNumber(currentCount - 1);
    } else {
        heartIcon.classList.remove('far');
        heartIcon.classList.add('fas');
        likeBtn.classList.add('liked');
        const currentCount = parseInt(likeCount.textContent.replace('K', '').replace('M', '')) || 0;
        likeCount.textContent = app.formatNumber(currentCount + 1);
    }
    
    // Add animation
    likeBtn.classList.add('success-animation');
    setTimeout(() => {
        likeBtn.classList.remove('success-animation');
    }, 600);
    
    // Here you would typically save the like to blockchain or backend
    web3Connection.showNotification(
        isLiked ? 'Đã bỏ thích bài đăng' : 'Đã thích bài đăng', 
        'success'
    );
};

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new QuyTuThienApp();
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .fade-in-up {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
        transform: translateY(30px);
    }
    
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .success-animation {
        animation: successPulse 0.6s ease-in-out;
    }
    
    @keyframes successPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);
