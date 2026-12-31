// Vai trò của từng cơ trong các bài tạ. co: cơ chính (từ .75) và cơ phụ; on: cơ giữ khớp; doi: cơ làm ngược lại (nhóm đối kháng)
// '<' là chỉ bên trái, '>' là chỉ bên phải. Đã đối chiếu với bảng vai trò cơ của "Anatomy for PT" (Nam Trần, VIFIT Active) ở các bài trùng nhau
(()=>{const T=window.DT3D,CHOP='duoi_gai tron_be tren_gai duoi_vai',BUNG='thang_bung cheo_ngoai cheo_trong',TUI='dui_sau_dai ban_gan ban_mac',NAM='gap_co_tay duoi_co_tay',
 ben=s=>s.split(' ').map(m=>/[<>]$/.test(m)||/^(thang_bung|cheo_|ngang_bung|dung_song|vuong_lung)/.test(m)?m:m+'<').join(' '),
 dat=(ks,on,doi,co)=>{for(const k of ks.split(' ')){const X=T[k];if(!X){console.warn('thieu bai',k);continue}const f=typeof co==='function'?co(X.co):co;if(f){X.co={...X.co};for(const m in f){if(f[m])X.co[m]=f[m];else delete X.co[m]}}const loc=s=>s?s.split(' ').filter(m=>!(m in X.co)):[];X.on=loc(on);X.doi=loc(doi)}};
 // đẩy ngang
 dat('flat db-bench-press smith-machine-bench-press close-grip-bench-press chest-press-machine day-dia day-doc-dia inc smith-machine-incline-bench-press incline-bench-press','tram thang_giua '+CHOP,'delta_sau xo nhidau_dai nhidau_ngan canh_tay');
 dat('cable-chest-press',BUNG+' mong_lon '+CHOP,'delta_sau xo nhidau_dai nhidau_ngan canh_tay',{thang_bung:0});
 dat('push-up diamond-push-ups',BUNG+' ngang_bung mong_lon '+CHOP,'delta_sau xo nhidau_dai nhidau_ngan canh_tay',{thang_bung:0});
 dat('pec','nhidau_dai nhidau_ngan '+CHOP,'delta_sau thang_giua tram');
 // đẩy lên cao
 dat('pike-push-ups ohp','thang_duoi duoi_gai tron_be duoi_vai '+BUNG,'xo tron_lon nhidau_dai nhidau_ngan canh_tay');
 dat('machine-shoulder-press seated-smith-machine-shoulder-press','thang_duoi duoi_gai tron_be duoi_vai','xo tron_lon nhidau_dai nhidau_ngan canh_tay');
 dat('landmine-press',ben('thang_duoi '+CHOP)+' '+BUNG+' mong_lon',ben('xo tron_lon nhidau_dai nhidau_ngan canh_tay'),{cheo_ngoai:0});
 // vai bên, vai sau
 dat('lateral-raise bodyweight-lateral-raise plate-loaded-lateral-raise','duoi_gai tron_be duoi_vai thang_giua thang_duoi','xo tron_lon nguc_duoi');
 dat('lat',ben('duoi_gai tron_be duoi_vai thang_giua thang_duoi'),ben('xo tron_lon nguc_duoi'));
 dat('rev machine-reverse-fly','tren_gai duoi_vai','nguc_giua nguc_tren nguc_duoi delta_truoc');
 dat('cable-reverse-fly band-pull-apart','tren_gai duoi_vai '+BUNG,'nguc_giua nguc_tren nguc_duoi delta_truoc');
 dat('face-pull','tren_gai '+BUNG,'nguc_giua nguc_tren nguc_duoi delta_truoc duoi_vai',{nhidau_dai:.4,nhidau_ngan:.4,canh_tay:.4});
 dat('xr',ben('tren_gai thang_giua tram'),ben('duoi_vai nguc_giua nguc_duoi xo tron_lon'));
 // tay sau, tay trước
 dat('push v-bar-tricep-pushdown','xo '+NAM+' '+BUNG,'nhidau_dai nhidau_ngan canh_tay canh_tay_quay');
 dat('over',NAM+' '+CHOP+' '+BUNG,'nhidau_dai nhidau_ngan canh_tay canh_tay_quay');
 dat('machine-triceps-extension',NAM,'nhidau_dai nhidau_ngan canh_tay canh_tay_quay');
 dat('ez-bar-lying-tricep-extension',NAM+' '+CHOP,'nhidau_dai nhidau_ngan canh_tay canh_tay_quay');
 dat('bicep-curl cable-curl ez-bar-curl hammer-curl db-reverse-curl','delta_truoc '+NAM+' dung_song '+BUNG,'bada_dai bada_ngoai bada_trong');
 dat('icurl machine-bicep-curl',NAM,'bada_dai bada_ngoai bada_trong');dat('ham',ben(NAM),ben('bada_dai bada_ngoai bada_trong'));dat('wri','','gap_co_tay<');
 // kéo từ trên xuống
 const KD='delta_truoc delta_giua bada_ngoai bada_trong',kd=c=>({thang_giua:.45,...(c.canh_tay_quay?{}:{canh_tay_quay:.4})});
 dat('wpd keo-dia reverse-grip-lat-pulldown cpd',CHOP+' gap_co_tay dung_song thang_bung',KD,kd);
 dat('pull-up neutral-grip-pull-ups assisted-pull-ups',CHOP+' gap_co_tay '+BUNG,KD,kd);
 dat('one-arm-lat-pulldown',ben(CHOP+' gap_co_tay')+' '+BUNG,ben(KD),{cheo_ngoai:0,'thang_giua<':.45,'tram<':.45,'canh_tay_quay<':.4});
 // kéo ngang
 const KN='delta_truoc nguc_giua nguc_duoi bada_ngoai bada_trong',kn={tron_lon:.5,canh_tay_quay:.35};
 dat('row banded-standing-row','tren_gai duoi_vai gap_co_tay dung_song '+BUNG,KN,kn);dat('chest-supported-machine-row chest-supported-db-row','tren_gai duoi_vai gap_co_tay',KN,kn);
 dat('t-bar-row','tren_gai duoi_vai gap_co_tay dung_song mong_lon '+TUI+' '+BUNG,KN,{...kn,dung_song:0});dat('inverted-row','tren_gai duoi_vai gap_co_tay dung_song mong_lon '+BUNG,KN,kn);
 dat('single-arm-db-row',ben('duoi_gai tren_gai duoi_vai gap_co_tay')+' dung_song '+BUNG,ben(KN),{'tron_lon<':.5,'canh_tay_quay<':.35,cheo_ngoai:0});
 dat('kel','duoi_gai tren_gai gap_co_tay','rang_truoc nguc_be');
 // chân trước, mông
 const VUNG='dung_song mong_nho mong_be dep '+BUNG;
 dat('lp',TUI+' '+BUNG,'that_lung_chau');dat('hack-squat',TUI+' mong_nho dep '+BUNG,'that_lung_chau');dat('smith-machine-squat bodyweight-squat',TUI+' '+VUNG,'that_lung_chau',{dung_song:0});
 dat('db-goblet-squat',TUI+' '+VUNG+' delta_truoc nhidau_dai nhidau_ngan','that_lung_chau',{thang_bung:0});
 dat('bulgarian-split-squat dumbbell-split-squat',ben(TUI+' mong_nho mong_be dep')+' dung_song '+BUNG+' gap_co_tay','that_lung_chau<',{'mong_nho<':0});
 dat('ext','gap_co_tay thang_bung',TUI+' dui_sau_ngan');dat('single-leg-extension','gap_co_tay thang_bung',ben(TUI+' dui_sau_ngan'));
 dat('lun',ben(TUI+' dep')+' dung_song '+BUNG,'that_lung_chau<');dat('cossack-squat','mong_nho dung_song dep '+BUNG,'that_lung_chau');dat('banded-lateral-walk','vuong_lung rong_ngoai rong_trong '+BUNG,'khep_dai khep_ngan khep_lon luoc thon',{rong_ngoai:0});
 // chân sau, lưng dưới
 const TU='thang_dui rong_ngoai rong_trong rong_giua';
 dat('cur','mong_lon '+BUNG,TU,{may:.35});dat('seated-leg-curl','gap_co_tay '+BUNG,TU,{thon:.4,may:.35});dat('ball-leg-curl','dung_song mong_nho '+BUNG,TU,{dung_song:0});
 dat('glute-bridge','mong_nho mong_be dung_song ngang_bung '+BUNG,'that_lung_chau thang_dui',{dung_song:0,ban_mac:.45});
 dat('hip-thrust','mong_nho mong_be rong_ngoai rong_trong rong_giua '+BUNG,'that_lung_chau thang_dui',{rong_ngoai:0,rong_trong:0,ban_gan:.45});
 dat('rdl dumbbell-romanian-deadlift smith-machine-rdl','xo gap_co_tay '+BUNG,'that_lung_chau thang_dui');dat('back-extension','cheo_ngoai cheo_trong mong_nho','thang_bung that_lung_chau');dat('superman','tram thang_duoi mong_nho','thang_bung that_lung_chau');
 // bắp chân
 dat('calf machine-calf-raise','mac chay_sau','chay_truoc duoi_ngon',{dep:.8});dat('single-leg-calf-raise','mac< chay_sau< mong_nho<','chay_truoc< duoi_ngon<',{'dep<':.8,'mong_nho<':0});dat('seated-calf-raise','mac chay_sau','chay_truoc duoi_ngon',{chay_sau:0});
 // bụng
 dat('abs machine-seated-crunch reverse-crunches','ngang_bung','dung_song');dat('cable-crunch','ngang_bung xo mong_lon gap_co_tay','dung_song');
 dat('plank','rang_truoc delta_truoc mong_lon thang_dui rong_ngoai rong_trong','dung_song',{mong_lon:0,rang_truoc:0});dat('side-plank','delta_giua< rang_truoc< tren_gai< duoi_gai< thang_bung dung_song','',{'delta_giua<':0});
 dat('dead-bug','delta_truoc thang_dui','dung_song');
 dat('knee','xo thang_duoi ngang_bung gap_co_tay','dung_song mong_lon',{that_lung_chau:.8,thang_dui:.5,cheo_trong:.5});dat('hanging-knee-raise','gap_co_tay xo duoi_gai thang_duoi ngang_bung','dung_song mong_lon',{that_lung_chau:.8,thang_dui:.5,cheo_trong:.5,gap_co_tay:0,xo:0});
 dat('pal','mong_lon mong_nho vuong_lung xo delta_truoc duoi_gai','',{mong_nho:0,vuong_lung:0});dat('russian-twist','dung_song ngang_bung thang_dui','');
 dat('thr','dung_song ngang_bung '+CHOP,'',{bada_ngoai:.4,bada_trong:.4});dat('medicine-ball-slam','ngang_bung mong_lon '+CHOP,'delta_truoc dung_song',{delta_truoc:0,mong_lon:0,tron_lon:.6,nguc_duoi:.4,that_lung_chau:.35});
 // Đoạn nào nặng nhất: [loại tải, khớp hoặc đoạn tay phải chống, lời nhắc]. Đường cong tính từ tư thế, lời nhắc viết theo đỉnh của đường cong đó.
 // Chỉ khai ở bài mà cơ học cho kết luận chắc: tạ tự do, cáp, dây hoặc chính cơ thể. Không khai: máy có đòn bẩy và bánh cam riêng (mỗi hãng một khác), kéo xô, hít xà, kéo cáp ngồi (vai và khuỷu cùng gánh, đỉnh của từng khớp khác nhau)
 const nang=(ks,...n)=>{for(const k of ks.split(' '))T[k].nang=n};
 const NGUC='Nặng nhất lúc tạ vừa rời ngực, khi cánh tay trên nằm ngang. Hạ chậm, đừng để tạ nảy trên ngực.';
 nang('flat db-bench-press smith-machine-bench-press close-grip-bench-press inc smith-machine-incline-bench-press incline-bench-press','ta','tay',NGUC);
 nang('push-up diamond-push-ups','ta','tay','Nặng nhất lúc người sát sàn. Xuống chậm, giữ thân thẳng, đừng nảy lên.');
 nang('ohp seated-smith-machine-shoulder-press','ta','tay','Nặng nhất lúc cánh tay trên nằm ngang, tạ ngang tầm đầu. Đừng ưỡn lưng để lướt qua đoạn này.');
 nang('landmine-press','bar','tay','Nặng nhất ở đoạn đầu, lúc tay còn sát vai. Đẩy bằng vai, đừng ngả người lấy đà.');
 nang('lateral-raise bodyweight-lateral-raise','ta','vai','Nặng nhất ở trên cùng, lúc tay ngang vai. Dừng một nhịp ở đó, đừng vung người.');nang('lat','cap','vai','Nặng ngay từ lúc tay mới rời thân. Tạ đơn thì ngược lại, nhẹ ở dưới và nặng ở trên, nên hai bài bù cho nhau.');
 nang('rev','ta','vai','Nặng nhất ở trên cùng, lúc hai tay dang ngang. Dừng một nhịp ở đó, đừng giật.');nang('face-pull','cap','vai','Nặng nhất ở đoạn cuối, lúc tay kéo gần tới mặt. Dừng một nhịp rồi mới thả.');nang('xr','day','xoayvai','Dây càng căng càng nặng, nên nặng nhất ở đoạn cuối. Xoay chậm, về cũng chậm.');
 nang('single-arm-db-row chest-supported-db-row t-bar-row','ta','tay','Nặng nhất ở cuối, lúc khuỷu đã kéo ra sau. Dừng một nhịp ở đó. Phải giật mới tới nơi là tạ đang nặng quá.');
 nang('banded-standing-row','day','tay','Dây càng căng càng nặng, nên nặng nhất ở cuối. Dừng một nhịp rồi về chậm.');
 nang('bicep-curl ez-bar-curl hammer-curl db-reverse-curl icurl','ta','khuyu','Nặng nhất lúc cẳng tay gần ngang sàn. Đừng vung người để lướt qua đoạn này.');nang('cable-curl','cap','khuyu','Nặng nhất ở nửa sau, lúc cẳng tay vuông góc với dây cáp. Ghim khuỷu sát thân, đừng ngả người.');
 nang('ham','ta','khuyu','Nặng nhất ở nửa đầu, lúc cẳng tay gần ngang sàn. Hạ chậm, đừng thả rơi tay ở đáy.');nang('wri','ta','cotay','Nặng nhất lúc bàn tay ngang với cẳng tay. Hạ xuống thật chậm.');
 nang('push v-bar-tricep-pushdown','cap','khuyu','Nặng nhất lúc cẳng tay còn ngang. Ghim khuỷu sát thân, đừng đè cả người xuống.');nang('over','cap','khuyu','Nặng nhất ở giữa đường. Giữ khuỷu đứng yên, đừng gập người đẩy theo.');nang('ez-bar-lying-tricep-extension','ta','khuyu','Nặng nhất ở nửa đầu, lúc cẳng tay còn gần ngang. Hạ chậm, thanh đang ở gần đầu.');
 nang('smith-machine-squat db-goblet-squat bodyweight-squat bulgarian-split-squat dumbbell-split-squat','dui','','Nặng nhất lúc xuống thấp nhất. Dừng rồi đứng lên, đừng nảy ở đáy.');nang('lun','dui','','Nặng nhất lúc hông xuống thấp nhất. Đạp mạnh cả bàn chân để về.');nang('lp hack-squat','xe','','Nặng nhất lúc gối gập sâu nhất. Đừng nảy ở đáy, đừng để mông rời đệm.');
 nang('rdl dumbbell-romanian-deadlift smith-machine-rdl','cui','','Nặng nhất lúc tạ xuống thấp nhất. Lưng phải phẳng nhất ở đúng đoạn này.');nang('back-extension','than','','Nặng nhất lúc thân nằm ngang. Lên tới khi người thẳng hàng là đủ, đừng ưỡn thêm.');nang('hip-thrust glute-bridge','cau','','Nặng gần như đều suốt đường đi. Lên hết, siết mông một nhịp rồi mới xuống.');
 nang('abs','than','','Nặng nhất lúc vai vừa rời sàn. Cuộn từ từ, đừng lấy tay kéo cổ.');nang('knee hanging-knee-raise','chan','','Nặng nhất lúc đùi ngang sàn. Đừng đung đưa lấy đà để qua đoạn này.');nang('pal','cap','than','Nặng nhất lúc tay duỗi hết ra trước. Giữ đúng ở đó, người không xoay.');
 nang('calf machine-calf-raise single-leg-calf-raise seated-calf-raise','got','','Nặng nhất lúc gót còn thấp. Dừng một nhịp ở đáy rồi mới nhón lên.');
 // bổ trợ cho môn dùng vợt
 dat('cable-woodchop','dung_song mong_nho mong_be '+CHOP,'');dat('cable-rotation','dung_song mong_be '+CHOP,'');
 dat('single-leg-rdl','mong_be< xo gap_co_tay chan_trong< dep< '+BUNG,'that_lung_chau< thang_dui<');dat('reverse-lunge',ben(TUI+' mong_nho mong_be dep')+' dung_song '+BUNG+' gap_co_tay','that_lung_chau<');
 dat('step-up',ben(TUI+' mong_be dep')+' dung_song '+BUNG+' gap_co_tay','that_lung_chau<');dat('suitcase-carry','mong_be> cang_mac> thang_giua< duoi_gai< thang_bung','');
 dat('bird-dog','mong_nho> mong_be> rang_truoc duoi_gai tren_gai duoi_vai<','thang_bung');
 nang('single-leg-rdl','cui','','Nặng nhất lúc tạ xuống thấp nhất. Lưng phẳng và hai bên hông ngang nhau ở đúng đoạn này.');
 for(const k in T)if(!/^[wc]_|^tuan/.test(k)&&!T[k].on)console.warn('chua co vai tro',k)})();
