# Gà Đen

<img src="web/logo.webp" alt="Logo gà đen cầm vợt tennis" width="220">

Giáo án gym 60 phút cho người chơi tennis và các môn khác. Điền hồ sơ để có lịch tập và khẩu phần riêng. App tự chọn mức tạ cho từng set từ nhật ký, dẫn từng set, đếm giờ nghỉ, có thư viện 105 bài tập 3D. Mở được khi mất mạng, tự lên bản mới.

**Mở app:** https://thisuwant.github.io/Ga-Den/

**Cài lên iPhone:** mở link trên bằng Safari, bấm Chia sẻ > **Thêm vào MH chính**. Hồ sơ và nhật ký tạ chỉ lưu trên máy của từng người.

## Bản cài từ Safari

GitHub Pages lấy app từ nhánh `main`, thư mục `/docs` (**Settings** > **Pages**).

Bản này không hết hạn và chạy không cần mạng. Khác bản Xcode ở chỗ không báo được khi khoá màn hình. App giữ màn hình sáng trong lúc nghỉ, iPhone cần iOS 18.4 trở lên.

Có máy Windows: mục **Actions** của repo dựng sẵn file `gym60.ipa` chưa ký, cài bằng Sideloadly với Apple ID. Apple ID miễn phí thì 7 ngày phải cài lại. Cách này chưa được chạy thử.

## Có máy Mac: cài bằng Xcode

Cần máy Mac có Xcode 26 trở lên, Node.js 22 trở lên, iPhone từ iOS 15 và cáp nối.

1. Mở Terminal trong thư mục này, chạy `npm install`, rồi `npm run sync`, rồi `npm run open`.
2. Trong Xcode, chọn **App** > **Signing & Capabilities**, đăng nhập Apple ID và chọn Team.
3. Báo trùng mã thì đổi **Bundle Identifier** `vn.giaoan.gym60` thành mã riêng.
4. Cắm iPhone, chọn iPhone ở thanh trên cùng, bấm Run.
5. Trên iPhone, bật **Chế độ nhà phát triển** và tin cậy nhà phát triển nếu được hỏi.

Apple ID miễn phí: app hết hạn sau 7 ngày, phải bấm Run lại. Tài khoản Apple Developer trả phí: gửi cho bạn bè qua TestFlight hoặc đưa lên App Store.

## Apple Watch, không tốn tiền

Bật **Tôi tập với Apple Watch** ở màn Hồ sơ. App gói buổi hôm đó thành file `.workout`, app Thể dục trên iPhone đưa sang app Bài tập có sẵn trên đồng hồ. Đồng hồ dẫn từng set, đếm giờ nghỉ, rung cổ tay, lưu nhịp tim và calo vào Sức khỏe. Cần iOS 18 và watchOS 11 trở lên.

`web/dongho.js` tạo file này. Chạy `node scripts/kiem-dongho.mjs` để so từng byte với file do WorkoutKit của Apple tạo ra.

### Lấy kcal, nhịp tim, ôxi từ app Sức khỏe

Trang web không đọc được app Sức khỏe, nên phím tắt `GaDenSoDo` trên iPhone đọc giúp số đo của hôm nay rồi chép vào bảng nhớ tạm. Người dùng bấm Dán trong Gà Đen, `web/sodo.js` tìm các đoạn đồng hồ đo dày để tách từng buổi tập, tính nhịp trung bình, cao nhất, kcal và số phút ở từng mức.

`scripts/phim-tat.mjs` dựng phím tắt, đầu file có ghi những điều đã thử trên iPhone giả lập. iPhone chỉ nhận phím tắt đã ký: chạy `node scripts/phim-tat.mjs --ky` để ký lại qua Shortcuty sau mỗi lần sửa. Chữ ký dùng chứng thư của Apple, hạn tới tháng 1/2028. Đừng đổi tên file `web/GaDenSoDo.shortcut`, vì iPhone lấy tên file làm tên phím tắt và app gọi phím tắt theo tên đó.

### App riêng cho đồng hồ

Trang web không chạy trên đồng hồ. Thư mục `apple-watch` là bản dựng thử bằng SwiftUI: danh sách bài, ghi set bằng núm xoay, đếm giờ nghỉ rung cổ tay. Bản này đã chạy trên Apple Watch giả lập, còn dùng số liệu mẫu, chưa nối với app trên iPhone và chưa ghi vào app Sức khỏe. Muốn cài lên đồng hồ của bạn bè thì cần tài khoản Apple Developer trả phí và TestFlight.

## Kiểm trong Safari thật

Mục **Actions**, chọn **Kiểm Safari iPhone**, bấm Run workflow: mở app trong Safari của iPhone giả lập, đi hết một buổi tập và chụp ảnh từng màn.

## Trước khi đưa lên App Store

- Xin nhóm Foundation đồng ý bằng văn bản cho dùng giáo án, video và ảnh cắt từ video.
- Giữ dòng ghi nguồn RepDB ở cuối trang, đó là điều kiện dùng hình vẽ miễn phí.
- Chuẩn bị trang chính sách quyền riêng tư.
- Apple có thể từ chối app chỉ gói lại trang web (mục 4.2). Nên thêm tính năng riêng của iPhone, ví dụ ghi mức tạ, nối Apple Health hoặc widget.
- Đừng để chữ "miễn phí" trong tên app hay ảnh chụp màn hình trên App Store.

## Sửa nội dung

Sửa file trong `web/`, rồi chạy lại `npm run sync`. Lệnh này cập nhật cả `docs/`.

## Nguồn

- Giáo án, video mẫu và ảnh cắt từ video: nhóm [Foundation](https://web.facebook.com/groups/1064467563337475) (Mai Quang Huy, KA và Tom).
- Clip động tác: cắt từ video của Foundation. Ba bài bổ trợ dùng [Workout Free Videos](https://github.com/namnq/workout-free-videos), CC0.
- Hình vẽ: [Exercise data by RepDB (repdb.co)](https://repdb.co).
- Bản đồ cơ và bộ xương 3D: [Z-Anatomy](https://www.z-anatomy.com/), dựa trên BodyParts3D © The Database Center for Life Science, CC BY-SA 4.0. Tệp `nguoi.js`, `xuong.js` và ảnh trong `hinh/` dùng cùng giấy phép.
- Ý tưởng nhìn xuyên thấy xương, bốn vai trò của cơ và phần đọc hướng dẫn học từ tài liệu miễn phí “Anatomy for PT” của Nam Trần (VIFIT Active). Hình, chữ, giọng đọc và số liệu trong app được làm riêng, không lấy từ tài liệu đó.

Nội dung chỉ để tham khảo, không thay lời khuyên y tế.
