# 🏥 QuyTuThien - Nền tảng quyên góp từ thiện blockchain

![QuyTuThien Platform](https://img.shields.io/badge/Platform-Blockchain-blue) ![Smart Contract](https://img.shields.io/badge/Smart%20Contract-Solidity-green) ![Frontend](https://img.shields.io/badge/Frontend-Web3.js-orange)

Nền tảng quyên góp từ thiện minh bạch sử dụng công nghệ blockchain để đảm bảo tính trong suốt và tin cậy trong việc quyên góp.

## ✨ Tính năng chính

- 🔗 **Blockchain minh bạch**: Mọi giao dịch được ghi nhận trên blockchain
- 🚀 **Smart Contract tự động**: Tự động xử lý quyên góp và phân phối
- 💳 **Tích hợp MetaMask**: Kết nối dễ dàng với ví crypto
- 📊 **Thống kê thời gian thực**: Theo dõi tiến độ chiến dịch
- 🛡️ **Bảo mật cao**: Sử dụng OpenZeppelin standards
- 📱 **Responsive**: Tối ưu cho mọi thiết bị

## 🏗️ Kiến trúc hệ thống

```
QuyTuThien Platform
├── Smart Contract (Solidity)
│   ├── CharityPlatform.sol - Main contract
│   └── OpenZeppelin libraries
├── Frontend (HTML/CSS/JS)
│   ├── Web3.js integration
│   ├── MetaMask connection
│   └── Bootstrap UI
└── Deployment (Hardhat)
    ├── Local development
    ├── Testnet deployment
    └── Mainnet ready
```

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js >= 16.0.0
- npm >= 8.0.0
- Git
- MetaMask browser extension

### 1. Clone repository
\`\`\`bash
git clone <repository-url>
cd quy-tu-thien
\`\`\`

### 2. Cài đặt dependencies
\`\`\`bash
# Cài đặt Hardhat dependencies
npm install

# Hoặc sử dụng file package-hardhat.json
cp package-hardhat.json package.json
npm install
\`\`\`

### 3. Cấu hình environment
\`\`\`bash
# Sao chép file environment mẫu
cp .env.example .env

# Chỉnh sửa file .env với thông tin của bạn
nano .env
\`\`\`

### 4. Compile smart contract
\`\`\`bash
npx hardhat compile
\`\`\`

### 5. Chạy local blockchain
\`\`\`bash
# Terminal 1: Chạy Hardhat node
npx hardhat node
\`\`\`

### 6. Deploy smart contract
\`\`\`bash
# Terminal 2: Deploy contract
npx hardhat run scripts/deploy-new.js --network localhost

# Hoặc sử dụng script deploy cũ
npx hardhat run scripts/deploy.js --network localhost
\`\`\`

### 7. Chạy frontend
\`\`\`bash
# Cài đặt serve nếu chưa có
npm install -g serve

# Chạy frontend
npm run start
# hoặc
serve -s . -p 3000
\`\`\`

### 8. Cấu hình MetaMask

1. Mở MetaMask extension
2. Thêm network mới:
   - Network Name: Hardhat Local
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 1337
   - Currency Symbol: ETH

3. Import test account từ Hardhat (sử dụng private key từ terminal)

## 🔧 Scripts có sẵn

\`\`\`bash
# Compile smart contracts
npm run compile

# Chạy tests
npm run test

# Chạy local blockchain
npm run node

# Deploy lên localhost
npm run deploy:local

# Deploy lên Sepolia testnet
npm run deploy:sepolia

# Chạy frontend
npm run start:frontend

# Development mode (node + frontend)
npm run dev
\`\`\`

## 📁 Cấu trúc project

\`\`\`
quy-tu-thien/
├── contracts/
│   └── CharityPlatform.sol      # Smart contract chính
├── scripts/
│   ├── deploy.js               # Script deploy cũ
│   └── deploy-new.js           # Script deploy mới
├── js/
│   ├── web3-connection.js      # Web3 integration
│   ├── main.js                 # Frontend logic
│   ├── campaigns.js            # Campaign management
│   └── campaign-detail.js      # Campaign details
├── css/
│   └── style.css               # Styles
├── assets/
│   └── images/                 # Images
├── hardhat.config.js           # Hardhat configuration
├── package.json                # Dependencies
└── README.md                   # Tài liệu này
\`\`\`

## 🔍 Sử dụng

### Kết nối ví
1. Nhấn "Kết nối ví" trên header
2. Chọn MetaMask và xác nhận kết nối
3. Đảm bảo bạn đang sử dụng đúng network

### Tạo chiến dịch
1. Nhấn "Tạo chiến dịch"
2. Điền thông tin chiến dịch
3. Xác nhận transaction trên MetaMask

### Quyên góp
1. Chọn chiến dịch muốn ủng hộ
2. Nhập số tiền quyên góp
3. Xác nhận transaction

### Rút tiền (chủ chiến dịch)
1. Vào chi tiết chiến dịch của mình
2. Nhấn "Rút tiền" khi đạt mục tiêu
3. Xác nhận transaction

## 🌐 Deploy lên testnet/mainnet

### Sepolia Testnet
1. Lấy ETH test từ faucet: https://sepoliafaucet.com/
2. Cập nhật `.env` với SEPOLIA_URL và PRIVATE_KEY
3. Deploy: \`npm run deploy:sepolia\`

### Polygon Mumbai
1. Lấy MATIC test từ faucet
2. Cập nhật `.env` với POLYGON_URL
3. Deploy: \`npm run deploy:polygon\`

## 🛡️ Bảo mật

- Smart contract sử dụng OpenZeppelin standards
- Kiểm tra overflow/underflow tự động
- Reentrancy protection
- Access control cho admin functions
- Input validation toàn diện

## 📊 Thống kê Platform

- **Platform fee**: 2% từ mỗi quyên góp
- **Minimum donation**: 0.001 ETH
- **Campaign duration**: Tối đa 365 ngày
- **Withdrawal**: Chỉ khi đạt mục tiêu hoặc hết hạn

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit changes: \`git commit -m 'Add amazing feature'\`
4. Push branch: \`git push origin feature/amazing-feature\`
5. Tạo Pull Request

## 📝 License

Distributed under the MIT License. See \`LICENSE\` for more information.

## 📞 Liên hệ

- **Email**: support@quytuThien.vn
- **Telegram**: @quytuThienSupport
- **Website**: https://quytuThien.vn

---

**Lưu ý**: Đây là project demo cho mục đích học tập. Hãy kiểm tra kỹ và audit smart contract trước khi deploy lên mainnet với tiền thật.
