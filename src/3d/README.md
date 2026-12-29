# Người mẫu 3D

Kết quả nằm trong `web/`: `nguoi.js` (da, giày, lông mày), `co3d.js` (66 nhóm cơ mỗi bên và xương), `mau3d.js` (bộ vẽ), `dt3d.js` (tư thế 139 động tác), `hinh/` (ảnh đại diện).

- `engine/`: bộ vẽ. `than.js` dựng người và tô cơ, `da.js` nướng da từng khung (xoay theo xương, làm mượt khớp, ép phẳng chỗ tì đệm), `giai.js` giải tư thế, `do.js` dụng cụ, `canh.js` cảnh, ánh sáng, máy quay và giao diện `GA3D`.
- `dong-tac/`: tư thế từng bài. Nhóm đẩy `dt1`, kéo `dt2`, chân, bụng, khởi động, giãn cơ `dt3`, làm nóng và giãn cơ tennis `dt5`.
- `kiem/`: `va1.js` đo va chạm người với mọi dụng cụ, người với chính mình, chỗ hở giữa mông, lưng và đệm, tay với tay nắm, giày với sàn (thêm `{"loi":1}` để kiểm cả bản làm sai). `khop.js` đo góc khớp vượt tầm người thật. `muot.js`, `muot2.js` đo chỗ giật và vòng lặp hở. `to.js`, `het.js`, `sai.js`, `nam_goc.js`, `sheet.js` chụp hình để soát bằng mắt. `anh.js` tạo ảnh đại diện. Chạy trong thư mục có sẵn `nguoi.js`, `co3d.js`, `dt*.js` và bản đóng gói `idx.b.js`.
- `luoi/`: các bước tạo lưới bằng Python (Blender dạng thư viện, bpy 4.5). Thứ tự: xuat, k1, mh, k2, k3, cc, k4, rig, k5, dsco, m0, m2, m3, x2, a1, a2, x1, x3. Chạy trong một thư mục làm việc riêng. `x1.py` nới cơ cho dáng người tập, tạo mảng cơ dán trên da và sửa tên phần trên, phần dưới cơ thang bị đặt ngược trong tệp gốc. `nam.py` giải góc ngón tay ôm thanh tạ.
- `tennis-sau-nay/`: vợt, bóng, áo và các cú đánh tennis. Chưa đưa vào app.

Sửa `engine/` hoặc `dong-tac/` xong thì chạy `npm run build:3d` rồi `npm run sync`.

## Nguồn và giấy phép

- Cơ và xương: [Z-Anatomy](https://www.z-anatomy.com/), dựa trên BodyParts3D © The Database Center for Life Science. Giấy phép CC BY-SA 4.0. Đã giản lược lưới, gắn khung xương, nướng vân và khoảng tối. Hai tệp `nguoi.js`, `co3d.js` và ảnh trong `hinh/` vì vậy cũng theo CC BY-SA 4.0.
- Da: [MakeHuman](https://github.com/makehumancommunity/makehuman) (CC0), ôm theo hình khối cơ ở trên.
- Lông mày, mi, giày: [CharacterCreator](https://github.com/kblood/CharacterCreator) (CC0). Tóc, mắt và quần vẽ bằng mã.
- Bộ vẽ dùng [three.js](https://threejs.org) (MIT).
