# QuyTuThien - Charity Platform with Smart Contract

Nền tảng quyên góp từ thiện minh bạch đầu tiên tại Việt Nam sử dụng Smart Contract trên blockchain Ethereum. Đảm bảo tính minh bạch và an toàn tuyệt đối cho mọi giao dịch quyên góp.

## 🚀 Tính năng chính

### Smart Contract Features
- **Tạo chiến dịch quyên góp**: Tạo và quản lý các chiến dịch từ thiện với mục tiêu rõ ràng
- **Quyên góp an toàn**: Sử dụng blockchain đảm bảo tính minh bạch và bảo mật
- **Rút tiền tự động**: Chỉ người được ủy quyền mới có thể rút tiền
- **Phí nền tảng tối thiểu**: 2% phí để duy trì và phát triển nền tảng
- **Theo dõi minh bạch**: Mọi giao dịch đều có thể kiểm tra trên blockchain
- **Quản lý thống kê**: Theo dõi tổng số chiến dịch, lượng đóng góp và số người ủng hộ

### Web Interface Features
- **Giao diện thân thiện**: Dễ sử dụng cho mọi người dùng
- **Kết nối ví MetaMask**: Tích hợp seamless với ví điện tử
- **Hiển thị thời gian thực**: Cập nhật thông tin từ blockchain
- **Responsive design**: Hoạt động tốt trên mọi thiết bị
- **Đa ngôn ngữ**: Hỗ trợ tiếng Việt và tiếng Anh

## 🛠 Công nghệ sử dụng

### Smart Contract
- **Solidity**: Ngôn ngữ lập trình smart contract
- **Hardhat**: Framework phát triển và testing
- **OpenZeppelin**: Thư viện smart contract bảo mật
- **Web3.js**: Thư viện tương tác với blockchain

### Frontend
- **HTML5 & CSS3**: Cấu trúc và thiết kế giao diện
- **JavaScript ES6+**: Logic ứng dụng
- **Bootstrap 5**: Framework CSS responsive
- **Font Awesome**: Icon library

### Blockchain Networks
- **Ethereum Mainnet**: Mạng chính
- **Sepolia Testnet**: Mạng test
- **Polygon**: Layer 2 solution
- **BSC**: Binance Smart Chain

## 📋 Yêu cầu hệ thống

- **Node.js**: Version 16 hoặc cao hơn
- **npm**: Version 8 hoặc cao hơn
- **Git**: Để clone repository
- **MetaMask**: Ví điện tử để tương tác với dApp

## 🔧 Cài đặt và Chạy

### 1. Clone Repository
```bash
git clone https://github.com/your-username/quy-tu-thien.git
cd quy-tu-thien
```

### 2. Cài đặt Dependencies
```bash
npm install
```

### 3. Cấu hình Environment
```bash
cp .env.example .env
# Chỉnh sửa file .env với thông tin của bạn
```

### 4. Compile Smart Contract
```bash
npm run compile
```

### 5. Chạy Tests
```bash
npm run test
```

### 6. Deploy Smart Contract

#### Deploy to Local Network
```bash
# Terminal 1: Chạy local blockchain
npm run node

# Terminal 2: Deploy contract
npm run deploy:local
```

#### Deploy to Testnet (Sepolia)
```bash
npm run deploy:sepolia
```

### 7. Chạy Frontend
```bash
npm start
# Hoặc
npm run dev
```

Truy cập: `http://localhost:3000`

## 📖 Hướng dẫn sử dụng

### Cho Người tạo chiến dịch

1. **Kết nối ví MetaMask**
2. **Tạo chiến dịch mới**:
   - Nhập tiêu đề và mô tả
   - Đặt mục tiêu quyên góp
   - Chọn thời gian kết thúc
   - Cung cấp địa chỉ ví nhận tiền

3. **Quản lý chiến dịch**:
   - Theo dõi tiến độ quyên góp
   - Rút tiền khi cần thiết
   - Cập nhật thông tin chiến dịch

### Cho Người quyên góp

1. **Kết nối ví MetaMask**
2. **Chọn chiến dịch** muốn ủng hộ
3. **Nhập số tiền** quyên góp
4. **Xác nhận giao dịch** trên MetaMask
5. **Nhận xác nhận** từ blockchain

## 🔐 Bảo mật

### Smart Contract Security
- **Audited Code**: Code đã được kiểm tra kỹ lưỡng
- **OpenZeppelin Libraries**: Sử dụng thư viện bảo mật chuẩn
- **Access Control**: Kiểm soát quyền truy cập nghiêm ngặt
- **Reentrancy Protection**: Bảo vệ chống tấn công reentrancy

### Frontend Security
- **Input Validation**: Kiểm tra dữ liệu đầu vào
- **Secure Communication**: HTTPS cho mọi giao tiếp
- **No Private Key Storage**: Không lưu trữ private key

## 📊 Smart Contract Details

### Contract Functions

#### Public Functions
- `createCampaign()`: Tạo chiến dịch mới
- `donate()`: Quyên góp cho chiến dịch
- `getCampaignDetails()`: Lấy thông tin chiến dịch
- `getActiveCampaigns()`: Lấy danh sách chiến dịch đang hoạt động
- `getPlatformStats()`: Lấy thống kê nền tảng

#### Owner Functions
- `updatePlatformFee()`: Cập nhật phí nền tảng
- `emergencyStop()`: Dừng khẩn cấp chiến dịch
- `withdrawPlatformFees()`: Rút phí nền tảng

## 🧪 Testing

Chạy test suite đầy đủ:
```bash
npm run test
```

## 🤝 Đóng góp

1. Fork project
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

- **Email**: support@quytuThien.com
- **Website**: https://quytuThien.com
- **GitHub**: https://github.com/quytuThien
