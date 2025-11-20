# QuyTuThien - Nền tảng Quyên Góp Blockchain

Nền tảng quyên góp từ thiện minh bạch đầu tiên tại Việt Nam sử dụng công nghệ blockchain.

## Tính năng chính

### 🏠 Trang chủ
- Hiển thị thống kê tổng quan
- Danh sách chiến dịch nổi bật
- Thông tin blockchain real-time

### 📋 Danh sách chiến dịch
- Tìm kiếm và lọc chiến dịch
- Sắp xếp theo nhiều tiêu chí
- Hiển thị tiến độ quyên góp
- Chức năng thích bài đăng

### 📄 Chi tiết chiến dịch
- **Thông tin chi tiết**: Mô tả, hình ảnh, mục tiêu
- **Quyên góp**: Kết nối ví, chọn số tiền, xác nhận giao dịch
- **Danh sách người ủng hộ**: Lịch sử quyên góp với TxHash
- **Sao kê minh bạch**: 
  - Sao kê thu (tiền quyên góp)
  - Sao kê chi (tiền giải ngân)
  - Thông tin blockchain: TxHash, Block number, địa chỉ
- **Bình luận**: Động viên, đặt câu hỏi, báo cáo
- **Cập nhật tiến độ**: Timeline thực hiện dự án

## Công nghệ sử dụng

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5.3
- **Blockchain**: Web3.js, MetaMask
- **Icons**: Font Awesome 6.0
- **Responsive**: Mobile-first design

## Tính năng Blockchain

### Kết nối ví
- Hỗ trợ MetaMask
- Hiển thị địa chỉ ví
- Quản lý trạng thái kết nối

### Smart Contract
- Quyên góp minh bạch
- Theo dõi giao dịch
- Sao kê tự động

### Bảo mật
- Xác thực blockchain
- Chống spam bằng địa chỉ ví
- Minh bạch hoàn toàn

## Cài đặt và chạy

1. Clone repository
2. Mở file `index.html` trong trình duyệt
3. Cài đặt MetaMask extension
4. Kết nối ví để sử dụng đầy đủ tính năng

## Cấu trúc thư mục

```
QuyTuThien/
├── index.html              # Trang chủ
├── campaigns.html          # Danh sách chiến dịch
├── campaign-detail.html    # Chi tiết chiến dịch
├── css/
│   └── style.css          # CSS tùy chỉnh
├── js/
│   ├── web3-connection.js # Kết nối blockchain
│   ├── main.js           # JavaScript trang chủ
│   ├── campaigns.js      # JavaScript danh sách
│   └── campaign-detail.js # JavaScript chi tiết
├── assets/               # Hình ảnh, logo
└── README.md            # Tài liệu này
```

## Thiết kế UI/UX

- **Phong cách**: Hiện đại, giống Agoda
- **Màu sắc**: Xanh dương chủ đạo (#003580)
- **Typography**: Inter, clean và dễ đọc
- **Responsive**: Tối ưu cho mobile
- **Animation**: Smooth transitions, hover effects

## Các trang chính

### 1. Trang chủ (`index.html`)
- Hero section với thống kê
- Chiến dịch nổi bật
- Call-to-action rõ ràng

### 2. Danh sách chiến dịch (`campaigns.html`)
- Bộ lọc tìm kiếm mạnh mẽ
- Grid layout responsive
- Pagination

### 3. Chi tiết chiến dịch (`campaign-detail.html`)
- Tab navigation
- Donation panel sticky
- Blockchain integration

## Tính năng cho Người Ủng Hộ

### ⭐ Xem bài đăng
- Danh sách tất cả chiến dịch
- Ảnh đại diện, tiêu đề, mô tả
- % tiến độ quyên góp
- Khu vực, nút "Xem Chi tiết"

### ⭐ Xem chi tiết bài đăng
- **Tổng số tiền đã ủng hộ**: Lấy từ Smart Contract
- **Số người đã ủng hộ**: Đếm giao dịch trên blockchain
- **Danh sách người ủng hộ**: Người gửi, số tiền, thời gian, TxHash
- **Sao kê Admin**: Thu/Chi với TxHash, thời gian, địa chỉ, Block number

### ⭐ Bình luận bài đăng
- Viết bình luận, đặt câu hỏi
- Động viên người nhận
- Báo cáo chiến dịch nếu nghi ngờ
- Số lượt yêu thích (Like)

## Bảo mật và Minh bạch

- Tất cả giao dịch được ghi trên blockchain
- Smart contract công khai, có thể audit
- Sao kê real-time từ blockchain
- Không thể chỉnh sửa dữ liệu đã ghi

## License

MIT License - Sử dụng tự do cho mục đích học tập và phát triển.
