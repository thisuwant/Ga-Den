# Người mẫu 3D

Kết quả nằm trong `web/`: `nguoi.js` (da, tóc, giày), `co3d.js` (66 nhóm cơ mỗi bên và xương), `mau3d.js` (bộ vẽ), `dt3d.js` (tư thế 139 động tác), `hinh/` (ảnh đại diện).

- `engine/`: bộ vẽ. `than.js` dựng người, `giai.js` giải tư thế, `do.js` dụng cụ, `canh.js` cảnh, ánh sáng, máy quay và giao diện `GA3D`.
- `dong-tac/`: tư thế từng bài. Nhóm đẩy `dt1`, kéo `dt2`, chân, bụng, khởi động, giãn cơ `dt3`, làm nóng và giãn cơ tennis `dt5`.
- `kiem/`: `kd1.js` đo lún sàn, lún đệm, thanh đòn xuyên người, góc khớp vượt giới hạn. `muot.js` đo chỗ giật và vòng lặp hở. `sheet.js` chụp loạt hình. `anh.js` tạo ảnh đại diện.
- `luoi/`: các bước tạo lưới bằng Python (Blender dạng thư viện, bpy 4.5). Thứ tự: xuat, k1, mh, k2, k3, cc, k4, rig, k5, dsco, m0, m2, m3, x2, a1, a2, x1, x3. Chạy trong một thư mục làm việc riêng.
- `tennis-sau-nay/`: vợt, bóng, áo và các cú đánh tennis. Chưa đưa vào app.

Sửa `engine/` hoặc `dong-tac/` xong thì chạy `npm run build:3d` rồi `npm run sync`.

## Nguồn và giấy phép

- Cơ và xương: [Z-Anatomy](https://www.z-anatomy.com/), dựa trên BodyParts3D © The Database Center for Life Science. Giấy phép CC BY-SA 4.0. Đã giản lược lưới, gắn khung xương, nướng vân và khoảng tối. Hai tệp `nguoi.js`, `co3d.js` và ảnh trong `hinh/` vì vậy cũng theo CC BY-SA 4.0.
- Da: [MakeHuman](https://github.com/makehumancommunity/makehuman) (CC0), ôm theo hình khối cơ ở trên.
- Tóc, mắt, lông mày, giày: [CharacterCreator](https://github.com/kblood/CharacterCreator) (CC0).
- Bộ vẽ dùng [three.js](https://threejs.org) (MIT).
