// Ảnh cắt từ video mẫu: [thời điểm (phần 12 của video), chú thích, 1 = ẩn vì khác cách tập của app]
const ST = {
 flat:[[2.6,"Tay rộng 2 lần vai, nách mở 70–90°",1],[6.6,"Lưng phẳng, không ưỡn, không xoè lồng ngực",1],[8.6,"Đẩy và hạ vuông góc với thân"],[11.6,"Khuỷu tay ngang thân hoặc ra sau một chút"]],
 inc:[[1.6,"Ghế dốc 30°, chân kê lên tạ đơn"],[5.6,"Hạ theo vòng cung về phía hông"],[7.6,"Tay rộng 1,5 lần vai, nách mở 45°"],[10.6,"Khuỷu tay ngang thân hoặc ra sau một chút"]],
 ohp:[[2.6,"Đẩy thẳng lên, không cần khoá khuỷu"],[3.6,"Tay rộng 1,75 lần vai, nách mở 70–90°"],[7.6,"Cổ tay xuống ngang mắt tới cằm"],[9.6,"Ghế dốc 60°, lưng tựa sát"]],
 pec:[[3.6,"Chân kê cao, lưng không ưỡn"],[4.6,"Mở tới khi khuỷu tay ngang thân"],[8.6,"Khuỷu tay và cổ tay cao ngang vai"],[10.6,"Khuỷu tay cong khoảng 150°, giữ nguyên"]],
 lat:[[3.6,"Vòng cổ tay hoặc tay cầm chữ D, tay úp"],[6.6,"Cáp ngang cổ tay, đi phía trước người"],[8.6,"Xoay người về phía tay đang tập"],[10.6,"Vòng cung hơi ra trước, không nhấc bả vai"]],
 push:[[1.6,"Lòng bàn tay úp, không vung người"],[3.6,"Khuỷu tay và vai đứng yên"],[5.6,"Không đi hết biên độ",1],[8.6,"Khuỷu tay khép, hai tay song song"]],
 over:[[1.6,"Cáp ngang vai, dùng dây thừng"],[3.6,"Khuỷu tay và vai đứng yên"],[4.6,"Duỗi ra, không khoá cứng"],[8.6,"Khuỷu tay mở ra hai bên"]],
 wpd:[[1.6,"Tay rộng 2 lần vai",1],[2.6,"Kéo thẳng xuống đất"],[6.6,"Dừng ngang mắt tới cằm, không rụt cổ",1],[8.6,"Hơi ngả ra sau, giữ nguyên tư thế"],[10.6,"Không thả hết cỡ ở trên",1]],
 cpd:[[1.6,"Hơi ngả ra sau, giữ nguyên tư thế"],[2.6,"Kéo thẳng xuống đất"],[4.6,"Tay rộng bằng vai"],[6.6,"Dừng ngang trán tới mắt",1]],
 row:[[1.6,"Hơi ngả ra sau, giữ nguyên tư thế"],[2.6,"Ép bả vai trước, rồi mới kéo tay"],[5.25,"Khuỷu tay ra sau thân người"],[6.6,"Không đổ người ra trước"],[11.6,"Tay rộng 2 lần vai, giữ 0,5–1 giây"]],
 kel:[[2.6,"Thân người ngả nhẹ, tay thẳng"],[4.6,"Ép bả vai, không cần ép tối đa"],[8.6,"Tay rộng 1,5 lần vai"]],
 rev:[[1.6,"Bả vai hơi đẩy ra trước"],[2.25,"Mở tay theo vòng cung chếch 45°"],[7.6,"Không kéo quá thân người"],[11.6,"Tay không cần gồng"]],
 icurl:[[1.6,"Ghế dốc 60°, lòng bàn tay ngửa"],[5.6,"Chỉ cẳng tay chạy, không vung người"],[8.6,"Không gập người ra trước"],[10.6,"Kê khăn sau cổ"]],
 ham:[[1.6,"Đệm dốc từ 45°, cầm tạ kiểu búa"],[4.6,"Cuốn lên, ngón cái hướng lên"],[7.6,"Không vung người"],[9.6,"Giữ vững vai"]],
 lp:[[2.6,"Đạp lên, tay nắm hai bên"],[4.6,"Xuống sâu nhất có thể, giữ 1 giây"],[5.6,"Chân đặt thấp nhất, song song",1],[7.6,"Khó giữ thì chân rộng hơn, mũi chân chữ V"]],
 ext:[[1.6,"Nắm chặt tay cầm, ghì hông xuống"],[3.6,"Hạ xuống, giữ 1 giây"],[4.6,"Hông không bật lên"],[7.6,"Hai chân song song, rộng bằng hông"]],
 cur:[[1.6,"Nắm chặt tay cầm, ghì hông xuống"],[5.6,"Hông không bật lên"],[6.6,"Hai chân song song"],[8.6,"Giữ 1 giây ở điểm giãn và điểm co"]],
 calf:[[1.6,"Hai bàn chân song song"],[3.6,"Chân thẳng, không gập gối"],[5.6,"Hạ gót hết cỡ, giữ 1 giây"],[10.6,"Chỉ nhón nửa biên độ"]],
 abs:[[1.6,"Nằm sàn hoặc ghế, tay sau đầu"],[5.6,"Hông và chân cố định"],[7.6,"Hạ xuống chậm"],[11.6,"Đưa ngực về rốn, không về gối"]],
 rdl:[[0.6,"Cúi ra trước, không ngồi xuống"],[1.6,"Mông đi ra sau"],[3.6,"Gối gập rất ít, dừng trước khi lưng cong"],[4.6,"Đẩy hông ra trước để đứng dậy"],[7.6,"Cổ thẳng theo thân"],[10.6,"Chân song song, lực ở trước bàn chân",1]]
};
