// Mỗi bài: a = hình đầu, b = hình cuối. [file, chú thích]
const V = id => 'https://drive.google.com/file/d/' + id + '/view';
const EX = {
 flat:{
  n: "Đẩy ngực thanh đòn",
  vi: "Flat bench press",
  m: "Ngực giữa, vai trước, tay sau",
  v: "1miy_PpR_6uCvLKEY0sXkN2r_7qCe8R9Y",
  a: ["bench-press-start","Thanh ở trên ngực, tay gần thẳng"],
  b: ["bench-press-peak","Thanh chạm nhẹ ngực"],
  s: ["Nằm sao cho mắt ở dưới thanh đòn, hai bàn chân đặt chắc.","Kéo hai bả vai ra sau và xuống. Lưng dưới cong nhẹ tự nhiên, mông không rời ghế.","Nắm rộng khoảng 1,5 lần vai, cẳng tay thẳng đứng khi thanh ở dưới.","Hạ 2–3 giây tới khi thanh chạm nhẹ ngực, khuỷu tay mở 45–70° so với thân.","Đẩy lên, thở ra."],
  f: "Ngực căng ra khi hạ và siết lại khi đẩy. Nếu chỉ mỏi vai trước, kiểm tra lại bả vai.",
  e: [["Khuỷu tay mở ngang vai 90°","Khép còn 45–70° cho nhẹ khớp vai"],["Nảy thanh trên ngực","Chạm nhẹ, dừng một nhịp rồi đẩy"],["Mông nhấc khỏi ghế","Giảm tạ"],["Bả vai rời ghế ở trên cùng","Giữ bả vai ép xuống suốt set"]],
  t: "Tập thanh đòn một mình thì cài thanh đỡ an toàn ngay dưới mức ngực, hoặc nhờ người đứng đỡ. Không có cả hai thì đừng tập sát sức.",
  r: "Đẩy ngực với máy Smith, hoặc tạ đơn",
  k: "Clip nắm rộng 2 lần vai, nách mở tới 90°. App dùng tay hẹp hơn để nhẹ khớp vai, nhất là khi còn chơi thể thao dùng tay."
 },
 inc:{
  n: "Đẩy ngực dốc tạ đơn",
  vi: "Incline dumbbell press",
  m: "Ngực trên, vai trước",
  v: "1IG1eZIG8hwTf0Wd12KOA3Lg_eeUmFopm",
  a: ["incline-db-press-start","Tay trên cao, hơi về phía đầu"],
  b: ["incline-db-press-peak","Hạ xuống cạnh ngực"],
  s: ["Ghế dốc 30°. Kê hai bàn chân lên tạ đơn nằm ngang nếu lưng dễ bị ưỡn.","Đặt tạ trên đùi, ngả lưng và đẩy gối đưa tạ lên.","Hạ chậm ít nhất 2 giây, tạ đi vòng cung về phía hông. Hai tay rộng khoảng 1,5 lần vai, nách mở khoảng 45°.","Dừng nhẹ khi khuỷu tay ngang thân hoặc ra sau một chút.","Đẩy lên theo vòng cung về phía đầu, không cần khoá cứng khuỷu tay."],
  f: "Căng ở phần ngực ngay dưới xương đòn.",
  e: [["Ưỡn lưng, xoè lồng ngực","Kê chân cao, siết bụng"],["Khuỷu tay mở ngang vai","Khép lại còn khoảng 45°"],["Đẩy thẳng đứng như đẩy ngang","Đi vòng cung: lên về phía đầu, xuống về phía hông"]],
  t: "Tạ đơn nhẹ hơn thanh đòn, đừng quy đổi ngang nhau.",
  r: "Đẩy ngực dốc bằng máy Smith"
 },
 ohp:{
  n: "Đẩy vai tạ đơn",
  vi: "Shoulder press",
  m: "Vai trước, vai giữa, tay sau",
  v: "1dZxA4JEvosi8RLkMN_S5huXXxGFsiaqT",
  a: ["dumbbell-shoulder-press-start","Cổ tay ngang mắt tới cằm"],
  b: ["dumbbell-shoulder-press-peak","Đẩy thẳng lên"],
  s: ["Dựng lưng ghế khoảng 60°, kê chân lên tạ đơn nếu cần.","Lòng bàn tay hướng ra trước, hai tay rộng khoảng 1,75 lần vai.","Lưng tựa sát, không ưỡn, không xoè lồng ngực.","Hạ chậm ít nhất 2 giây tới khi cổ tay ở khoảng giữa mắt và cằm. Dừng nhẹ.","Đẩy thẳng đứng lên, không cần khoá cứng khuỷu tay."],
  f: "Vai trước và vai giữa nóng lên, cổ vẫn thả lỏng.",
  e: [["Hạ quá sâu xuống ngang vai","Dừng khi cổ tay ngang cằm"],["Ưỡn lưng để đẩy","Tựa sát lưng, giảm tạ"],["Đẩy chéo ra trước","Đẩy lên xuống thẳng đứng"]],
  t: "Mỗi tuần chỉ tập một buổi, vì môn dùng vợt đã bắt vai làm nhiều. Vai nhói thì bỏ hẳn.",
  r: "Đẩy vai với máy Smith, hoặc máy đẩy vai"
 },
 pec:{
  n: "Máy ép ngực",
  vi: "Pec deck",
  m: "Ngực giữa",
  v: "1ZJ904v5QLYAsKcuo1j1ZpHs6ohXqSNu6",
  a: ["pec-deck-start","Mở tay, ngực căng"],
  b: ["pec-deck-peak","Ép hai tay vào giữa"],
  s: ["Chỉnh ghế để khuỷu tay và cổ tay cao ngang vai. Kê chân lên cao nếu lưng dễ ưỡn.","Lưng tựa sát, không ưỡn, không xoè lồng ngực.","Khuỷu tay hơi cong, khoảng 150°, và giữ nguyên góc đó.","Mở ra chậm ít nhất 2 giây tới khi khuỷu tay ngang thân hoặc ra sau một chút. Dừng nhẹ.","Ép vào giữa, không cần khoá cứng tay."],
  f: "Ngực làm hết việc, tay chỉ là cái móc.",
  e: [["Gập duỗi khuỷu tay","Khoá góc khuỷu tay từ đầu tới cuối"],["Khuỷu tay tụt thấp hơn vai","Chỉnh lại chiều cao ghế"],["Mở tay quá sâu ra sau","Chỉnh cữ của máy bớt lại một nấc"]],
  t: "Mở quá sâu dễ đau trước vai.",
  r: "Ép ngực tạ đơn trên ghế phẳng"
 },
 lat:{
  n: "Dang vai với cáp",
  vi: "Cable lateral raise",
  m: "Vai giữa, giúp vai trông rộng hơn",
  v: "17LfDvsQ1ojPRp9bY6zOb8j7dYchNsmOR",
  a: ["cable-lateral-raise-start","Tay xuôi, cáp chéo trước người"],
  b: ["cable-lateral-raise-peak","Nâng tới ngang vai"],
  s: ["Dùng vòng đeo cổ tay hoặc tay cầm chữ D. Chỉnh ròng rọc ngang cổ tay khi tay thả xuôi.","Đứng cạnh máy, tay xa máy cầm cáp, cáp đi phía trước người, lòng bàn tay úp.","Xoay nhẹ vai và hông về phía tay đang tập. Tập tay phải thì xoay sang phải.","Nâng theo vòng cung hơi chếch ra trước, tới ngang vai.","Hạ chậm ít nhất 2 giây, dừng nhẹ. Xong một bên rồi đổi, hai bên tính là 1 set."],
  f: "Nóng ở mặt ngoài của vai, không mỏi ở cổ.",
  e: [["Nhấc bả vai và nhún cổ","Chỉ nâng cánh tay, giảm tạ"],["Đưa tay thẳng sang ngang hoặc ra sau","Chếch ra trước một chút"],["Nâng cao quá vai","Dừng ngang vai"]],
  t: "Dùng tạ nhẹ. Bên tay cầm vợt thường mỏi trước: tập bên yếu trước, bên kia làm bằng số rep đó.",
  r: "Dang vai tạ đơn"
 },
 push:{
  n: "Ép cáp tay sau",
  vi: "Straight bar pushdown",
  m: "Tay sau",
  v: "1nLIV_uh3_3NRHABpxXYeX9o3IERdSZmw",
  a: ["tricep-pushdown-start","Cẳng tay ngang bụng"],
  b: ["tricep-pushdown-peak","Ép xuống tới khi tay thẳng"],
  s: ["Ròng rọc trên cao, gắn thanh thẳng, lòng bàn tay úp.","Khuỷu tay sát sườn, vai đứng yên.","Ép xuống tới khi tay thẳng, siết nhẹ 1 giây.","Trả lên chậm tới khi cẳng tay cao hơn mức ngang, khuỷu tay không trôi ra trước."],
  f: "Căng cứng ở mặt sau bắp tay.",
  e: [["Khuỷu tay chạy ra trước và sau","Tưởng tượng kẹp cuốn sách ở nách"],["Vung người đè tạ xuống","Giảm một nấc tạ"],["Chỉ đi nửa đường","Giảm tạ để duỗi hết tay"]],
  t: "Khuỷu tay khó chịu thì đổi sang dây thừng.",
  r: "Ép cáp bằng dây thừng",
  k: "Clip ghi không đi hết biên độ. App đi hết biên độ khi khuỷu tay không đau."
 },
 over:{
  n: "Duỗi tay sau với cáp",
  vi: "Overhead extension",
  m: "Tay sau, đầu dài",
  v: "16lg1ZK4H6Z9bpCynKGNrX1FYs8MEi02L",
  a: ["cable-overhead-tricep-extension-start","Gập khuỷu, tay sau căng"],
  b: ["cable-overhead-tricep-extension-peak","Duỗi gần thẳng"],
  s: ["Chỉnh ròng rọc ngang vai, gắn dây thừng.","Quay lưng lại máy, cúi người ra trước, hai tay cầm dây ngang đầu.","Khuỷu tay mở ra hai bên tự nhiên. Khuỷu tay và vai đứng yên, chỉ cẳng tay chạy.","Duỗi ra trước tới khi gần thẳng, không khoá cứng.","Gập lại chậm ít nhất 2 giây, dừng nhẹ khi tay sau căng."],
  f: "Căng rõ ở mặt sau bắp tay, gần nách.",
  e: [["Cố ép khuỷu tay sát đầu","Để khuỷu tay mở ra hai bên cho thoải mái"],["Vung người lấy đà","Bước chân rộng hơn, giảm tạ"],["Bắp tay chạy theo","Giữ yên bắp tay, chỉ cẳng tay chạy"]],
  t: "Đau khuỷu tay hoặc vai thì bỏ bài này trước tiên.",
  r: "Duỗi tay sau qua đầu bằng một quả tạ đơn"
 },
 wpd:{
  n: "Kéo xô tay rộng",
  vi: "Wide grip pulldown",
  m: "Lưng xô, lưng trên",
  v: "15YjKCY4-MLBZNyeWy-ddUc6EXz3VQ0Wy",
  a: ["lat-pulldown-start","Tay thẳng, lưng xô căng"],
  b: ["lat-pulldown-peak","Thanh ngang xương đòn"],
  s: ["Chỉnh đệm chặn sát đùi. Nắm rộng khoảng 1,5 lần vai.","Hơi ngả người ra sau, ngực mở, giữ nguyên tư thế.","Kéo khuỷu tay xuống về phía sườn tới khi thanh ngang xương đòn.","Dừng một nhịp, thả lên 2–3 giây tới khi tay thẳng và lưng xô căng."],
  f: "Hai bên lưng dưới nách làm việc, không phải bắp tay.",
  e: [["Ngả người ra sau để giật","Khoá thân người, giảm tạ"],["Chỉ kéo nửa đường","Giảm tạ để kéo đủ tới xương đòn"],["Kéo thanh ra sau gáy","Luôn kéo trước mặt"],["Nhún vai lên tai khi kéo","Hạ bả vai trước, rồi mới kéo tay"]],
  t: "Tay mỏi trước lưng thì dùng dây kéo (straps), nhất là ngày còn phải cầm vợt.",
  r: "Hít xà tay rộng",
  k: "Clip dừng thanh ở mắt tới cằm và không thả hết lên trên. App cho đi hết biên độ, vì đoạn cơ căng dài có lợi cho tăng cơ."
 },
 cpd:{
  n: "Kéo xô tay hẹp",
  vi: "Close grip pulldown",
  m: "Lưng xô phần dưới, tay trước",
  v: "1oti3gJL6ZL0BI3-CrpakrROLxwf2aiQN",
  a: ["close-grip-lat-pulldown-start","Tay thẳng, lưng căng"],
  b: ["close-grip-lat-pulldown-peak","Tay cầm ngang ngực trên"],
  s: ["Tay cầm rộng bằng vai, lòng bàn tay hướng vào nhau.","Hơi ngả người ra sau, giữ nguyên.","Kéo khuỷu tay xuống sát sườn tới khi tay cầm ngang ngực trên.","Thả lên chậm tới khi tay thẳng, lưng xô căng."],
  f: "Căng dài dọc hai bên sườn khi tay ở trên cao.",
  e: [["Đung đưa thân người","Giảm tạ, giữ nguyên góc ngả"],["Cuộn vai ra trước ở cuối","Giữ ngực mở"],["Thả tạ rơi","Đếm 2–3 giây khi thả lên"]],
  t: "Kéo khuỷu tay về túi quần, đừng nghĩ tới bàn tay.",
  r: "Hít xà tay hẹp, lòng bàn tay hướng vào mình",
  k: "Clip dừng ở trán tới mắt. App kéo tới ngực trên và thả lên hết tay."
 },
 row:{
  n: "Kéo cáp ngồi",
  vi: "Wide grip row",
  m: "Cơ thang giữa, lưng giữa, vai sau",
  v: "1uHrFKCA8sA77eIAUtgbkrAbKmwl_35qE",
  a: ["wide-grip-seated-cable-row-start","Tay thẳng, lưng thẳng"],
  b: ["wide-grip-seated-cable-row-peak","Kéo về bụng trên"],
  s: ["Gắn thanh rộng, nắm khoảng 2 lần vai. Chân đạp bệ, gối hơi cong.","Hơi ngả người ra sau và giữ nguyên tư thế.","Ép hai bả vai lại trước, rồi mới kéo tay.","Kéo khuỷu tay ra sau thân người, khuỷu tay mở 70–90°, ngực ưỡn.","Giữ 0,5–1 giây, thả về mà không đổ người ra trước."],
  f: "Hai bả vai kẹp lại như kẹp cây bút ở giữa lưng.",
  e: [["Đổ người ra trước khi thả","Chỉ tay và bả vai đi, thân đứng yên"],["Kéo bằng tay trước","Bắt đầu bằng ép bả vai"],["Dừng khi khuỷu tay mới ngang thân","Kéo qua khỏi thân, chưa được thì giảm tạ"]],
  t: "Có máy kéo tựa ngực thì nên dùng, để đỡ mỏi lưng dưới.",
  r: "Máy kéo lưng tựa ngực"
 },
 kel:{
  n: "Ép bả vai",
  vi: "Kelso shrug",
  m: "Lưng giữa, cơ thang giữa",
  v: "1zofZRmQDxBgmCCvg7CK8Hpz5WXFKIm1F",
  a: ["chest-supported-dumbbell-shrug-start","Thả bả vai ra trước"],
  b: ["chest-supported-dumbbell-shrug-peak","Ép hai bả vai lại"],
  s: ["Nằm sấp trên ghế dốc, đặt trong máy Smith. Nắm thanh rộng khoảng 1,5 lần vai.","Chỉ dùng tạ đơn khi máy Smith đang bận.","Giữ tay thẳng, ép hai bả vai vào nhau.","Đi nhịp ngắn, không cần ép tối đa, rồi thả bả vai ra."],
  f: "Biên độ rất ngắn, chỉ vài phân, nhưng mỏi rõ ở giữa hai bả vai.",
  e: [["Gập khuỷu tay thành động tác kéo","Khoá tay thẳng"],["Nhún vai lên tai","Ép ra sau, không đẩy lên"],["Cố ép hết cỡ nên phải giật","Đi nhịp ngắn, đều"]],
  t: "Biên độ ngắn, làm chậm.",
  r: "Ép bả vai trên máy kéo tựa ngực"
 },
 rev:{
  n: "Mở vai sau tạ đơn",
  vi: "Reverse fly",
  m: "Vai sau",
  v: "1RTbW7w74Qy_5ACF6gcBERxRuEkXd-Oj4",
  a: ["dumbbell-reverse-fly-start","Tay thả xuống"],
  b: ["dumbbell-reverse-fly-peak","Mở tay, dừng ngang thân"],
  s: ["Nằm sấp trên ghế dốc khoảng 30–45°, ngực tựa đệm.","Để bả vai hơi đẩy ra trước và giữ như vậy.","Mở tay theo vòng cung chếch khoảng 45° so với thân, không mở ngang hẳn.","Dừng khi tay ngang thân người, không kéo quá.","Hạ chậm ít nhất 2 giây. Khuỷu tay thả lỏng tự nhiên, không cần gồng thẳng."],
  f: "Nóng ở phía sau vai.",
  e: [["Ép hai bả vai vào nhau","Giữ bả vai hơi đẩy ra trước"],["Kéo tay quá thân người","Dừng ngang thân"],["Gồng cứng cánh tay","Để khuỷu tay cong tự nhiên"]],
  t: "Vai sau hãm cánh tay sau cú giao bóng, cú ném. Trễ giờ cũng nên giữ bài này.",
  r: "Máy ép ngực, ngồi quay mặt vào máy"
 },
 icurl:{
  n: "Cuốn tạ đơn ghế dốc",
  vi: "Incline curl",
  m: "Tay trước, đầu dài",
  v: "1tHMu6ItaZxdwb5Jyijm8bNhTc6acFe3l",
  a: ["incline-db-curl-start","Tay thả thẳng, bắp tay căng"],
  b: ["incline-db-curl-peak","Cuốn tới trước vai"],
  s: ["Lưng ghế 60°, lòng bàn tay ngửa. Kê khăn sau cổ để đầu ngả ra sau thoải mái.","Lưng dính ghế, giữ xương ức hạ xuống, không gập người ra trước.","Chỉ cẳng tay chạy. Cuốn tạ lên, không vung người.","Hạ chậm ít nhất 2 giây tới khi tay gần thẳng, dừng nhẹ."],
  f: "Căng ở mặt trước bắp tay khi tạ ở dưới cùng.",
  e: [["Gập người về trước ở cuối động tác","Giữ lưng dính ghế, giảm tạ"],["Vung tạ lấy đà","Dừng nhẹ ở dưới rồi mới cuốn"],["Đưa khuỷu tay ra trước","Bắp tay đứng yên"]],
  t: "Dùng tạ nhẹ hơn cuốn tay đứng khoảng 20–30%.",
  r: "Cuốn cáp, đứng quay lưng lại máy"
 },
 ham:{
  n: "Cuốn búa ghế tựa",
  vi: "Hammer preacher curl",
  m: "Cơ dưới bắp tay, cẳng tay",
  v: "1oQukWDGbnWNNA0wAFOp6jDu0TK2BAUuU",
  a: ["preacher-hammer-curl-start","Duỗi gần hết tay"],
  b: ["preacher-hammer-curl-peak","Cuốn lên, ngón cái hướng lên"],
  s: ["Đệm tựa dốc từ 45° trở lên. Bắp tay nằm hết trên đệm.","Tập từng tay một, tay kia vịn vào đệm. Xong cả hai tay là 1 set.","Cầm tạ như cầm búa, ngón cái hướng lên trần.","Cuốn lên, không gập người ra trước.","Hạ chậm ít nhất 2 giây, dừng nhẹ khi tay gần thẳng."],
  f: "Mỏi ở mặt ngoài bắp tay và phía trên cẳng tay.",
  e: [["Vai đổ ra trước hoặc ra sau ở rep nặng","Giữ vững vai, giảm tạ"],["Thả rơi và khoá cứng khuỷu tay ở dưới","Hạ chậm, chừa lại một chút"],["Bẻ cổ tay","Giữ cổ tay thẳng"]],
  t: "Cổ tay giữ thẳng suốt đường đi.",
  r: "Cuốn búa đứng với tạ đơn"
 },
 lp:{
  n: "Đạp đùi",
  vi: "Leg press",
  m: "Đùi trước, mông",
  v: "1wlCAFc9UFDqbHZEcMpnIrlS1Y0zsZMS7",
  a: ["leg-press-start","Hạ xuống, gối gập sâu"],
  b: ["leg-press-peak","Đạp lên, gối chưa khoá"],
  s: ["Chân đặt ở nửa dưới bàn đạp, rộng bằng hông. Cả bàn chân, kể cả gót, luôn chạm bàn đạp.","Gót hay nhấc thì đặt chân cao hơn một chút hoặc rộng hơn, mũi chân hơi xoay ra.","Lưng và mông ép sát đệm, tay nắm tay cầm hai bên.","Hạ 2–3 giây, sâu nhất có thể trước khi gót nhấc hoặc mông cuộn lên. Giữ 1 giây.","Đạp lên, chưa khoá thẳng gối. Cài chốt lại rồi mới bước ra."],
  f: "Đùi trước làm chính, mông làm phụ, lưng dưới không mỏi.",
  e: [["Đặt tay lên đùi để đẩy phụ","Tay luôn ở tay cầm hai bên"],["Gót nhấc khỏi bàn đạp","Hạ nông hơn, hoặc đặt chân cao hơn một chút"],["Hông cuộn khỏi đệm","Dừng sớm hơn"],["Khoá thẳng gối ở trên","Để gối hơi cong"]],
  t: "Buổi Chân nhẹ dùng tạ nhẹ hơn buổi Chân nặng khoảng 20%, để tối còn sức chạy.",
  r: "Squat trong máy Smith",
  k: "Clip đặt chân thấp nhất trên bàn đạp. Chỉ làm vậy khi gót vẫn chạm và gối không khó chịu."
 },
 ext:{
  n: "Đá đùi trước",
  vi: "Leg extension",
  m: "Đùi trước",
  v: "1U1ZC0mxWEUsztQiEH6RFwPVcuIjzUPx1",
  a: ["leg-extension-start","Gối gập"],
  b: ["leg-extension-peak","Duỗi thẳng chân"],
  s: ["Khớp gối thẳng hàng với trục quay của máy, đệm nằm trên cổ chân.","Hai chân song song, rộng bằng hông, bàn chân hướng thẳng.","Nắm chặt tay cầm, kéo ghì hông và thân xuống ghế.","Duỗi chân, giữ 1 giây ở trên.","Hạ chậm, giữ 1 giây ở dưới."],
  f: "Nóng rát ở mặt trước đùi, ngay trên gối.",
  e: [["Đá mạnh lấy đà","Bắt đầu từ từ"],["Mông nhấc khỏi ghế","Kéo người xuống bằng tay cầm"],["Thả rơi tạ","Đếm 3 giây"]],
  t: "Đau trong khớp gối thì giảm biên độ và giảm tạ. Vẫn đau thì dừng bài này.",
  r: "Squat tạ đơn trước ngực"
 },
 cur:{
  n: "Gập đùi sau",
  vi: "Lying leg curl",
  m: "Đùi sau",
  v: "1GUxKQWRevxe83xrr62PBb4Mo77jxb4Q1",
  a: ["leg-curl-start","Chân duỗi, đùi sau căng"],
  b: ["leg-curl-peak","Gập gối, hông dính ghế"],
  s: ["Nằm sấp, khớp gối thẳng hàng với trục máy, đệm nằm trên gót chân.","Hai chân song song, rộng bằng hông.","Nắm chặt tay cầm, kéo ghì hông và thân xuống ghế.","Gập gối hết cỡ, giữ 1 giây.","Hạ chậm, giữ 1 giây khi chân gần thẳng."],
  f: "Siết ở phía sau đùi, không phải bắp chân.",
  e: [["Hông bật lên khỏi ghế","Ghì hông xuống, giảm tạ"],["Giật mạnh lấy đà","Giữ 1 giây ở dưới rồi mới gập"],["Thả quá nhanh","Hạ có kiểm soát"]],
  t: "Đùi sau khoẻ giúp giảm nguy cơ căng cơ khi bứt tốc trên sân.",
  r: "Máy gập đùi ngồi: tay đẩy vào đệm phía trước, ép lưng ra sau vào ghế"
 },
 calf:{
  n: "Nhón bắp chân",
  vi: "Calf raise",
  m: "Bắp chân",
  v: "1r4odtI7LMoYdrq9XO5cDpXXj58PU5MMz",
  a: ["smith-machine-calf-raise-start","Hạ gót"],
  b: ["smith-machine-calf-raise-peak","Nhón nửa biên độ là đủ"],
  s: ["Đặt nửa trước bàn chân lên bục, gót ở ngoài.","Đặt thanh Smith trên vai, phía sau cổ.","Hai bàn chân song song, mũi chân hướng thẳng, gối thẳng.","Hạ gót hết cỡ, giữ 1 giây.","Nhón lên nửa biên độ, không cần co hết cỡ, rồi hạ xuống tiếp."],
  f: "Bắp chân căng dài ở dưới. Đoạn căng này là phần quan trọng nhất.",
  e: [["Nhún nhanh như lò xo","Giữ đủ 1 giây ở đáy"],["Gập gối","Giữ chân thẳng"],["Không hạ hết gót","Dùng bục cao hơn hoặc giảm tạ"]],
  t: "Gân gót đang đau thì bỏ bài này cho tới khi hết đau.",
  r: "Đạp mũi chân trên máy leg press"
 },
 abs:{
  n: "Gập bụng",
  vi: "Crunch",
  m: "Cơ bụng",
  v: "1Sw85O91IKZLfvBEPmWVVcv31_PDgprSt",
  a: ["crunches-start","Nằm, hông và chân cố định"],
  b: ["crunches-peak","Cuộn ngực về phía rốn"],
  s: ["Nằm trên thảm hoặc ghế, gối gập, hai tay để sau đầu.","Hông và chân đứng yên suốt set.","Cuộn người đưa ngực về phía rốn, không phải về phía gối. Thở ra.","Hạ chậm trở lại.","Làm được quá 15 rep dễ dàng thì ôm bánh tạ 2,5–5 kg trước ngực."],
  f: "Bụng co lại như gập một tờ giấy, hông không di chuyển.",
  e: [["Ngồi dậy hẳn","Chỉ cuộn phần thân trên, lưng dưới vẫn chạm sàn"],["Kéo cổ bằng tay","Tay chỉ đỡ đầu"],["Nín thở","Thở ra hết khi gập"]],
  t: "Đau lưng dưới thì cuộn thấp hơn, hoặc bỏ bài này.",
  r: "Gập bụng với cáp, quỳ gối"
 },
 rdl:{
  n: "RDL thanh đòn",
  vi: "Romanian deadlift",
  m: "Đùi sau, mông, lưng dưới",
  v: "1CGwuJ_QlIdR2kQcut9IJNpLluZoUVQwa",
  a: ["romanian-deadlift-start","Đứng thẳng, thanh sát đùi"],
  b: ["romanian-deadlift-peak","Đẩy hông ra sau"],
  s: ["Hai chân song song, rộng bằng hông, thanh đòn sát đùi. Dùng dây kéo nếu tay yếu.","Gối hơi cong và giữ nguyên. Cổ thẳng theo thân người.","Đẩy mông ra sau, thanh trượt sát chân, không ngồi xuống như squat.","Xuống tới khi đùi sau căng, dừng trước khi lưng cong.","Đẩy hông ra trước để đứng dậy, lực chia đều cả bàn chân."],
  f: "Đùi sau căng như dây đàn khi xuống.",
  e: [["Cong lưng","Dừng cao hơn, giảm tạ. Đây là lỗi nguy hiểm nhất"],["Ngồi xuống thành squat","Mông đi ra sau, không đi xuống"],["Ngửa cổ nhìn gương","Cổ đi theo thân người"],["Thanh rời xa chân","Kéo thanh sát đùi suốt đường đi"]],
  t: "Hai tuần đầu tập nhẹ và quay video góc nghiêng để kiểm tra lưng. Đau nhói lưng dưới thì dừng ngay.",
  r: "Ghế duỗi lưng 45°",
  k: "Clip dồn lực về phần trước bàn chân. App chia đều cả bàn chân cho vững."
 },
 xr:{
  n: "Xoay vai ngoài với dây",
  vi: "Giữ khớp vai khoẻ khi giao bóng, ném",
  m: "Chóp xoay, vai sau",
  a: ["band-shoulder-external-rotation-peak","Cẳng tay sát bụng"],
  b: ["band-shoulder-external-rotation-start","Xoay ra ngoài"],
  s: ["Buộc dây ngang khuỷu tay. Đứng nghiêng, tay tập ở phía xa điểm buộc.","Kẹp một chiếc khăn cuộn giữa khuỷu tay và sườn, khuỷu tay gập 90°.","Xoay cẳng tay ra ngoài, vai và thân đứng yên.","Trả về chậm 3 giây. Xong hai bên là 1 set."],
  f: "Mỏi sâu ở phía sau vai, không căng ở cổ.",
  e: [["Xoay cả người theo","Siết bụng, dùng dây nhẹ hơn"],["Khuỷu tay rời sườn","Kẹp khăn để kiểm tra"],["Dây quá nặng","Phải làm được 15 rep êm"]],
  t: "Bài này luôn nhẹ, còn sức 3–4 rep là đủ. Có thể tập cả hai bên, nhưng tay cầm vợt cần nhất.",
  r: "Xoay vai ngoài với cáp nhẹ"
 },
 pal:{
  n: "Đẩy cáp chống xoay",
  vi: "Pallof press",
  m: "Cơ bụng chéo, bụng sâu",
  a: ["cable-pallof-press-start","Tay cầm sát ngực"],
  b: ["cable-pallof-press-peak","Đẩy thẳng ra trước"],
  s: ["Ròng rọc ngang ngực. Đứng nghiêng cạnh máy, chân rộng bằng vai, gối hơi cong.","Hai tay giữ tay cầm sát ngực, bước ra xa cho cáp căng.","Đẩy thẳng tay ra trước, giữ 2 giây, không để cáp kéo xoay người.","Thu về chậm. Xong hai bên là 1 set."],
  f: "Bụng và hai bên sườn gồng để chống xoay.",
  e: [["Người bị kéo xoay về phía máy","Giảm tạ"],["Nín thở","Thở ra khi đẩy"],["Ưỡn lưng","Siết mông và bụng"]],
  t: "Lực đánh bóng truyền từ chân qua hông và thân lên tay. Thân vững thì tay đỡ phải gồng.",
  r: "Plank nghiêng, 20–30 giây mỗi bên"
 },
 wri:{
  n: "Hạ cổ tay chậm",
  vi: "Giảm nguy cơ đau khuỷu tay",
  m: "Cơ duỗi cẳng tay",
  a: ["db-reverse-wrist-curl-start","Hạ cổ tay xuống"],
  b: ["db-reverse-wrist-curl-peak","Nâng cổ tay lên"],
  s: ["Ngồi, cẳng tay tựa lên đùi, lòng bàn tay úp, cổ tay thò ra trước gối.","Cầm tạ 1–3 kg.","Nâng cổ tay lên, có thể dùng tay kia đỡ phụ.","Hạ xuống thật chậm, 4 giây."],
  f: "Mỏi nhẹ ở mặt trên cẳng tay.",
  e: [["Tạ quá nặng","Bắt đầu 1–2 kg"],["Hạ nhanh","Đếm đủ 4 giây"],["Nắm tạ quá chặt","Chỉ nắm vừa đủ"]],
  t: "Phần hạ chậm là phần quan trọng nhất. Đang đau khuỷu tay thì hỏi bác sĩ hoặc người tập vật lý trị liệu trước.",
  r: "Dùng dây kháng lực, cùng động tác"
 },
 lun:{
  n: "Bước ngang hạ hông",
  vi: "Side lunge",
  m: "Mông, đùi trong, đùi trước",
  a: ["side-lunge-start","Đứng thẳng"],
  b: ["side-lunge-peak","Bước ngang, hạ hông"],
  s: ["Đứng thẳng, hai tay trước ngực.","Bước rộng sang ngang, mũi chân hướng thẳng.","Đẩy hông ra sau và hạ xuống, chân kia duỗi thẳng.","Đạp mạnh về vị trí đầu. Xong hai bên là 1 set."],
  f: "Mông chân bước làm việc, đùi trong chân kia căng ra.",
  e: [["Gối đổ vào trong","Đẩy gối theo hướng mũi chân"],["Nhấc gót","Bước ngắn hơn"],["Cúi gập lưng","Ngực hướng ra trước"]],
  t: "Không cần tạ. Làm gọn và nhanh khi đạp về, giống lúc trở lại giữa sân.",
  r: "Đi ngang với dây kháng lực quanh cổ chân"
 },
 thr:{
  n: "Ném bóng xoay người",
  vi: "Rotational throw",
  m: "Hông, cơ bụng chéo",
  a: ["medicine-ball-side-throw-start","Xoay lấy đà"],
  b: ["medicine-ball-side-throw-peak","Ném mạnh vào tường"],
  s: ["Đứng nghiêng cách tường 1,5–2 m, cầm bóng tạ 2–4 kg.","Xoay hông ra sau, dồn lực vào chân sau.","Đạp chân, xoay hông trước, tay theo sau, ném mạnh vào tường.","Bắt bóng, chỉnh lại tư thế rồi ném tiếp. Xong hai bên là 1 set."],
  f: "Lực đi từ chân lên hông rồi mới tới tay.",
  e: [["Ném bằng tay","Xoay hông trước"],["Ném liên tục khi đã mệt","Nghỉ đủ, rep nào cũng phải nhanh"],["Bóng quá nặng","Chọn bóng ném được thật nhanh"]],
  t: "Tập nhanh chứ không tập mệt. Chọn chỗ không có người đi qua.",
  r: "Kéo cáp xoay người, tạ nhẹ, làm nhanh"
 },
 knee:{
  n: "Nâng gối",
  vi: "Knee raise",
  m: "Cơ bụng, phần dưới",
  a: ["captains-chair-knee-raise-start","Chân thả thẳng"],
  b: ["captains-chair-knee-raise-peak","Cuộn hông, gối lên cao"],
  s: ["Cẳng tay tựa lên đệm, lưng áp vào ghế, vai hạ xuống xa tai.","Thở ra, nâng hai gối lên ngang hông rồi cuộn mông lên thêm một chút.","Dừng 1 giây ở trên.","Hạ chậm 2–3 giây, không để chân đung đưa.","Làm quá 15 rep dễ dàng thì duỗi chân thẳng hơn."],
  f: "Bụng dưới co cứng lúc cuộn mông lên. Chỉ mỏi đùi trước là chưa cuộn đủ.",
  e: [["Vung chân lấy đà","Dừng hẳn ở dưới rồi mới nâng"],["Chỉ nhấc đùi, mông đứng yên","Cuộn xương chậu về phía ngực"],["Ưỡn lưng khi hạ","Dừng sớm hơn, giữ bụng siết"]],
  t: "Tựa cẳng tay nên không mỏi bàn tay cầm vợt như treo xà.",
  r: "Nằm ngửa cuộn mông lên, hai tay để dọc thân"
 }
};
// Buổi: wm phút khởi động, x bài [mã, set, rep, giây nghỉ, phút], cm phút giãn cơ, cut bỏ khi trễ giờ ('-' là bớt 1 set)
// Thứ tự trong buổi: bài cần nhanh, bài nặng nhiều khớp, bài phụ, cơ nhỏ, cuối cùng luôn là bụng
const SS = {
 push:{n:'Ngực',vi:'Ngực, vai giữa, tay sau, bụng',w:['jj','wg'],wm:10,ramp:'Đẩy ngực: thanh không tạ 12 rep, 50% tạ 8 rep, 75% tạ 4 rep.',
  x:[['flat',3,'6–10',150,10],['inc',3,'8–12',120,8],['pec',2,'10–15',75,5],['lat',3,'12–20',60,7],['over',3,'10–15',75,6],['a_cable-crunch',3,'10–15',60,5]],
  c:['doorway','cross'],cm:4,cut:['pec','-lat','-over','-inc']},
 pull:{n:'Lưng',vi:'Lưng, vai sau, tay trước, bụng',w:['jj','sp'],wm:9,ramp:'Kéo xô tay rộng: 50% tạ 10 rep, 75% tạ 5 rep.',
  x:[['wpd',3,'6–10',150,10],['row',3,'8–12',120,9],['rev',3,'12–20',60,6],['icurl',3,'8–12',75,7],['xr',2,'15',45,4],['knee',3,'8–15',60,5]],
  c:['latst','wrist'],cm:4,cut:['xr','-icurl','-rev','-row']},
 light:{n:'Chân nhẹ',vi:'Giữ sức cho tennis chiều nay',w:['swf','sws','sq'],wm:9,ramp:'Leg press: 50% tạ 10 rep, 75% tạ 5 rep.',
  x:[['thr',3,'5 mỗi bên',60,5],['lp',2,'8–12',120,7],['cur',2,'8–12',90,5],['lun',2,'8 mỗi bên',60,5],['calf',3,'8–15',75,6],['wri',2,'12–15',45,4],['pal',3,'8–10 mỗi bên',45,6]],
  c:['quad','hams','hipf'],cm:6,cut:['wri','-calf','-thr','lun']},
 mix:{n:'Vai, tay',vi:'Vai, tay, thêm lưng xô, bụng',w:['jj','er','sp'],wm:9,ramp:'Đẩy vai: 50% tạ 10 rep, 75% tạ 5 rep.',
  x:[['ohp',3,'8–12',120,9],['cpd',3,'8–12',120,9],['lat',3,'12–20',60,7],['a_face-pull',3,'12–20',60,5],['ham',2,'8–12',60,5],['push',2,'10–15',75,4],['a_cable-crunch',3,'10–15',60,5]],
  c:['cross','latst'],cm:4,cut:['-lat','-a_face-pull','-ohp','push','ham']},
 gop:{n:'Ngực và lưng',vi:'Ngực, lưng, vai giữa, bụng',w:['jj','wg'],wm:9,ramp:'Đẩy ngực: thanh không tạ 12 rep, 60% tạ 6 rep. Kéo xô: 60% tạ 8 rep.',
  x:[['flat',3,'6–10',150,10],['wpd',3,'6–10',150,10],['inc',3,'8–12',120,8],['row',2,'8–12',120,6],['lat',2,'12–20',60,5],['pal',3,'8–10 mỗi bên',45,6]],
  c:['doorway','latst'],cm:4,cut:['lat','-inc','-wpd','-flat']},
 heavy:{n:'Chân nặng',vi:'Đùi, mông, bắp chân, bụng',w:['swf','sws','sq'],wm:10,ramp:'Leg press: 40% tạ 10 rep, 60% tạ 6 rep, 80% tạ 3 rep.',
  x:[['lp',3,'6–10',150,11],['rdl',3,'6–10',150,10],['ext',2,'10–15',90,5],['cur',2,'8–12',90,5],['calf',3,'8–15',75,6],['knee',3,'8–15',60,5]],
  c:['quad','hams','calfst'],cm:5,cut:['ext','-calf','-rdl','-cur']}
};
// Bụng luôn đứng cuối buổi
const BUNG=['abs','a_cable-crunch','knee','pal'];
// Bài nặng dùng nhiều khớp, luôn làm trước bài phụ
const CHINH=['flat','inc','ohp','wpd','cpd','row','lp','rdl'];
// Mỗi set tính cho cơ nào: 1 là cơ chính, 0,5 là cơ phụ (cách đếm của Pelland 2025)
const NHOM={flat:{nguc:1,vt:.5,ts:.5},inc:{nguc:1,vt:.5,ts:.5},pec:{nguc:1},ohp:{vt:1,vg:.5,ts:.5},lat:{vg:1},push:{ts:1},over:{ts:1},
 wpd:{xo:1,lg:.5,tt:.5,ct:.5},cpd:{xo:1,lg:.5,tt:.5,ct:.5},row:{lg:1,xo:.5,vs:.5,tt:.5,ct:.5},kel:{lg:1},rev:{vs:1,lg:.5,cx:.5},'a_face-pull':{vs:1,lg:.5,cx:.5},icurl:{tt:1},ham:{tt:1,ct:.5},wri:{ct:1},xr:{cx:1},
 lp:{dt:1,mg:.5,dtr:.5},ext:{dt:1},cur:{ds:1},rdl:{ds:1,mg:1,ld:1,dtr:.5,ct:.5},lun:{mg:1,dtr:1,dt:.5},calf:{bc:1},'a_back-extension':{ld:1,mg:.5,ds:.5},
 abs:{bt:1},'a_cable-crunch':{bt:1},knee:{bt:1},pal:{bn:1},thr:{bn:1},
 'a_hip-thrust':{mg:1,ds:.5},'a_glute-bridge':{mg:1,ds:.5},'a_close-grip-bench-press':{ts:1,nguc:.5},'a_diamond-push-ups':{ts:1,nguc:.5},'a_side-plank':{bn:1},'a_suitcase-carry':{bn:1,ct:.5},'a_bird-dog':{bn:.5,ld:.5},'a_single-leg-rdl':{ds:1,mg:1,ld:.5,ct:.5},'a_plank':{bt:.5,bn:.5},'a_dead-bug':{bt:.5,bn:.5}};
// Nhóm cơ: [tên, set tối thiểu mỗi tuần, set nhiều nhất còn đáng công, mã cơ trên mô hình 3D]
const MUC={nguc:['Ngực',6,14,'nguc_giua nguc_tren nguc_duoi'],xo:['Lưng xô',6,14,'xo tron_lon'],lg:['Lưng giữa, cầu vai',6,14,'thang_giua thang_duoi tram'],vt:['Vai trước',4,10,'delta_truoc'],vg:['Vai giữa',6,14,'delta_giua'],vs:['Vai sau',5,12,'delta_sau'],cx:['Cơ xoay vai',1.5,8,'duoi_gai tron_be'],tt:['Tay trước',5,14,'nhidau_dai nhidau_ngan canh_tay'],ts:['Tay sau',5,14,'bada_dai bada_ngoai bada_trong'],ct:['Cẳng tay',3,12,'duoi_co_tay canh_tay_quay gap_co_tay'],
 bt:['Bụng trước (6 múi)',6,16,'thang_bung'],bn:['Bụng chéo, chống xoay',3,10,'cheo_ngoai'],ld:['Lưng dưới',3,8,'dung_song'],mg:['Mông',5,12,'mong_lon mong_nho cang_mac'],dt:['Đùi trước',5,12,'thang_dui rong_ngoai rong_trong'],ds:['Đùi sau',5,12,'dui_sau_dai ban_gan ban_mac'],dtr:['Đùi trong',3,8,'khep_dai khep_lon thon'],bc:['Bắp chân',5,12,'chan_trong chan_ngoai dep']};
const W = {
 jj:['Bật nhảy tay chân','45 giây × 2, làm nóng người',['jumping-jacks-start','jumping-jacks-peak']],
 er:['Xoay vai ngoài với dây','15 rep mỗi bên, khuỷu tay kẹp sát sườn, xoay từ trong ra ngoài',['band-shoulder-external-rotation-peak','band-shoulder-external-rotation-start']],
 wg:['Bước dài, xoay ngực','4 lần mỗi bên, tay với lên trần',['worlds-greatest-stretch-start','worlds-greatest-stretch-peak']],
 hk:['Chạy nhẹ rồi nâng cao gối','2 phút: chạy quanh sân, cuối cùng nâng gối 20 giây × 2',['high-knees-main']],
 wl:['Bước chùng chân','8 bước mỗi chân, lưng thẳng',['walking-lunge-start','walking-lunge-peak']],
 bw:['Bước ngang','10 bước mỗi hướng × 2, có dây hoặc không',['banded-lateral-walk-start','banded-lateral-walk-peak']],
 sp:['Treo xà, kéo bả vai','8–10 rep, tay thẳng, chỉ hạ vai xuống xa tai',['scapular-pull-ups-start','scapular-pull-ups-peak']],
 swf:['Đá chân trước sau','12 rep mỗi chân, vịn tay cho vững',['leg-swing-front-to-back-start','leg-swing-front-to-back-peak']],
 sws:['Đá chân sang ngang','12 rep mỗi chân',['lateral-leg-swing-start','lateral-leg-swing-peak']],
 sq:['Squat không tạ','15 rep, xuống chậm',['bodyweight-squat-start','bodyweight-squat-peak']]
};
const C = {
 doorway:['Mở ngực ở khung cửa','Cẳng tay tì hai bên khung cửa, bước tới. 30 giây × 2','doorway-chest-stretch-main'],
 cross:['Kéo tay ngang ngực','30 giây mỗi bên','cross-body-shoulder-stretch-main'],
 latst:['Quỳ kéo giãn lưng','Tay tì lên ghế, hạ ngực xuống. 30 giây × 2','bench-lat-stretch-main'],
 wrist:['Giãn cổ tay','Quỳ, chống tay, ngả nhẹ. 30 giây','kneeling-wrist-stretch-main'],
 quad:['Giãn đùi trước','30 giây mỗi chân','standing-quad-stretch-main'],
 hams:['Giãn đùi sau với tường','40 giây mỗi chân','wall-hamstring-stretch-main'],
 hipf:['Giãn gập hông','30 giây mỗi chân, siết mông','kneeling-hip-flexor-stretch-main'],
 add:['Giãn đùi trong','30 giây mỗi bên','standing-adductor-stretch-main'],
 glu:['Giãn mông, ngồi ghế','30 giây mỗi bên, lưng thẳng','bench-figure-4-glute-stretch-main'],
 calfst:['Giãn bắp chân','Chân sau thẳng, gót chạm sàn. 30 giây mỗi chân','standing-calf-stretch-main']
};
// Khung giờ ăn theo kiểu ngày. Món và khẩu phần nằm trong plan.js
const MEALS={
 c:[['7h15','sang','Trước gym gần 2 tiếng. Nặng bụng thì ăn một nửa, nửa kia ăn sau gym'],['10h15','ga','Ngay sau gym'],['12h30','trua'],['16h30','khoai'],['18h–20h','san'],['20h30','toi'],['22h15','dem','Không hợp sữa thì đổi sang sữa chua']],
 s:[['6h15','som','Ăn nhẹ, ra sân không bị xóc bụng'],['7h–9h','san'],['9h30','sang','Ăn trong vòng 1 tiếng sau trận'],['12h30','trua'],['16h30','ga','Ngay sau gym'],['18h30','toi','Sau gym'],['21h','dem']],
 h:[['6h15','som','Ăn nhẹ, ra sân không bị xóc bụng'],['7h–9h','san'],['9h30','sang','Ăn trong vòng 1 tiếng sau trận'],['12h30','trua'],['14h30','ga'],['16h30','khoai'],['18h–20h','san'],['20h30','toi'],['22h','dem']],
 n:[['7h15','sang'],['10h15','ga'],['12h30','trua3'],['18h30','toi3'],['21h30','dem']]};
// Trước trận và sau trận tennis
const PRE=['hk','swf','sws','wl','wg','bw','er'], POST=['calfst','quad','hipf','add','glu','cross','doorway','wrist'];
// Clip động tác trong dong/: cắt từ video mẫu, riêng CLIPAI lấy từ github.com/namnq/workout-free-videos (CC0)
const DONG='flat inc ohp pec lat push over wpd cpd row kel rev icurl ham lp ext cur calf abs rdl xr wri lun'.split(' '),CLIPAI=['xr','wri','lun'];
// Set làm nóng: [phần của tạ chính, rep]. 0 = thanh không tạ
const NONG={push:{flat:[[0,12],[.5,8],[.75,4]]},pull:{wpd:[[.5,10],[.75,5]]},light:{lp:[[.5,10],[.75,5]]},heavy:{lp:[[.4,10],[.6,6],[.8,3]],rdl:[[.6,6]]},mix:{ohp:[[.5,10],[.75,5]]},gop:{flat:[[0,12],[.6,6]],wpd:[[.6,8]]}};
// Mỗi bài giúp gì khi chơi tennis và các môn dùng vợt
const GIUP={"flat":"Lực đẩy tới cho cú thuận tay và bắt vô lê.","inc":"Đẩy tay lên cao, dùng khi giao bóng.","ohp":"Sức vai khi với bóng cao. Giữ nhẹ vì giao bóng đã dùng vai nhiều.","lat":"Vai khoẻ để đưa vợt lên nhiều giờ không mỏi.","push":"Duỗi nhanh khuỷu tay ở cuối cú giao bóng.","xr":"Hãm cánh tay sau cú giao bóng, bảo vệ khớp vai. Bài đáng giá nhất cho người chơi vợt.","pal":"Giữ thân vững để lực từ chân truyền hết lên vợt.","wpd":"Kéo vợt từ trên cao xuống, tạo lực giao bóng và đập bóng.","cpd":"Kéo tay về gần thân, giúp giao bóng và trái tay.","row":"Kéo vai ra sau cho cú trái tay, cân lại phần ngực.","rev":"Hãm tay sau cú thuận tay, cân bằng vai trước.","icurl":"Giữ khuỷu tay ổn định khi bóng nặng.","wri":"Cẳng tay chịu rung tốt hơn, giảm nguy cơ đau khuỷu tay.","knee":"Bụng khoẻ giúp gập thân khi giao bóng và bứt tốc.","abs":"Gập thân mạnh khi giao bóng, đỡ mỏi lưng.","lp":"Lực đạp đất, gốc của mọi cú đánh.","cur":"Hãm người khi dừng gấp, giảm nguy cơ căng đùi sau.","ext":"Giữ gối vững khi hạ thấp người đón bóng.","calf":"Bật nhón chân trước mỗi cú đánh, chạy nhanh hơn.","lun":"Bước ngang cứu bóng rồi đạp về giữa sân.","thr":"Xoay hông tạo lực cho cú thuận và trái tay.","rdl":"Mông và đùi sau khoẻ để tăng tốc, bật nhảy.","pec":"Ngực khoẻ hơn cho cú thuận tay, khớp vai ít phải gánh.","over":"Tay sau khoẻ khi tay ở trên cao, đúng tư thế lúc giao bóng.","ham":"Cẳng tay và khuỷu cứng cáp khi bóng nặng.","kel":"Giữ bả vai vững khi giao bóng.","a_face-pull":"Hãm cánh tay sau cú giao và cú thuận, giữ khớp vai cân bằng.","a_cable-crunch":"Gập thân mạnh khi giao bóng, giảm nguy cơ căng cơ bụng."};
window.KD=W;
