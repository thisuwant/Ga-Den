# Người mẫu 3D

Kết quả nằm trong `web/`: `nguoi.js` (tượng giải phẫu: lưới da, giày và bản đồ cơ), `mau3d.js` (bộ vẽ), `xuong.js` (bộ xương, chỉ tải khi bấm Xương), `dt3d.js` (tư thế 146 động tác), `hinh/` (ảnh đại diện).

Người không vẽ giống người thật mà theo kiểu tượng giải phẫu: thân xám, đường cơ khắc sẵn, chỉ cơ đang tập có màu. Đỏ là cơ chính, cam là cơ phụ, xanh lá là cơ giữ khớp, tím là cơ làm ngược lại, xanh dương là chỗ đang giãn, gạch chéo là cơ nằm sâu. Bật Xương thì thân trong như kính, thấy bộ xương bên trong, cơ đang làm việc vẫn đặc. Khung máy màu xám xanh để không lẫn với cơ.

- `engine/`: bộ vẽ. `than.js` dựng tượng, tô cơ theo mã trên bản đồ và vẽ viền; `da.js` nướng da từng khung (xoay theo xương, làm mượt khớp, ép phẳng chỗ tì đệm); `giai.js` giải tư thế; `do.js` dụng cụ; `canh.js` cảnh, ánh sáng, máy quay và giao diện `GA3D`.
- `dong-tac/`: tư thế từng bài. Nhóm đẩy `dt1`, kéo `dt2`, chân, bụng, khởi động, giãn cơ `dt3`, làm nóng và giãn cơ tennis `dt5`, bổ trợ cho môn dùng vợt `dt7`, vai trò từng cơ và chỗ nặng nhất của mỗi bài `dt6`. Cuối `dt5` là góc nhìn mặc định chọn lại theo số đo và phần chỉnh các bản làm sai.
- `kiem/`: `va1.js` đo va chạm người với mọi dụng cụ, người với chính mình, chỗ hở giữa mông, lưng và đệm, tay với tay nắm, giày với sàn (thêm `{"loi":1}` để kiểm cả bản làm sai). `vb1.js` dò chiều ngược lại: rải điểm dọc thanh tạ, cáp, đĩa, ghế rồi hỏi điểm đó có nằm trong người không; phải chạy cả hai vì `va1.js` không thấy thanh mảnh nằm lọt trong đùi. `khop.js` đo góc khớp vượt tầm người thật. `muot.js`, `muot2.js` đo chỗ giật và vòng lặp hở. `goccs.js` đo góc nhìn mặc định thấy được bao nhiêu cơ chính. `donet_thu.js` thử phần quyết định độ nét. `bangto.js` chụp cả thư viện từ phía đối diện góc mặc định, `can.js` soi cận mép tô màu. `to.js`, `het.js`, `sai.js`, `nam_goc.js`, `sheet.js` chụp hình để soát bằng mắt. `anh.js` tạo ảnh đại diện. Chạy trong thư mục có sẵn `nguoi.js`, `dt*.js` và bản đóng gói `idx.b.js`.
- `luoi/`: các bước tạo lưới bằng Python (Blender dạng thư viện, bpy 4.5). Thứ tự: xuat, k1, mh, k2, k3, cc, k4, rig, k5, dsco, m0, m2, m3, a1, a2, x1, rồi tới bản tượng: `t1` trải da nửa người thành ảnh, `t2` bắn tia từ da vào trong để biết dưới mỗi điểm là cơ nào, `t3` chọn cơ hiện ra ngoài và dọn hạt, `t4` vẽ lại múi bụng, tính cơ sâu, hướng mặt cơ và khe, `y5` dựng đầu ma-nơ-canh và nới cơ, `y6` ghi `nguoi.js`, `t5` dọn bản đồ cơ trong không gian 3D (làm trơn mép qua chỗ nối ảnh, lấp lỗ lớp cơ sâu, sửa vùng hông trước, cổ tay, dưới bánh chè), `xg` ghi `xuong.js` (rút gọn xương, gắn từng mảnh vào khớp; bả vai có khớp riêng, xoay theo tay). Chạy trong một thư mục làm việc riêng. `nam.py` giải góc ngón tay ôm thanh tạ.
- `tennis-sau-nay/`: vợt, bóng, áo và các cú đánh tennis. Chưa đưa vào app.

Sửa `engine/` hoặc `dong-tac/` xong thì chạy `npm run build:3d` rồi `npm run sync`.

## Nguồn và giấy phép

- Bản đồ cơ: nướng từ [Z-Anatomy](https://www.z-anatomy.com/), dựa trên BodyParts3D © The Database Center for Life Science. Giấy phép CC BY-SA 4.0. Tệp `nguoi.js`, `xuong.js` và ảnh trong `hinh/` vì vậy cũng theo CC BY-SA 4.0.
- Khối người: [MakeHuman](https://github.com/makehumancommunity/makehuman) (CC0), nắn theo hình khối cơ ở trên, đầu dựng lại.
- Giày: [CharacterCreator](https://github.com/kblood/CharacterCreator) (CC0).
- Bộ vẽ dùng [three.js](https://threejs.org) (MIT).
