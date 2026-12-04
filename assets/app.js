const DATA_URL = "./data/genshin_uid_802472241_data.json?v=46";
const STORAGE_KEY = "genshin_uid_802472241_done_v4";

const SET_META = {
  mh: { name: "4pc Thợ Săn Marechaussee", short: "4pc Thợ Săn", where: "Kết Cục Của Tội Lỗi (Fontaine)", icon: "https://enka.network/ui/UI_RelicIcon_15031_4.png" },
  gt: { name: "4pc Đoàn Kịch Hoàng Kim", short: "4pc Đoàn Kịch", where: "Kết Cục Của Tội Lỗi (Fontaine)", icon: "https://enka.network/ui/UI_RelicIcon_15032_4.png" },
  nw: { name: "4pc Tiếng Đêm Trong Rừng Vang", short: "4pc Tiếng Đêm", where: "Thành Cổ Rơi Vào Khúc Nhạc (Fontaine) / Tráp Thánh", icon: "https://enka.network/ui/UI_RelicIcon_15034_4.png" },
  esf: { name: "4pc Dấu Ấn Ngăn Cách", short: "4pc Dấu Ấn", where: "Sân Vườn Momiji (Inazuma) / Tráp Thánh", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/16879d66028f85addecf5a7208f6bffb.png" },
  gd: { name: "4pc Giấc Mộng Hoàng Kim", short: "4pc Giấc Mộng", where: "Tháp Hôn Thần (Sumeru) / Tráp Thánh", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/857d990ee0b5c27e926f5e3fc642f8ca.png" },
  dw: { name: "4pc Ký Ức Rừng Sâu", short: "4pc Rừng Sâu", where: "Tháp Hôn Thần (Sumeru) / Tráp Thánh", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/6e1a599dabaefe12d191547469d753cd.png" },
  no: { name: "4pc Nghi Thức Tông Thất Cổ", short: "4pc Tông Thất", where: "Tráp Thánh (Strongbox) / Liyue", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/bd80c45d24f484036927eda40339f730.png" },
  vv: { name: "4pc Bóng Hình Màu Xanh", short: "4pc Bóng Hình", where: "Vương Quốc Vô Tận (Mondstadt) / Tráp Thánh", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/79119f6a441fc37f39b08f225d63034b.png" },
  glad: { name: "4pc Giác Đấu Sĩ", short: "4pc Giác Đấu", where: "Tráp Thánh / Boss Thế Giới", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/f5a1fb5232b2985617002eac1bfea8e6.png" },
  silken: { name: "4pc Khúc Ca Trăng Lụa", short: "4pc Khúc Ca", where: "Frostladen Machinery (Nod-Krai)", icon: "https://enka.network/ui/UI_RelicIcon_15042_4.png" },
  dids: { name: "4pc Ảo Tưởng Vụn Vỡ (hoặc Giấc Mộng)", short: "4pc Ảo Tưởng", where: "Thorny Crown (Mondstadt) / Tráp Thánh", icon: "https://enka.network/ui/UI_RelicIcon_15046_4.png" },
  furnace: { name: "4pc Trái Tim Lửa Nung (tạm Tông Thất)", short: "4pc Lửa Nung", where: "Inverted Glacier (Snezhnaya) / Tráp Thánh", icon: "https://enka.network/ui/UI_RelicIcon_15048_4.png" },
  totm: { name: "4pc Thiên Nham Vững Chắc", short: "4pc Thiên Nham", where: "Kính Nham (Liyue) / Tráp Thánh", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/e52f0d8928f3982864ecc8ea13165ebf.png" },
  hp2: { name: "2pc Thiên Nham + 2pc Vầng Sáng (HP%)", short: "2+2 HP%", where: "Tráp Thánh Thiên Nham / Bí cảnh Sumeru", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/e52f0d8928f3982864ecc8ea13165ebf.png" },
};

// Unified per-character action dossier (synced with crawl 04/12/2026 09:39 — Furina Cát HP% ✓ 40.5k HP · Nhà Hát Kỳ 30 Màn 7 · Snezhnaya 44% · NLH C5)
const ACTIONS = [
  // Bucket 1: Do now in-game (0 Resin or quick swap / artifact mainstat fix)
  { id: "a_ning", bucket: "now", tag: "Nhà Hát", shortFix: "✓ Đã lấy lại Cát ATK% · Nâng Ly Nham +20 · Nón CR%", name: "Ningguang", swapFrom: null, swapNote: "✓ Đã trả Cát HP% cho Furina (2,501 ATK) · Quyển Thiên Không R2", fixTitle: "Nâng Ly Nham (+0 → +20) & đổi Nón → CR%", fixSub: "CR đang 14.7% / 169.7% CD", setKey: null },
  { id: "a_beidou", bucket: "now", tag: "Nhà Hát", shortFix: "✓ Đã Vua Biển · Đủ 5 TDV (Cát ER)", name: "Beidou", swapFrom: null, swapNote: "✓ Đã chuyển Vua Biển Hàng Hiệu Lv.80 R5 (1,559 ATK)", fixTitle: "✓ Đã gắn Vua Biển R5 · Lắp đủ 5 món TDV (Cát ER)", fixSub: "Đang mới 3 món TDV, 111% ER · Thêm 2 món đủ Cát ER trước hạn Nhà Hát 01/12", setKey: "esf" },
  { id: "a_fischl", bucket: "now", tag: "0 Nhựa", shortFix: "Đổi Nón STBK → Nón CR%", name: "Fischl", swapFrom: null, swapNote: "✓ Đã gắn Tuyệt Huyền R5 (224 EM · +48% ST Oz)", fixTitle: "Đổi Nón STBK → Nón CR% (đang 31.8% CR)", fixSub: "Giữ 2 Lôi 2 ATK tạm rồi farm dần 4pc Đoàn Kịch ở Fontaine", setKey: "gt" },
  { id: "a_kuki", bucket: "now", tag: "0 Nhựa", shortFix: "Đổi 3 món EM · Kéo Lv.90 (900+ EM)", name: "Kuki Shinobu", swapFrom: null, swapNote: "✓ Đã gắn Thiết Phong Kích R3 (EM lên 483)", fixTitle: "Đổi Cát ATK / Ly HP / Nón CR → 3 món EM", fixSub: "Kéo từ 483 → ~900+ EM & nâng Lv.80 → 90 tối ưu Nở Rộ", setKey: "gd" },
  { id: "a_raiden", bucket: "now", tag: "Ổn định", shortFix: "✓ Đã chốt (Bennett đã Kiếm Gỗ)", name: "Raiden Shogun", swapFrom: null, swapNote: "✓ Đã đổi Nón CR% (69.9/132.4 · 258.9% ER) & Bennett đã gắn Kiếm Gỗ", fixTitle: "✓ Đã hoàn thiện (Trấn Đoạn Thảo R1 · 69.9/132.4)", fixSub: "Sẵn sàng hoàn toàn cho cả La Hoàn & Ảo Cảnh", setKey: null },
  { id: "a_yae", bucket: "now", tag: "Ma Nữ ✓", shortFix: "✓ Đã đổi Nón CR% (75.1/209.4) · 4pc Ảo Tưởng", name: "Yae Miko", swapFrom: null, swapNote: "✓ Đã mở Ma Nữ & đổi Nón CR% (2,144 ATK · 75.1/209.4 · 191 EM) · Trấn Kagura R1", fixTitle: "✓ Đã đổi Nón CR% (75.1/209.4) · Farm 4pc Ảo Tưởng chung Mitya", fixSub: "✓ Đã chốt CRIT ổn định cho đòn Tinh-Siêu Dẫn +200% ATK · Còn farm 4pc Ảo Tưởng chung Mitya", setKey: "dids" },
  { id: "a_keqing", bucket: "now", tag: "Ổn định", shortFix: "✓ Đã trả Bàn Nham (70.1/231.4)", name: "Keqing", swapFrom: null, swapNote: "✓ Đã lắp lại Bàn Nham Kết Lục Lv.90 R1 (1,800 ATK · 70.1/231.4) & đưa Bến Tàu → Nilou", fixTitle: "✓ Đã trả Bàn Nham Kết Lục R1 (70.1% CR / 231.4% CD)", fixSub: "Hoàn tất 0 Nhựa · Sẵn sàng đi Nhà Hát & Tăng Cường", setKey: null },
  { id: "a_nilou", bucket: "now", tag: "0 Nhựa", shortFix: "✓ Bến Tàu Lv.70 (56.7k HP) · Kéo 90 & 2+2 HP%", name: "Nilou", swapFrom: null, swapNote: "✓ Đã kéo Kiếm Bến Tàu lên Lv.70 (56.7k HP) & chuyển Kiếm Gỗ → Bennett", fixTitle: "Nâng Kiếm Bến Tàu 70 → 90 (41.3% HP) · Đổi 2+2 HP%", fixSub: "HP 56.7k · Kéo nốt kiếm lên 90 + đổi 2pc+2pc HP% để chạm 68k+ HP", setKey: "hp2" },
  { id: "a_yelan", bucket: "now", tag: "Ổn định", shortFix: "✓ Đã chốt Tây Phong Lv.90 R5 (202% ER)", name: "Yelan", swapFrom: null, swapNote: "✓ Đã nâng Cung Tây Phong Lv.90 R5 (202.0% ER · 68.9/152.6)", fixTitle: "✓ Đã hoàn thiện Yelan (Tây Phong Lv.90 R5 · 202% ER)", fixSub: "Đã đạt trọn ngưỡng ER + Crit · Sẵn sàng mọi đội hình", setKey: null },
  { id: "a_gorou", bucket: "now", tag: "Nhà Hát", shortFix: "Bỏ cung 1★ · Lắp cung Nạp + Ly", name: "Gorou", swapFrom: null, swapNote: "Đang cầm Cung Săn Bắn 1★ Lv.1", fixTitle: "Lắp cung Nạp tạm & thêm Ly (đang 4 món)", fixSub: "Đủ đồ dự bị slot Nham cho Nhà Hát Giả Tưởng 7.2", setKey: null },
  { id: "a_aino", bucket: "now", tag: "0 Nhựa", shortFix: "Đổi Nón CR% nổ Tây Phong · Dừng farm", name: "Aino", swapFrom: null, swapNote: "✓ Đã Lv.80 C1 · 1/5/4 · Tây Phong Lv.90 R5 (40.0% CR · 191.6% ER · 464 EM)", fixTitle: "Đổi Nón STBK → Nón CR% (~60%+ nổ Tây Phong) · Dừng tốn nhựa", fixSub: "Chưa có đồng đội Nod-Krai 5★ · Giữ Lv.80 (1/5/4) đi Nhà Hát, tạm hoãn 4pc Khúc Ca (tùy chọn 4pc Giáo Quan)", setKey: null },
  { id: "a_ganyu", bucket: "now", tag: "Quickswap", shortFix: "✓ Lạc Hà 161% ER · Hoàn thiện 4pc Dấu Ấn", name: "Ganyu", swapFrom: null, swapNote: "✓ Đã đổi Lạc Hà Lv.90 R5 + 2pc Dấu Ấn (161.0% ER · 59.4/162.2 · 1,847 ATK)", fixTitle: "Thay 3pc Đoàn Hát còn lại (Cát/Ly/Nón) → đủ 4pc Dấu Ấn / Tông Thất", fixSub: "✓ Đã đạt 161.0% ER · Rất hợp cả Ayaka Đóng Băng lẫn đội 2 Băng Mitya + Yae + Diona C6 Ma Nữ", setKey: "esf" },
  { id: "a_diona", bucket: "now", tag: "Ma Nữ ✓", shortFix: "✓ Đã Ma Nữ · Đổi 4pc Thiên Nham / Tông Thất", name: "Diona", swapFrom: null, swapNote: "✓ Đã mở Ma Nữ (+3 Trảo Băng · +40% ST Tinh-Siêu Dẫn · +200 EM) · Cung Tế Lễ R3 · 24.4k HP · 199.8% ER", fixTitle: "Thay 2pc Thiếu Nữ (Hoa/Lông) → đủ 4pc Thiên Nham hoặc 4pc Tông Thất", fixSub: "Trảo Băng Ma Nữ tự bắn mỗi 3.5s ngoài sân kích 4pc Thiên Nham liên tục & kích 2 Ma Nữ cùng Yae Miko", setKey: "totm" },

  // Bucket 2: Farm in unlocked regions (Fontaine 64%, Inazuma 100%, Sumeru 100%)
  { id: "a_furina", bucket: "farm", tag: "Fontaine", shortFix: "✓ Cát HP% (40.5k HP) · Mượn Lông Candace · Chờ Narwhal Q10", name: "Furina", swapFrom: null, swapNote: "✓ Đã lấy lại Cát HP% (40,538 HP · 53.0/161.2 · 4pc Thiên Nham) · ✓ Đủ Sách Q10 (4/10/9)", fixTitle: "Mượn Lông Thiên Nham của Candace (12.8 CR/17.1 CD) · Chờ Narwhal chốt Q10", fixSub: "Giữ 4pc Thiên Nham dùng luôn · Nhựa ưu tiên 4pc Ảo Tưởng cho Mitya + Yae trước Đoàn Kịch", setKey: "gt" },
  { id: "a_neuv", bucket: "farm", tag: "Fontaine", shortFix: "✓ Đã chốt 4pc Thợ Săn (62.9/224.8)", name: "Neuvillette", swapFrom: null, swapNote: "✓ Đã sang 4pc Thợ Săn + Ly ST Thủy (34.1k HP · 62.9/224.8 = 98.9% CR thực)", fixTitle: "✓ Đã chốt 4pc Thợ Săn Marechaussee + Ly ST Thủy (98.9% CR thực)", fixSub: "34.1k HP · 62.9% CR (+36% Thợ Săn = 98.9% CR) / 224.8% CD · Chốt rất đẹp, chuyển nhựa sang 4pc Đoàn Kịch cho Furina", setKey: "mh" },
  { id: "a_chiori", bucket: "farm", tag: "Inazuma", shortFix: "✓ Ly Nham +20 (46.6%) · Nâng E 6→8–9", name: "Chiori", swapFrom: null, swapNote: "✓ Đã lên Ly ST Nham +20 (46.6%) · Cát DEF% chuẩn (2,163 DEF · 60.2/71.0)", fixTitle: "Nâng E từ 6 → 8–9 · Thêm substat STBK (71% → 120%+)", fixSub: "Sách Ánh Sáng (Inazuma T4/T7) + tìm mảnh Đoàn Kịch nhiều STBK", setKey: "gt" },
  { id: "a_jean", bucket: "farm", tag: "Tráp TDV", shortFix: "Nâng Ống Đồng 90 · Ly ATK +20 · VV", name: "Jean", swapFrom: null, swapNote: "✓ Đã nhận Ống Đồng Lv.50 R2 (189.3% ER) · Trả Tây Phong R5 cho Layla", fixTitle: "Nâng Ống Đồng 50 → 90 · Ly ATK +20 · Ép 4pc Bóng Hình", fixSub: "Hoàn thiện bộ 4pc VV trừ 40% kháng & lên Ống Đồng đủ Nạp >200%", setKey: "vv" },
  { id: "a_venti", bucket: "farm", tag: "Cường hóa", shortFix: "Nâng 4 món TDV +0 → +20", name: "Venti", swapFrom: null, swapNote: "Giữ Trấn Tiếng Thở Dài Vô Tận R1 (196.6% ER)", fixTitle: "4 món TDV trên HoYoLAB vẫn ở +0", fixSub: "Nâng Lông/Cát EM/Ly Phong/Nón lên +20 (đã đủ 4pc Bóng Hình)", setKey: "vv" },
  { id: "a_navia", bucket: "farm", tag: "Tối ưu", shortFix: "✓ 6/10/10 · 75.3/153.7 CR · Tráp 4pc Tiếng Đêm", name: "Navia", swapFrom: null, swapNote: "✓ Đã đổi Nón CR% (75.3% CR / 153.7% CD · 1,989 ATK · 142.7% ER · 6/10/10)", fixTitle: "Ép Tráp 4pc Tiếng Đêm & giữ Nón CR%/CD khi nâng cấp", fixSub: "✓ Đã kéo CR từ 56.7% → 75.3% (ổn định phát bắn E) — dài hạn ép Tráp 4pc Tiếng Đêm", setKey: "nw" },

  // Bucket 3: Snezhnaya unlocked (27%, 76 Iceculus) — start farming!
  { id: "a_mitya", bucket: "later", tag: "Snezhnaya", shortFix: "✓ 8/8/8 · Ly EM +20 (675 EM) · 4pc Ảo Tưởng", name: "Mitya", swapFrom: null, swapNote: "✓ Đã lên 8/8/8 · Ly EM +20 (675 EM · 74.6/238.7 · 1,368 ATK) · Trấn Lv.90 · 2pc Giấc Mộng + 2pc Đoàn Hát", fixTitle: "Farm 4pc Ảo Tưởng & kéo thiên phú 8/8/8 → 9–10", fixSub: "✓ Đã lên Q8 & nâng Ly EM +20 (516 → 675 EM · CR 67.2% → 74.6%) · Còn farm 4pc Ảo Tưởng chung Yae (Ma Nữ)", setKey: "dids" },
  { id: "a_valeriy", bucket: "later", tag: "Snezhnaya", shortFix: "✓ Lv.20 · Đeo Isshin 80 · Sau Mitya", name: "Valeriy", swapFrom: null, swapNote: "✓ Đã lên Lv.20 C3 (+100 EM từ C2) · Đã gắn Isshin Lv.80 R1 (693 ATK)", fixTitle: "Build gọn Lv.70/80 (sau Mitya 90) · E6–8 · Full ATK%", fixSub: "C3 đã mở C2 +100 EM & khiên giữ nhịp Mitya; trần thật nằm ở C6 nên ưu tiên Mitya & Yae trước", setKey: "furnace" },
  { id: "a_alyosha", bucket: "later", tag: "Snezhnaya", shortFix: "✓ Đeo Mũi Nhọn 70 · Kéo Lv / Xương Sống", name: "Alyosha", swapFrom: null, swapNote: "✓ Đã gắn Mũi Nhọn Của Gió Lv.70 R5 (550 ATK) · Hoặc lấy Xương Sống 5★ Lv.90 đang rảnh", fixTitle: "Kéo Lv.1 → 80 · Nâng E > Q · Dùng Mũi Nhọn R5 hoặc Xương Sống 90", fixSub: "Healer + Buff ATK team Tinh-Siêu Dẫn · Cân nhắc chuyển Xương Sống 5★ (Yaoyao vừa trả)", setKey: "no" },
];

const CHAR_GUIDES = {
  Ningguang: {
    mainStats: "Cát ATK% · Ly ST Nham · Nón CR%",
    targets: "Mục tiêu: ≥60% CR · Ly Nham Lv.20 · Giữ 2 Giác Đấu + 2 Phiến Đá",
    steps: [
      "Nâng ngay Ly Tăng ST Nguyên Tố Nham từ Lv.0 lên Lv.20.",
      "Đổi Nón STBK hiện tại sang Nón Tỷ Lệ Bạo Kích (hiện CR mới 14.7%).",
      "Giữ nguyên Quyển Thiên Không Lv.90 R2 (2,501 ATK) để sẵn sàng đi Nhà Hát Màn 8.",
    ],
  },
  Beidou: {
    mainStats: "Cát ER% · Ly ST Lôi · Nón CR%",
    targets: "Mục tiêu: 160–180% ER · 60% CR / 120% CD",
    steps: [
      "✓ Đã gắn Vua Biển Hàng Hiệu Lv.80 R5 (ATK nhảy 486 → 1,559).",
      "Lắp đủ 5 món TDV (hiện mới đeo 3 món), ưu tiên bộ 4pc Dấu Ấn Ngăn Cách.",
      "Dùng Cát Hiệu Quả Nạp (ER) để kéo từ 111.0% lên 160–180% giúp xoay Nộ đều trong Nhà Hát.",
    ],
  },
  Fischl: {
    mainStats: "Cát ATK%/EM · Ly ST Lôi · Nón CR%",
    targets: "Mục tiêu: 60%+ CR / 130%+ CD · 4pc Đoàn Kịch Hoàng Kim",
    steps: [
      "Giữ nguyên Tuyệt Huyền Lv.90 R5 (+224 EM & +48% sát thương Oz).",
      "Đổi Nón STBK sang Nón Tỷ Lệ Bạo Kích (CR đang 31.8% quá thấp).",
      "Farm dần bộ 4pc Đoàn Kịch Hoàng Kim chung bí cảnh với Neuvillette tại Fontaine.",
    ],
  },
  Chevreuse: {
    mainStats: "Cát HP% · Ly HP% · Nón HP%",
    targets: "Mục tiêu: Chạm mốc 40,000 HP (+40% ATK toàn đội Quá Tải) · ~140% ER",
    steps: [
      "Giữ Hắc Anh Thương R5 (+46.9% HP).",
      "Cát HP% +20 cũ vừa chuyển sang Furina nên HP tụt còn 21.6k — thay Cát ER +0, Ly ST Hỏa & Nón CR sang 3 món HP%.",
      "Nâng Chevreuse lên Lv.80 và dùng dần 4pc Tông Thất Cổ (hoặc mix 2pc HP để chạm 40k HP trước).",
    ],
  },
  "Kuki Shinobu": {
    mainStats: "Cát EM · Ly EM · Nón EM",
    targets: "Mục tiêu: ~900+ EM · Nâng Lv.80 → Lv.90 (tăng thẳng ~30% sát thương Nở Rộ)",
    steps: [
      "Giữ Thiết Phong Kích Lv.90 R3 (+165 EM).",
      "Đổi toàn bộ Cát ATK% / Ly HP% / Nón CR% sang 3 món Tinh Thông Nguyên Tố (EM đang mới 483).",
      "Nâng cấp nhân vật lên Lv.90 vì sát thương Nở Rộ phụ thuộc trực tiếp vào Level và EM.",
    ],
  },
  "Raiden Shogun": {
    mainStats: "Cát ER% · Ly ST Lôi · Nón CR%",
    targets: "✓ Đã chốt đẹp: 69.9% CR / 132.4% CD · 258.9% ER · Clear Boss 1 trong 56s",
    steps: [
      "✓ Đã đổi sang Nón CR% 31.1% và Bennett đã chuyển sang Kiếm Gỗ (565 Base ATK).",
      "Giữ nguyên Trấn Đoạn Thảo Trường Đao R1 (258.9% ER ngoài trận rất đẹp).",
    ],
  },
  "Yae Miko": {
    mainStats: "Cát ATK% · Ly ATK% (Tinh-Siêu Dẫn) hoặc ST Lôi (Tăng Cường/Hyper) · Nón CR%",
    targets: "✓ Đã mở Ma Nữ (Edict of Cleansing) · Mục tiêu: ~75%+ CR / ~190–205% CD (90%+ CR với 4pc Ảo Tưởng) · ≥2,200 ATK",
    steps: [
      "✓ Đã hoàn thành quest Chỉ Dụ Của Ma Nữ (Edict of Cleansing): trụ Sesshou Sakura 14s → 24s, Q không phá trụ, kích Siêu Dẫn/Tinh-Siêu Dẫn cộng +80% ATK (CD 2.5s) và trong Polestar Field nổ thêm +200% ATK Sát Thương Tinh-Siêu Dẫn (CRIT được).",
      "✓ Đã đổi Nón STBK 62.2% → Nón CR% (51.0/252.2 → 75.1/209.4 · 2,144 ATK) giúp ổn định bạo kích cho đòn +200% ATK.",
      "Đi đội Tinh-Siêu Dẫn với Mitya: farm chung 4pc Ảo Tưởng Vụn Vỡ (Thorny Crown — Mondstadt, +ATK%, +ST Tinh-Siêu Dẫn, +16% CR) & cân nhắc Ly ATK% (vì ST Tinh-Siêu Dẫn không ăn %ST Lôi hay 4pc Đoàn Kịch).",
      "Cung Mệnh sau nâng cấp (nếu roll thêm): C1 +50% DMG Lôi/Tinh-Siêu Dẫn toàn đội 10s; C2 +60/90/120/200 EM; C4 hồi 8 Năng lượng/5s & +100% Burst DMG; C6 +200% CRIT DMG Tinh-Siêu Dẫn.",
    ],
  },
  Keqing: {
    mainStats: "Cát ATK% · Ly ST Lôi · Nón STBK",
    targets: "✓ Đã chốt: Bàn Nham Kết Lục Lv.90 R1 (70.1% CR / 231.4% CD · 1,800 ATK)",
    steps: [
      "✓ Đã lắp lại Bàn Nham Kết Lục Lv.90 R1 (CR nhảy 26.0% → 70.1%) & chuyển Kiếm Bến Tàu sang Nilou.",
      "Giữ bộ 2pc Giác Đấu + 2pc Như Sấm (tùy chọn farm/ép Tráp 4pc Như Sấm về sau nếu muốn dùng lâu dài).",
    ],
  },
  Furina: {
    mainStats: "Cát HP% (hoặc ER% khi đi 1 Thủy) · Ly HP% · Nón STBK/CR%",
    targets: "✓ Đã Lv.90 · 4/10/9 (E10 · đủ sách Q10) · Răng Nanh R5 (37,415 HP · 59.2/185.2 · 157.6% ER) · Mục tiêu: Narwhal Q10 & 4pc Đoàn Kịch",
    steps: [
      "✓ Đã nâng Furina lên Lv.90, vương miện E10 (4/10/9) và tráo Lông Thiên Nham từ Thoma (46.4% → 59.2% CR = 71.2% CR E · 157.6% ER).",
      "✓ Đã đủ Sách Chính Nghĩa cho Q10 — chỉ cần đánh Boss Tuần Narwhal (Thứ 2) lấy Vô Quang Khối để chốt vương miện Q10.",
      "Giải phóng toàn bộ Nhựa T3/T6/CN để farm 4pc Đoàn Kịch Hoàng Kim chung Fischl/Chiori & nhặt ké Thợ Săn cho Hu Tao.",
    ],
  },
  Nilou: {
    mainStats: "Cát HP% · Ly HP% · Nón HP% (substat ưu tiên HP%, EM, ER%)",
    targets: "✓ Đã nâng Kiếm Bến Tàu Lv.70 (56,719 HP) · Mục tiêu: Bến Tàu Lv.90 · 68,000+ HP (2+2 HP%)",
    steps: [
      "✓ Đã chuyển Kiếm Gỗ R2 → Bennett và nâng Kiếm Bến Tàu lên Lv.70 (56,719 HP).",
      "Nâng nốt Kiếm Bến Tàu từ Lv.70 → Lv.90 để lấy trọn 41.3% HP.",
      "Đổi dần 4pc Giấc Mộng Hoàng Kim sang 2pc Thiên Nham + 2pc Vầng Sáng Vourukasha (HP%+HP%) để chạm mốc 68k+ HP.",
    ],
  },
  Yelan: {
    mainStats: "Cát HP% · Ly ST Thủy · Nón CR/CD",
    targets: "✓ Đã chốt đẹp: Cung Tây Phong Lv.90 R5 · 202.0% ER · 68.9/152.6 · 28.8k HP",
    steps: [
      "✓ Đã nâng Cung Tây Phong R5 lên Lv.90 (ER chạm mốc 202.0%).",
      "Giữ nguyên bộ 4pc Dấu Ấn Ngăn Cách và các chỉ số 68.9% CR / 152.6% CD hiện tại.",
    ],
  },
  Gorou: {
    mainStats: "Cát ER% · Ly phòng ngự/Nham · Nón CR% (nếu cầm Tây Phong)",
    targets: "Mục tiêu: ≥180% ER · Đủ 5 món TDV cho Nhà Hát",
    steps: [
      "Tháo Cung Săn Bắn 1★ Lv.1 — gắn cung Nạp bất kỳ (Cung Tây Phong / Cung Tế Lễ dư).",
      "Lắp thêm mảnh Ly (hiện mới 4 món TDV) để đủ bộ dự bị Nham cho Nhà Hát Giả Tưởng 7.2.",
    ],
  },
  Neuvillette: {
    mainStats: "Cát HP% · Ly ST Thủy hoặc HP% · Nón CR%/STBK (4pc Thợ Săn Marechaussee)",
    targets: "✓ Đã chốt: 34,119 HP · 62.9/224.8 (98.9% CR thực · 4pc Thợ Săn) · 127.2% ER",
    steps: [
      "✓ Đã hoàn thiện 4pc Thợ Săn Marechaussee + Ly ST Thủy Dũng Sĩ (62.9% CR + 36% = 98.9% CR thực · 224.8% CD · 34,119 HP).",
      "Đã đổi lại Ly ST Thủy để hết tràn CR; chuyển nhựa sang farm 4pc Đoàn Kịch cho Furina.",
      "Với bộ hiện tại đã đủ gánh mọi ải La Hoàn 12 & Ảo Cảnh 34s.",
    ],
  },
  Chiori: {
    mainStats: "Cát DEF% · Ly ST Nham · Nón CR%/CD%",
    targets: "✓ Đã nâng 4/6/6 + Ly Nham +20 (46.6%) · Mục tiêu: E Lv.8–9 · ≥60% CR / ≥120% CD",
    steps: [
      "✓ Đã kéo thiên phú 4/6/6, nâng Ly ST Nham +20 (46.6% · 19,940 HP), Cát DEF% chuẩn (2,163 DEF) và cầm Con Thoi Chu Sa R5 Lv.90.",
      "Ưu tiên nâng tiếp E (Búp Bê Tamoto) từ Lv.6 → Lv.8–9 bằng Sách Ánh Sáng (Inazuma T4/T7).",
      "Tìm dần mảnh 4pc Đoàn Kịch / Giấc Mộng Phù Hoa có thêm dòng phụ STBK (hiện mới 71.0% CD).",
    ],
  },
  Aino: {
    mainStats: "Cát ER%/EM · Ly EM/Thủy · Nón CR% (ưu tiên nổ Tây Phong)",
    targets: "✓ Đã Lv.80 C1 · Tây Phong R5 (191.6% ER) · Mục tiêu: ≥60% CR nổ Tây Phong · Dừng nâng TP",
    steps: [
      "Đổi Nón STBK 62.2% → Nón CR% (kéo 40.0% → ~60–70% CR) để Đại Kiếm Tây Phong R5 tạo hạt ổn định (0 nhựa).",
      "Giữ nguyên Lv.80 C1 · 1/5/4 làm slot Thủy dự bị cho Nhà Hát; tùy chọn lắp 4pc Giáo Quan (+200 EM cùng C1) khi đi đội phản ứng.",
      "Tạm dừng tốn nhựa nâng thiên phú & farm 4pc Khúc Ca Trăng Lụa cho tới khi roll thêm ít nhất 1 nhân vật Nod-Krai 5★ (ví dụ Columbina).",
    ],
  },
  Jean: {
    mainStats: "Cát ATK%/ER% · Ly ATK% · Nón CR% hoặc Tăng Trị Liệu",
    targets: "✓ Đã chuyển sang Ống Đồng (189.3% ER) · Mục tiêu: Ống Đồng Lv.90 · 4pc Bóng Hình · Ly ATK% +20",
    steps: [
      "✓ Đã nhận Ống Đồng Fleuve Cendre Lv.50 R2 & trả Tây Phong Kiếm R5 cho Layla (179.2% ER).",
      "Nâng Ống Đồng Lv.50 → Lv.90 (lấy 45.9% ER nền → tổng >205% ER) & nâng Ly ATK% +0 → +20.",
      "Ép Tráp Thánh lấy đủ bộ 4pc Bóng Hình Màu Xanh (-40% kháng nguyên tố).",
    ],
  },
  Venti: {
    mainStats: "Cát EM · Ly EM hoặc ST Phong · Nón EM/Crit",
    targets: "Mục tiêu: Toàn bộ 5 món TDV +20 · Giữ 4pc Bóng Hình + Trấn R1",
    steps: [
      "4/5 mảnh TDV trên HoYoLAB (Lông, Cát EM, Ly Phong, Nón) hiện đang ở Lv.0.",
      "Kiểm tra & nâng đủ 4 món lên Lv.20 (nếu đã dùng Cát/Ly EM cho phản ứng Khuếch Tán càng tốt).",
    ],
  },
  Navia: {
    mainStats: "Cát ATK% · Ly ST Nham · Nón CR%",
    targets: "✓ Đã đạt 75.3% CR (153.7% CD · 1,989 ATK · 142.7% ER · 6/10/10) · Còn Tráp 4pc Tiếng Đêm",
    steps: [
      "✓ Đã nâng Q lên Lv.10 (6/10/10 · Kiếm Li Cốt R1) và đổi sang Nón CR% (kéo CR 56.7% → 75.3%, 142.7% ER) rất ổn định.",
      "Có thể dùng ngay cho La Hoàn 12-3 & Nhà Hát Kỳ 30 (M6 & M8).",
      "Dài hạn: ép Tráp 4pc Tiếng Đêm Trong Rừng Vang và bù nhẹ substat STBK (153.7% → 175%+).",
    ],
  },
  Mitya: {
    mainStats: "Cát EM · Ly EM hoặc ST Lôi · Nón CR/CD",
    targets: "✓ Đã chốt Lv.90 · Trấn 90 · Ly EM +20 (8/8/8 · 675 EM · 74.6/238.7 · 1,368 ATK) · Còn 4pc Ảo Tưởng",
    steps: [
      "✓ Đã lên Lv.90 + Trấn Lv.90 + nâng thiên phú 8/8/8 & nâng xong Ly EM +20 (EM 516 → 675 · CR 67.2% → 74.6%).",
      "Kéo tiếp thiên phú lõi E/Q từ 8/8 → 9–10 bằng sách Charity tại Snezhnaya (T7/CN) khi dư Nhựa.",
      "Farm chung bộ 4pc Ảo Tưởng Vụn Vỡ cho cả Mitya lẫn Yae Miko (Ma Nữ · 75.1/209.4); Valeriy C3 đã lên Lv.40.",
    ],
  },
  Valeriy: {
    mainStats: "Cát ATK% · Ly ATK% · Nón ATK%",
    targets: "✓ C3 (đã mở C2 +100 EM) · Isshin Lv.80 · Build gọn Lv.70/80 sau khi xong Mitya 90",
    steps: [
      "✓ C3 đã mở buff +100 EM toàn đội (C2) & khiên giữ nhịp Trọng Kích Mitya; gắn sẵn Kagotsurube Isshin Lv.80 R1 không cần tốn Phôi.",
      "Làm SAU khi kéo xong Mitya Lv.90 + Trấn 90: nâng Valeriy gọn lên Lv.70/80, ưu tiên E Lv.6–8, không cần kéo tối đa vì trần thật nằm ở C6.",
      "Lắp 3 món chính ATK% trên bộ 4pc Nghi Thức Tông Thất Cổ (hoặc 4pc Trái Tim Lửa Nung / 2+2 ATK%).",
    ],
  },
  Alyosha: {
    mainStats: "Cát ER%/ATK% · Ly ATK% · Nón ATK%/Trị Liệu",
    targets: "✓ Đã gắn Mũi Nhọn Của Gió Lv.70 R5 (hoặc Xương Sống 5★ Lv.90 đang rảnh)",
    steps: [
      "✓ Đã gắn Mũi Nhọn Của Gió Lv.70 R5 (+ATK% & EM); khi cần nhiều Nạp hơn có thể chuyển Xương Sống Thiên Không Lv.90 (Yaoyao vừa trả vào kho).",
      "Ưu tiên nâng Thiên phú E → Q; đóng vai hồi máu + buffer ATK cho đội Tinh-Siêu Dẫn khi thay Valeriy.",
      "Lắp bộ 4pc Nghi Thức Tông Thất Cổ (hoặc Heart of the Furnace nếu team đã có Tông Thất).",
    ],
  },
  "Hu Tao": {
    mainStats: "Cát HP% (4pc Hồi Ức) hoặc Cát EM (4pc Thợ Săn + Furina) · Ly ST Hỏa · Nón CR% (Hồi Ức) / STBK (Thợ Săn)",
    targets: "Hiện tại: 4pc Hồi Ức (54.3/221.3 · 117 EM · 9/10/10) · Chưa farm 4pc Thợ Săn",
    steps: [
      "Nếu giữ đi đội truyền thống (Yelan + Xingqiu + Zhongli): đổi Nón STBK → Nón CR% (kéo 54.3% → 70%+) để giảm hụt crit Trọng Kích.",
      "Nâng Đánh Thường 9 → 10 vì Trọng Kích và Đánh Đáp đều ăn theo kỹ năng này.",
      "Khi đi cặp Furina + Yelan + Xianyun: có thể đánh tạm bằng bộ 4pc Hồi Ức ngay; sau này farm Fontaine cho Neuvillette/Furina thì giữ mảnh 4pc Thợ Săn dư + Cát EM (giữ CR trước buff ≤64% trên Hòa Phác Diên).",
    ],
  },
  Xianyun: {
    mainStats: "Cát ER% (≥160% ER) · Ly ATK% · Nón ATK% (4pc Bóng Hình Màu Xanh)",
    targets: "✓ Đã lên 3,149 ATK · 151.2% ER · 74.6/99.7 · Quyển Thiên Không Lv.90 (4pc Bóng Hình)",
    steps: [
      "✓ Đã lắp lại Lông Bóng Hình + đổi sang Ly ATK% (Như Sấm) kéo ATK nhảy từ 2,651 → 3,149 ATK (+498 ATK cho buff Đánh Đáp & Heal!).",
      "Giữ 4pc Bóng Hình Màu Xanh & Quyển Thiên Không Lv.90 R1; tìm thêm 10% substat ER (151.2% → 160%+) nếu đi đội thiếu pin Phong.",
      "Tùy chọn đổi Nón CR% → Nón ATK% có dòng phụ ER khi dư mảnh để chạm mốc 3,400+ ATK.",
    ],
  },
  Ganyu: {
    mainStats: "Cát ER%/ATK% (≥160% ER) · Ly ST Băng · Nón CR/STBK (4pc Dấu Ấn hoặc 4pc Tông Thất)",
    targets: "✓ Đã sang Lạc Hà R5 + 2pc Dấu Ấn (161.0% ER · 59.4/162.2 · 1,847 ATK) · Hoàn thiện 4pc Dấu Ấn / Tông Thất",
    steps: [
      "✓ Đã đổi sang Lạc Hà Lv.90 R5 + Hoa/Lông Dấu Ấn giúp Nạp nhảy 110.4% → 161.0% ER (xoay Nộ Q10 đều không cần ngắm bắn).",
      "Đổi nốt 3 mảnh Đoàn Hát còn lại (Cát ATK%/ER%, Ly Băng, Nón CR%) sang đủ 4pc Dấu Ấn Ngăn Cách hoặc 4pc Tông Thất Cổ.",
      "Đi cặp cực mượt trong đội 2 Băng với Mitya + Yae (Ma Nữ) + Diona C6 (Ma Nữ) hoặc Quickswap cùng Ayaka.",
    ],
  },
  Diona: {
    mainStats: "Cát ER%/HP% · Ly HP% · Nón HP%/Trị Liệu (4pc Thiên Nham hoặc 4pc Tông Thất)",
    targets: "✓ Đã mở Ma Nữ (+3 Trảo Băng ngoài sân · +40% ST Tinh-Siêu Dẫn · +200 EM · +25% HP) · 24.4k HP · 199.8% ER",
    steps: [
      "✓ Đã hoàn thành quest Chỉ Dụ Của Ma Nữ: sau E (20s), kích Tinh-Siêu Dẫn / Siêu Dẫn tự bắn thêm 3 Trảo Băng ngoài sân (CD 3.5s) và Nộ C6 buff thêm +40% ST Tinh-Siêu Dẫn + 200 EM + 25% HP.",
      "Đi cùng Yae Miko (Ma Nữ) kích cộng hưởng 2 Ma Nữ trong đội 2 Băng `Mitya · Yae · Ganyu · Diona C6` giúp khắc phục hẳn tình trạng thiếu ấn Băng & không cần đợi nuôi Valeriy.",
      "Đang đeo 3pc Thiên Nham + 2pc Thiếu Nữ — đổi Hoa + Lông sang Thiên Nham để 3 Trảo Băng ngoài sân kích liên tục 4pc Thiên Nham (+20% ATK & +30% Khiên) hoặc ép 4pc Tông Thất.",
    ],
  },
  Illuga: {
    mainStats: "Cát ER%/EM · Ly EM · Nón EM",
    targets: "4★ Nham Nod-Krai (Lv.20 C2) · Mục tiêu khi build: ≥180% ER · Full EM · Tai Ương / Tây Phong",
    steps: [
      "Hỗ trợ Nguyệt-Kết Tinh (Lunar-Crystallize) từ Nod-Krai: buff E/Q cộng sát thương phẳng cho đội Nham-Thủy theo Tinh Thông Nguyên Tố (EM).",
      "Đang Lv.20 C2 — ưu tiên giữ nhựa cho Fontaine & Mitya + Yae trước; chưa cần nâng vội (Nhà Hát Kỳ 30 dùng thẻ Dùng Thử).",
      "Về sau có thể ghép với Navia + Aino (+ Zhongli/Columbina) để mở Nguyệt Triệu cấp 2 và kích bộ 4pc Khúc Ca Trăng Lụa.",
    ],
  },
};

const SURPLUS_WEAPONS = [
  {
    id: "s_widsith",
    from: null,
    fromLabel: "✓ Đã lắp",
    customWeapon: { name: "Chương Nhạc Lang Thang", rarity: 4, level: 90, refinement: 5, substat_name: "STBK", substat_val: "55.1%", icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Troupe.png" },
    to: "Mona",
    shortAction: "✓ Đã gắn cho Mona (204.6% CD)",
    action: "✓ Đã gắn cho Mona Nuke Nộ",
    plan: "✓ Đã lắp Chương Nhạc Lv.90 R5 cho Mona (STBK nhảy 149.5% → 204.6%).",
  },
  {
    id: "s_fish",
    from: "Xinyan",
    to: "Beidou",
    shortAction: "✓ Đã đưa Beidou (1,559 ATK)",
    action: "✓ Đã chuyển sang Beidou Lv.80 C6",
    plan: "✓ Đã tháo kiếm 1★ trên Beidou và gắn Vua Biển Hàng Hiệu Lv.80 R5 (ATK 486 → 1,559).",
  },
  {
    id: "s_fading",
    from: "Kujou Sara",
    fromLabel: "Đã chuyển từ Sara",
    customWeapon: { name: "Lạc Hà", rarity: 4, level: 90, refinement: 5, substat_name: "ER", substat_val: "30.6%", icon: "https://act-webstatic.hoyoverse.com/hk4e/e20200928calculate/item_icon/67c7f6c8/ab3de086b1a1f6a42d1b5c8ae32f3b15.png" },
    to: "Ganyu",
    shortAction: "✓ Đã đưa Ganyu (161.0% ER)",
    action: "✓ Đã chuyển Lạc Hà R5 → Ganyu",
    plan: "✓ Ganyu đã nhận Lạc Hà Lv.90 R5 (Base ATK 565 · ER nhảy 110.4% → 161.0%) để đánh Quickswap Thả Nộ & 2 Băng cùng Mitya.",
  },
  {
    id: "s_rust",
    from: "Ganyu",
    to: "Kujou Sara",
    shortAction: "Sara giữ tạm Trừ Ma (Base 454)",
    action: "Kujou Sara đang giữ tạm Cung Trừ Ma R5",
    plan: "Sau khi nhường Lạc Hà cho Ganyu, Sara đang cầm Cung Trừ Ma R5 (1,862 ATK · 136.2% ER) — nếu cần buff ATK E cao nhất cho Raiden thì dùng cung Base ATK 565.",
  },
  {
    id: "s_festering",
    from: "Bennett",
    to: "Furina",
    shortAction: "✓ Đã chuyển Furina (151.8% ER)",
    action: "✓ Đã chuyển Răng Nanh Rỉ Sét R5 → Furina",
    plan: "✓ Đã hoàn tất: Furina cầm Răng Nanh R5 (+32% ST E, +12% CR E, ER lên 151.8%).",
  },
  {
    id: "s_sapwood",
    from: "Nilou",
    to: "Bennett",
    shortAction: "✓ Đã chuyển Bennett (565 Base)",
    action: "✓ Đã chuyển Kiếm Gỗ R2 → Bennett",
    plan: "✓ Bennett đã nhận Kiếm Gỗ Lv.90 R2 (565 Base ATK · ER vẫn dư 249.3%).",
  },
  {
    id: "s_dockhand",
    from: "Keqing",
    to: "Nilou",
    shortAction: "✓ Đã trả Bàn Nham · Bến Tàu → Nilou",
    action: "✓ Đã trả Bàn Nham Keqing & Bến Tàu → Nilou",
    plan: "✓ Keqing đã nhận lại Bàn Nham Lv.90 R1 (70.1% CR) & Nilou nhận Kiếm Bến Tàu (56.2k HP, kéo kiếm 60 → 90).",
  },
  {
    id: "s_fleuve",
    from: "Furina",
    to: "Jean",
    shortAction: "✓ Đã chuyển Jean (kéo Lv.50 → 90)",
    action: "✓ Đã chuyển Ống Đồng → Jean",
    plan: "✓ Jean đã nhận Ống Đồng Lv.50 R2 (189.3% ER) — kéo lên Lv.90 để dư >205% ER.",
  },
  {
    id: "s_favsword",
    from: "Jean",
    to: "Layla",
    shortAction: "✓ Đã chuyển Layla (179.2% ER)",
    action: "✓ Đã chuyển Tây Phong Kiếm R5 → Layla",
    plan: "✓ Layla đã nhận Tây Phong Kiếm Lv.80 R5 (ER nhảy 123.3% → 179.2% · 34.9k HP).",
  },
];

const COLLECT_WEAPONS = [
  {
    id: "c_masterkey",
    name: "Chìa Khóa Vạn Năng",
    type: "Trọng Kiếm 4★ · 61.3% ER · +EM",
    icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Ilmarinen.png",
    source: "Rèn Nod-Krai (10%)",
    chars: ["Aino"],
    extraTarget: null,
    shortWhy: "61.3% ER + tự tăng EM ngoài sân cho Aino",
    why: "Nâng cấp rèn F2P cho Aino (hiện đang cầm Đại Kiếm Tây Phong): 61.3% ER + tự cộng EM ngoài sân.",
  },
  {
    id: "c_finale",
    name: "Nhạc Khúc Biển Sâu",
    type: "Kiếm Đơn 4★ · 565 ATK · 27.6% ATK",
    icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Vorpal.png",
    source: "Rèn Fontaine",
    chars: ["Valeriy", "Kamisato Ayaka"],
    extraTarget: "Tùy chọn (Valeriy đã có Isshin)",
    shortWhy: "Valeriy đã gắn Isshin Lv.80 · rèn sau nếu thiếu cây ATK%",
    why: "Valeriy đã gắn Kagotsurube Isshin Lv.80 nên chưa cần tốn Phôi ngay; rèn sau nếu muốn dự bị cho Ayaka hoặc tăng Base ATK nhẹ.",
  },
  {
    id: "c_amber",
    name: "Mẫu Kim Phách",
    type: "Pháp Khí 4★ · 41.3% HP · Hồi máu",
    icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Proto.png",
    source: "Rèn Liyue / Mond",
    chars: ["Mona", "Sucrose", "Charlotte"],
    extraTarget: null,
    shortWhy: "Hồi máu + hồi Nộ cho Mona / Sucrose",
    why: "Cả acc chưa có cây nào: biến Mona/Sucrose thành Healer phụ kiêm hồi Năng Lượng khi Nộ.",
  },
  {
    id: "c_hakushin",
    name: "Vòng Bạch Thần",
    type: "Pháp Khí 4★ · 30.6% ER · Buff Lôi",
    icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Bakufu.png",
    source: "Quest Inazuma",
    chars: ["Sucrose", "Mona", "Lisa"],
    extraTarget: null,
    shortWhy: "Buff ST nguyên tố cho team Lôi",
    why: "Bản vẽ từ chuỗi quest Anh Đào Thần: buff thẳng ST nguyên tố cho team Keqing / Mitya khi kích phản ứng Lôi.",
  },
  {
    id: "c_moonweaver",
    name: "Bình Minh Của Người Dệt Trăng",
    type: "Kiếm Đơn 4★ · 565 ATK · +ST Nộ",
    icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Miekka.png",
    source: "Quest Nod-Krai (Hiisi)",
    chars: ["Lynette", "Keqing", "Kaeya"],
    extraTarget: "Free 100%",
    shortWhy: "Nhận free · hợp nhân vật Nộ 40–60 NL",
    why: "Nhận trực tiếp sau chuỗi quest Polkka Beneath the Moon's Oracle — cực mạnh cho nhân vật Nộ 40–60 năng lượng.",
  },
  {
    id: "c_ezpitzal",
    name: "Sáo Ezpitzal",
    type: "Kiếm Đơn 4★ · 69.0% DEF · +DEF E",
    icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Isikhulu.png",
    source: "Giải đố Natlan (4%)",
    chars: [],
    extraTarget: "Free · Chờ Xilonen",
    shortWhy: "Nhận free ở Natlan · BiS F2P Xilonen",
    why: "Làm giải đố Furnace of Fiery Embers nhận free 1 cây (BiS F2P cho Xilonen trong danh sách roll sắp tới).",
  },
];

const FARM_DAYS = [
  { key: 1, short: "T2", title: "Thứ 2", chars: ["Furina", "Mitya", "Chiori"], resinChips: ["3× Boss Tuần", "Narwhal (Furina Q10 · đủ sách)", "Boss Snezhnaya (Mitya)"], extra: "Đặt lịch tuần · Nhặt đặc sản hồi 48h" },
  { key: 2, short: "T3", title: "Thứ 3", chars: ["Furina", "Nilou", "Neuvillette"], resinChips: ["4pc Đoàn Kịch (Furina · đủ sách)", "Kiếm Bến Tàu 70→90 (Nilou)"], extra: "Không cần farm sách Furina nữa → dồn Nhựa Bí cảnh Tội Lỗi (Fontaine)" },
  { key: 3, short: "T4", title: "Thứ 4", chars: ["Chiori", "Mitya", "Neuvillette"], resinChips: ["Sách Ánh Sáng (Chiori E)", "4pc Ảo Tưởng (Mitya)", "TDV Fontaine"], extra: "Ép Tráp: 4pc Tông Thất / Dấu Ấn / Tiếng Đêm" },
  { key: 4, short: "T5", title: "Thứ 5", chars: ["Neuvillette", "Furina", "Fischl"], resinChips: ["Bí cảnh Tội Lỗi (Fontaine)", "4pc Thợ Săn & Đoàn Kịch"], extra: "1 bí cảnh nuôi chung Neuv + Furina + Fischl" },
  { key: 5, short: "T6", title: "Thứ 6", chars: ["Furina", "Neuvillette", "Nilou"], resinChips: ["4pc Đoàn Kịch (Furina / Chiori)", "Chốt Bến Tàu 90 / TDV Fontaine"], extra: "Bí cảnh Tội Lỗi & chuẩn bị Nhà Hát Kỳ 30 (Hỏa · Thủy · Nham)" },
  { key: 6, short: "T7", title: "Thứ 7", chars: ["Chiori", "Mitya", "Yae Miko"], resinChips: ["Sách Ánh Sáng (Chiori E)", "4pc Ảo Tưởng (Mitya + Yae)"], extra: "Leo lại La Hoàn 11-3 & 12" },
  { key: 0, short: "CN", title: "Chủ Nhật", chars: ["Mitya", "Yae Miko", "Valeriy"], resinChips: ["Sách Charity (Mitya E/Q)", "4pc Ảo Tưởng (Mitya + Yae)"], extra: "Mitya Lv.90 + Trấn 90 đã xong — bắt đầu kẹp Valeriy Lv.70/80" },
];

const THEATER_SPECIAL = {
  Arlecchino: { element: "Pyro", tag: "Dùng thử", sub: "Trial · Mở màn", forceTrial: true },
  Illuga: { element: "Geo", tag: "Dùng thử", sub: "Trial · Mở màn", forceTrial: true },
  Mavuika: { element: "Pyro", tag: "Mượn bạn", sub: "Mượn · Nuke Hỏa & Trọng Kiếm", forceTrial: true },
};

const THEATER_RULES = [
  "M1 chỉ Mở Màn",
  "M6 & M8 cần Nham phá khiên",
  "M8 cần Heal 100% HP giải Kén",
  "M10 cần Hỏa đốt Hỏa Lưu Lựu",
  "Neuvillette ≤ 2 Thủy",
  "Arlecchino không nhận Heal đồng đội",
];

const THEATER_ROLE_MAP = {
  Arlecchino: "Main DPS Hỏa · Trial Mở Màn",
  Bennett: "Buff ATK + Heal · Hỏa Mở Màn",
  Furina: "Buff Toàn Đội + Pneuma M3",
  Xingqiu: "Cấp Thủy + Chống Ngắt M1/M2",
  Navia: "Main DPS Nham · Phá Khiên M6/M8",
  Illuga: "Hỗ Trợ Nham · Trial Mở Màn",
  "Hu Tao": "Main DPS Hỏa · Bốc Hơi",
  Yoimiya: "Main DPS Hỏa · Điền Đánh Thường",
  Diluc: "Main DPS Hỏa · Đánh Đáp M3",
  Xiangling: "Sub-DPS Hỏa · Phá Quái/Đốt Lựu",
  Dehya: "Kháng Gián Đoạn + Đốt Lửa phụ",
  Yanfei: "DPS Hỏa tầm xa · Dự bị RNG",
  Thoma: "Khiên Hỏa · Giữ nhịp Hu Tao/Yoimiya",
  Neuvillette: "Main DPS Thủy · ≤ 2 Thủy",
  Yelan: "Sub-DPS Thủy · Buff DMG",
  "Kamisato Ayato": "Sub/Main Thủy · Diện rộng",
  "Sangonomiya Kokomi": "Heal 100% Giải Kén M8 · Cấp Thủy",
  Mona: "Khiêu Khích Thủ Trụ M4 · Buff Omen",
  Barbara: "Heal Giải Debuff · Cấp Thủy M3/M5",
  Aino: "Cấp Thủy C2 · Kết Tinh M6",
  Zhongli: "Khiên Nham · -20% Kháng & Phá Khiên",
  Chiori: "Sub-DPS Nham · Búp Bê M6",
  Ningguang: "Chắn Đạn E · Thủ Trụ M4",
  Noelle: "Khiên Nham + Heal Thủ Trụ M4",
  "Yun Jin": "Buff Đánh Thường · Yoimiya/Ayato",
  Mavuika: "Mượn Bạn · Nuke Hỏa & Trọng Kiếm",
  Nilou: "Thiếu Thảo · Bỏ ngoài",
  Candace: "Thủy phụ · Dễ loãng thẻ",
  Xinyan: "Cầm đồ 1★ · Bỏ ngoài",
  Chevreuse: "Thiếu Lôi · Bỏ ngoài",
  Gorou: "Cầm cung 1★ · Bỏ ngoài",
};

const THEATER_PLANS = {
  hard8: {
    label: "Khó · 8 Màn (16 NV)",
    short: "Khó · 8 Màn (16/16 NV đã pick)",
    season: "01.12 – 01.01 · Hỏa · Thủy · Nham (Kỳ 30)",
    pickCount: 16,
    focusLabel: "Màn 6–8 Trọng Tâm",
    focusFrom: 6,
    groups: [
      { label: "6 Mở Màn (4 acc + 2 Trial)", members: ["Arlecchino", "Bennett", "Furina", "Xingqiu", "Navia", "Illuga"] },
      { label: "Hỏa đã pick (3)", members: ["Hu Tao", "Xiangling", "Dehya"] },
      { label: "Thủy đã pick (4)", members: ["Neuvillette", "Yelan", "Sangonomiya Kokomi", "Barbara"] },
      { label: "Nham (2) & Mượn bạn (1)", members: ["Zhongli", "Chiori", "Mavuika"] },
    ],
    extraLabel: "+4 NV thưởng buff tùy chọn (nếu mở ô thêm ở Khó): Diluc · Yoimiya · Ayato · Mona",
    extraMembers: ["Diluc", "Yoimiya", "Kamisato Ayato", "Mona"],
    extraIsBonus: true,
    buffPriority: [
      { tier: "S", tag: "Ưu tiên số 1", title: "Chúc Phúc Bốc Hơi (Hỏa + Thủy)", subtitle: "Khuếch đại DMG Bốc Hơi, +ATK/EM & giảm kháng Hỏa/Thủy", note: "Gánh trọn M1 (Arlecchino+XQ), M2–M3 (Hu Tao+Yelan+Furina), M7 (Neuv+Furina+Mavuika) và M8 Nuke Mavuika." },
      { tier: "S", tag: "Phá khiên M6 & M8", title: "Chúc Phúc Kết Tinh (Nham + Thủy/Hỏa)", subtitle: "Tạo xung chấn & tăng mạnh DMG Nham khi nhặt mảnh Kết Tinh", note: "Bắt buộc cho Boss 6 Cỗ Máy Số Học (+200% kháng, khiên Nham dày) và Boss 8 Thằn Lằn Ánh Trăng." },
      { tier: "A", tag: "Đa dụng cả run", title: "Chúc Phúc Chỉ Số Chung (+ATK% / +HP% / DMG Nguyên Tố)", subtitle: "Buff đồng thời cả Hu Tao/Neuvillette (HP%) lẫn Mavuika/Arlecchino/Navia (ATK%)", note: "Rất giá trị từ M4 trở đi vì nửa sau vừa đánh Bốc Hơi vừa đánh Nham." },
      { tier: "B", tag: "Giữ Hoa thông minh", title: "Thẻ Bí Ẩn Hồi 1 Sức Bền / Giảm Giá Hoa", subtitle: "Chỉ lấy nếu kẹt RNG thiếu lượt cho Navia / Furina / Mavuika", note: "Khó 8 Màn dùng đúng 16 NV cho 32 lượt (2/2 đều nhau), tránh đốt Hoa vào Bí Ẩn ngẫu nhiên trước M6." },
    ],
    flowerBudget: [
      { phase: "Màn 1–3", title: "Dồn Hoa mở Đồng Hành Hỏa/Thủy", spend: "Rút đủ Hu Tao, Yelan, Barbara, Zhongli trước Boss 3 Cỗ Máy Trường Lực; tận dụng Furina E/Trọng Kích Pneuma tắt trường lực.", skip: "Chưa mua Thẻ Bí Ẩn đắt tiền; không xả lượt cuối của Navia & Furina trước Boss 6–8." },
      { phase: "Màn 4–6", title: "Khóa 3 Nham + Kokomi cho Boss 6", spend: "Rút nốt Neuvillette, Chiori, Xiangling, Kokomi. Bắt đầu nâng Chúc Phúc Bốc Hơi & Kết Tinh lên Lv.2.", skip: "Tuyệt đối giữ lượt 2/2 của Navia, Chiori, Illuga, Kokomi để phá khiên Cỗ Máy M6." },
      { phase: "Màn 7–8", title: "All-in Chúc Phúc & Dứt điểm M8", spend: "Đội hình 16/16 đã mở hết → dồn sạch Hoa còn lại vào Bốc Hơi + Kết Tinh; chốt Navia + Mavuika + Kokomi ở M8.", skip: "Không mua thêm Thẻ Đồng Hành khi 16 người đã ra đủ." },
    ],
    draftPhases: [
      { phase: "Trước Màn 2–3", goal: "Gom Hu Tao + Yelan + Barbara + Zhongli", targetChars: ["Hu Tao", "Yelan", "Barbara", "Zhongli"], companionPriority: "Thủy & Hỏa", note: "M1 xài 100% Mở Màn. M2: Hu Tao+XQ+Yelan+Zhongli. M3 Boss Trường Lực: Hu Tao nhảy đánh đáp trong trường lực + Furina Trọng Kích Pneuma tắt khiên." },
      { phase: "Trước Màn 4–6", goal: "Khóa Neuvillette & 3 Nham Boss 6", targetChars: ["Neuvillette", "Chiori", "Xiangling", "Sangonomiya Kokomi"], companionPriority: "Nham → Thủy", note: "M4 dùng Neuv+Chiori+XL+Barbara (nhớ giữ Neuv ≤2 Thủy). M5 Mono Hỏa Arle+Bennett+Zhongli+XL. M6: Navia+Chiori+Illuga+Kokomi đập nát khiên Nham." },
      { phase: "Trước Màn 7–8", goal: "Chốt cặp Neuv+Mavuika M7 & Navia+Mavuika M8", targetChars: ["Mavuika", "Dehya", "Navia", "Sangonomiya Kokomi"], companionPriority: "Làm Mới săn Mavuika", note: "M7: Neuv+Furina+Mavuika+Dehya. M8 Boss Thằn Lằn Ánh Trăng: Navia (Nham) + Trọng Kiếm Mavuika phá khiên, Kokomi hồi 100% HP giải Kén & Dehya cộng hưởng 2 Hỏa (+25% ATK)." },
    ],
    items: [
      { title: "Màn 1 · Quái thường", sub: "100% Mở Màn · Bốc Hơi + Nham", note: "100% dùng NV Mở Màn · Arlecchino + Xingqiu + Bennett Bốc Hơi dọn nhanh (nhớ Arle không nhận Heal Nộ Bennett, giữ khiên Kết Tinh Illuga)", status: "ok", members: ["Arlecchino", "Bennett", "Xingqiu", "Illuga"] },
      { title: "Màn 2 · Quái thường", sub: "Hu Tao 2 Thủy · Khiên Zhongli", note: "Hu Tao + Xingqiu + Yelan + Zhongli trừ 20% kháng — xả nốt lượt 2/2 Xingqiu, giữ 1 lượt Hu Tao & Yelan cho Boss 3", status: "ok", members: ["Hu Tao", "Xingqiu", "Yelan", "Zhongli"] },
      { title: "Màn 3 · BOSS Cỗ Máy Trường Lực Thực Nghiệm", sub: "Nhảy Đánh Đáp + Furina Pneuma", note: "Hu Tao nhảy cao Đánh Đáp trong trường lực + Yelan/Furina Bốc Hơi · Dùng Furina Trọng Kích Pneuma tắt trường lực, Barbara hồi HP · Xả Hu Tao & Yelan", status: "ok", members: ["Hu Tao", "Furina", "Yelan", "Barbara"] },
      { title: "Màn 4 · Thủ Trụ Địa Mạch", sub: "Neuv ≤2 Thủy · Chiori + XL", note: "Neuvillette xoay tia AOE dọn quái xa trụ + Chiori off-field + XL Bốc Hơi phụ · Xả lượt 2/2 Barbara", status: "ok", members: ["Neuvillette", "Chiori", "Xiangling", "Barbara"] },
      { title: "Màn 5 · Quái tinh anh", sub: "Mono Hỏa · Khiên Zhongli", note: "Arlecchino + Bennett + Xiangling (+Nạp & Sức mạnh Hỏa) + Khiên Zhongli bảo kê không cần Heal · Xả lượt 2/2 Arlecchino, Bennett, Zhongli, Xiangling", status: "ok", members: ["Arlecchino", "Bennett", "Zhongli", "Xiangling"] },
      { title: "Màn 6 · BOSS Cỗ Máy Số Học Cựu Binh", sub: "3 Nham phá khiên +200% kháng", note: "Navia + Chiori + Illuga phá vỡ lớp khiên Nham (+200% all RES) siêu tốc + Kokomi Kết Tinh giữ máu · Xả Chiori & Illuga", status: "ok", members: ["Navia", "Chiori", "Illuga", "Sangonomiya Kokomi"] },
      { title: "Màn 7 · Quái tinh anh nặng", sub: "Neuv + Furina + Mavuika · ≤2 Thủy", note: "2 Thủy chuẩn + Mavuika E Bốc Hơi ngoài sân & Nuke Q + Dehya kháng gián đoạn (+25% ATK 2 Hỏa) · Xả lượt 2/2 Neuvillette & Furina", status: "ok", members: ["Neuvillette", "Furina", "Mavuika", "Dehya"] },
      { title: "Màn 8 · BOSS Thằn Lằn Ánh Trăng Rực Rỡ", sub: "Navia + Trọng Kiếm Mavuika + Kokomi Heal 100%", note: "Navia (Nham) & Trọng Kiếm Mavuika phá lớp khiên Mỏ Neo Nguyệt Thạch + Nuke 2 Hỏa (+25% ATK); Kokomi hồi đầy 100% HP cả đội giải debuff Kén ngay lập tức", status: "ok", members: ["Navia", "Mavuika", "Sangonomiya Kokomi", "Dehya"] },
    ],
    flowerTips: [
      "Màn 1–3 (Gom quân Bốc Hơi): Ưu tiên Đồng Hành Hỏa/Thủy rút Hu Tao, Yelan, Zhongli, Barbara trước Boss 3; dùng Furina Pneuma tắt Trường Lực.",
      "Màn 4–6 (Khóa 3 Nham Boss 6): Cỗ Máy Số Học M6 có khiên Nham +200% kháng — bắt buộc giữ lượt Navia + Chiori + Illuga.",
      "Màn 7–8 (Khóa Heal Boss 8): Luôn giữ Kokomi + Mavuika + Navia cho M8 Thằn Lằn Ánh Trăng để phá khiên nhanh và xóa debuff Kén bằng Full Heal 100%.",
    ],
  },
  vis10: {
    label: "Tầm Nhìn · 10 Màn (26 NV)",
    short: "Tầm Nhìn · 10 Màn (26/26 NV)",
    season: "01.12 – 01.01 · Hỏa · Thủy · Nham (Kỳ 30)",
    pickCount: 26,
    focusLabel: "Màn 8–10 Trọng Tâm",
    focusFrom: 8,
    groups: [
      { label: "6 Mở Màn (4 acc + 2 Trial)", members: ["Arlecchino", "Bennett", "Furina", "Xingqiu", "Navia", "Illuga"] },
      { label: "Hỏa (7)", members: ["Hu Tao", "Yoimiya", "Diluc", "Xiangling", "Dehya", "Yanfei", "Thoma"] },
      { label: "Thủy (7)", members: ["Neuvillette", "Yelan", "Kamisato Ayato", "Sangonomiya Kokomi", "Mona", "Barbara", "Aino"] },
      { label: "Nham (5)", members: ["Zhongli", "Chiori", "Ningguang", "Noelle", "Yun Jin"] },
      { label: "Mượn bạn (1)", members: ["Mavuika"] },
    ],
    extraLabel: "5 NV bỏ ngoài (tránh loãng thẻ — Nilou thiếu Thảo, Chevreuse thiếu Lôi, Xinyan/Gorou cầm đồ 1★)",
    extraMembers: ["Nilou", "Candace", "Xinyan", "Chevreuse", "Gorou"],
    extraIsBonus: false,
    buffPriority: [
      { tier: "S", tag: "Lấy sớm M1–M9", title: "Chúc Phúc Bốc Hơi (Hỏa + Thủy)", subtitle: "Tăng DMG Bốc Hơi, +EM/ATK & giảm kháng Hỏa/Thủy", note: "Nuôi trọn M1 (Arle), M2 (Yoimiya), M3 Boss (Diluc Đánh Đáp + Furina), M5 (Ayato+XL), M7 (Hu Tao+Yelan), M9 (Neuv+Mavuika) và M10 (Mavuika+Arle+Ayato)." },
      { tier: "S", tag: "Bắt buộc M6 & M8", title: "Chúc Phúc Kết Tinh (Nham + Thủy/Hỏa)", subtitle: "Kích sóng nổ Kết Tinh + dày khiên + khuếch đại DMG Nham", note: "Cực quan trọng để Navia + Chiori bóc giáp Cỗ Máy Số Học (M6) và Thằn Lằn Ánh Trăng (M8) dưới 45s." },
      { tier: "A", tag: "Chốt M9 & M10", title: "Chúc Phúc Chỉ Số Chung (+ATK% / +HP% / Nộ)", subtitle: "Tối đa trần sát thương cho Neuvillette M9 & cặp Mavuika + Arlecchino M10", note: "Boss 10 Vua Núi Yumkasaur máu cực trâu — buff +ATK% & DMG Hỏa kết hợp Nuke Mavuika + Arlecchino đốt Hỏa Lưu Lựu sẽ kết thúc nhanh." },
      { tier: "B", tag: "Kiểm soát RNG", title: "Thẻ Bí Ẩn Hồi Sức Bền / Chọn Hệ Đồng Hành", subtitle: "Giữ 1 lượt Quay Lại Màn cho đoạn M6–M9", note: "Không mua Bí Ẩn ngẫu nhiên ở M1–M5 trừ thẻ miễn phí; ưu tiên Làm Mới Thẻ ở M7–M9 để đủ Navia + Chiori + Kokomi (M8) và Mavuika + Neuv + Arle (M9–10)." },
    ],
    flowerBudget: [
      { phase: "Màn 1–3", title: "Mua Sự Kiện Đồng Hành Hỏa/Thủy", spend: "Rút Yoimiya, Yun Jin, Thoma, Diluc, Yelan, Barbara trước Boss 3; chọn phòng quái thường gom nhiều Hoa.", skip: "Cấm đụng vào Arlecchino lượt 2, Navia, Chiori, Neuvillette, Mavuika hay Kokomi ở giai đoạn đầu." },
      { phase: "Màn 4–6", title: "Đốt NV phụ Thủ Trụ + Khóa Boss 6", spend: "M4 đốt Mona + Ningguang + Noelle + Dehya. Gom Ayato, XL, Zhongli, Chiori, Aino; nâng Chúc Phúc Kết Tinh trước Boss 6.", skip: "Giữ sạch ít nhất 1 lượt của Furina, Navia, Chiori, Arlecchino, Bennett và toàn bộ 2 lượt Neuvillette/Mavuika." },
      { phase: "Màn 7–10", title: "Làm Mới Thẻ + Max Buff Boss 8–10", spend: "Chốt Hu Tao+Yelan (M7), Navia+Chiori+Kokomi (M8), Neuv+Furina+Mavuika+Zhongli (M9), Mavuika+Arlecchino+Bennett+Ayato (M10); dồn hết Hoa nâng Buff.", skip: "Bỏ qua Yanfei/thẻ dư thừa khi khung M8–M10 đã đủ người." },
    ],
    draftPhases: [
      { phase: "M1–M3 · Khai cuộc & Boss Trường Lực", goal: "Diluc Đánh Đáp + Furina tắt khiên M3", targetChars: ["Yoimiya", "Yun Jin", "Thoma", "Diluc", "Yelan", "Barbara"], companionPriority: "Hỏa + Thủy (giữ 1 Heal)", note: "M1: 100% Mở Màn. M2: Yoimiya+XQ+Yun Jin+Thoma. M3 Boss 3: Diluc hệ số Đánh Đáp cao nhất game + Đường Cùng Của Sói + Furina Pneuma & Yelan Bốc Hơi cực mạnh." },
      { phase: "M4–M6 · Thủ Trụ & Boss Số Học M6", goal: "Đốt bài phụ M4, khóa 3 Nham Boss 6", targetChars: ["Mona", "Ningguang", "Noelle", "Dehya", "Kamisato Ayato", "Xiangling", "Zhongli", "Chiori", "Aino"], companionPriority: "Nham (cho M4 & M6) → Thủy", note: "M4 câu giờ bằng Khiêu Khích Mona + Chắn Đạn Ningguang + Khiên Noelle. M6 Boss Cỗ Máy (+200% kháng): Navia + Zhongli + Chiori phá khiên siêu tốc (giữ lượt 2 Chiori + Navia cho M8!)." },
      { phase: "M7–M10 · Chốt Boss 8 Moongecko & Boss 10 Yumkasaur", goal: "Khóa Kokomi+Chiori M8, Mavuika+Arle M10", targetChars: ["Hu Tao", "Chiori", "Sangonomiya Kokomi", "Mavuika", "Neuvillette", "Arlecchino", "Bennett"], companionPriority: "Dùng Làm Mới săn đúng Mavuika + Neuv", note: "M8 Thằn Lằn Ánh Trăng: Navia+Chiori+Kokomi (Heal 100% giải Kén) + XL. M9: Neuv+Furina+Mavuika+Zhongli. M10 Vua Núi: Mavuika+Arlecchino+Bennett (đốt sạch Hỏa Lưu Lựu) + Ayato." },
    ],
    items: [
      { title: "Màn 1 · Quái thường", sub: "100% Mở Màn · Arlecchino Bốc Hơi", note: "100% dùng NV Mở Màn · Arlecchino + Xingqiu + Bennett dọn cực nhanh, Illuga cấp Kết Tinh · Giữ lượt 2/2 Arlecchino & Bennett cho Boss 10", status: "ok", members: ["Arlecchino", "Xingqiu", "Bennett", "Illuga"] },
      { title: "Màn 2 · Quái thường", sub: "Yoimiya + Yun Jin · Bốc Hơi", note: "Yoimiya bắn tay hưởng buff tốc & DMG Yun Jin C6 + Xingqiu Bốc Hơi + Thoma khiên · Xả lượt 2/2 Xingqiu", status: "ok", members: ["Yoimiya", "Xingqiu", "Yun Jin", "Thoma"] },
      { title: "Màn 3 · BOSS Cỗ Máy Trường Lực Thực Nghiệm", sub: "Diluc Đánh Đáp + Furina Pneuma", note: "Tận dụng Trường Lực nhảy cao để Diluc (Đường Cùng Của Sói · 4pc Ma Nữ) Đánh Đáp Bốc Hơi với Yelan + Furina; Trọng Kích Furina Pneuma tắt trường lực, Barbara Heal · Giữ 1 lượt Furina cho M9", status: "ok", members: ["Diluc", "Furina", "Yelan", "Barbara"] },
      { title: "Màn 4 · Thủ Trụ Địa Mạch", sub: "Câu giờ · Đốt 4 NV phụ", note: "Chọn phòng quái đi bộ chậm · E Mona khiêu khích + E Ningguang chắn đạn + Khiên Noelle + Dehya giảm sát thương câu hết giờ", status: "ok", members: ["Mona", "Ningguang", "Noelle", "Dehya"] },
      { title: "Màn 5 · Quái tinh anh", sub: "Ayato + XL + Yun Jin Bốc Hơi", note: "Ayato chém nhanh (buff Yun Jin C6) kết hợp Nộ Xiangling ăn Chúc Phúc Bốc Hơi + Barbara hồi máu · Xả lượt 2/2 Yun Jin & Barbara · Giữ lượt 2 Ayato cho M10", status: "ok", members: ["Kamisato Ayato", "Xiangling", "Yun Jin", "Barbara"] },
      { title: "Màn 6 · BOSS Cỗ Máy Số Học Cựu Binh", sub: "3 Nham phá khiên +200% kháng", note: "Navia + Zhongli + Chiori (2 búp bê) bóc sạch khiên Nham +200% kháng của boss siêu tốc, Aino C2 kích Kết Tinh · Giữ lượt 2/2 Navia & Chiori cho M8, Zhongli cho M9", status: "ok", members: ["Navia", "Zhongli", "Chiori", "Aino"] },
      { title: "Màn 7 · Quái tinh anh", sub: "Hu Tao 2 Thủy · Yelan + Mona", note: "Hu Tao (Hòa Phác Diên · 54/221) + Yelan + Mona Omen kích Bốc Hơi dồn sát thương, Thoma khiên · Xả Yelan, Mona, Thoma", status: "ok", members: ["Hu Tao", "Yelan", "Mona", "Thoma"] },
      { title: "Màn 8 · BOSS Thằn Lằn Ánh Trăng Rực Rỡ", sub: "2 Nham Navia + Chiori + Kokomi Heal 100%", note: "Navia (Trọng Kiếm + Nham) + Chiori (2 búp bê) phá khiên Mỏ Neo Nguyệt Thạch siêu tốc · Kokomi hồi đầy 100% HP giải debuff khóa Crit của Kén ngay · Xả Navia, Chiori & XL", status: "ok", members: ["Navia", "Chiori", "Sangonomiya Kokomi", "Xiangling"] },
      { title: "Màn 9 · Quái tinh anh nặng", sub: "Neuv + Furina + Mavuika + Zhongli · ≤2 Thủy", note: "2 Thủy chuẩn (Neuv 62.9/224.8 + Furina E10) + Mavuika E Bốc Hơi & Nuke Q + Khiên Zhongli -20% kháng · Xả lượt 2/2 Furina & Zhongli", status: "ok", members: ["Neuvillette", "Furina", "Mavuika", "Zhongli"] },
      { title: "Màn 10 · BOSS Vua Núi Yumkasaur Tham Ăn", sub: "Mavuika + Arlecchino + Bennett đốt Hỏa Lưu Lựu", note: "Mavuika + Arlecchino + Bennett C6 (+25% ATK 2 Hỏa) đốt sạch Hỏa Lưu Lựu & Nuke Bốc Hơi cực mạnh với Nộ Ayato · Hỏa lực chốt sổ 10/10 áp đảo", status: "ok", members: ["Mavuika", "Arlecchino", "Bennett", "Kamisato Ayato"] },
    ],
    flowerTips: [
      "Màn 1–3 (Gom bài Bốc Hơi): Ưu tiên Đồng Hành Hỏa/Thủy để lấy Yoimiya/Thoma (M2) và Diluc + Yelan + Barbara cho Boss 3 (Diluc Đánh Đáp rất hợp Boss Trường Lực).",
      "Màn 4–6 (Khóa cặp Navia + Chiori): M4 đốt sạch Mona + Ningguang + Noelle; M6 bắt buộc có Navia + Zhongli + Chiori phá khiên Nham +200% kháng, nhớ giữ lượt 2 Chiori cho M8.",
      "Màn 7–8 (Giải Kén Moongecko): M7 xả Hu Tao+Yelan; M8 dùng Navia + Chiori phá khiên & Kokomi hồi 100% HP xóa debuff Kén của Thằn Lằn Ánh Trăng.",
      "Màn 9–10 (Chốt Boss Yumkasaur): Giữ lượt 2/2 Neuv + Furina + Zhongli + Mavuika cho M9 và Mavuika + Arlecchino + Bennett + Ayato cho M10 đốt Hỏa Lưu Lựu cực nhanh.",
    ],
  },
};

const MODES = {
  teams: {
    label: "Đội Hình",
    items: [
      {
        title: "Neuvillette + Furina",
        sub: "✓ Neuv 4pc Thợ Săn · 62.9/224.8 (98.9% CR thực) · Furina 59.2/185.2",
        note: "✓ Neuv 4pc Thợ Săn + Ly ST Thủy (34.1k HP · 98.9% CR thực) · Furina 59.2/185.2 (157.6% ER) — còn Q9→10 & 4pc Đoàn Kịch",
        status: "ok",
        members: ["Neuvillette", "Furina", "Kaedehara Kazuha", "Zhongli"],
        power: {
          cur: 83, proj: 92, curTier: "S", projTier: "S+",
          role: "AOE · Đơn", tags: ["st", "aoe", "upgrade"], badge: "✓ 4pc Thợ Săn · 34s",
          short: "Neuv+Furina", labelPos: "left", cost: "1 bí cảnh",
          chips: ["Furina Q9→10 · 4pc Đoàn Kịch"],
          upgrade: "✓ Neuv đã chốt 4pc Thợ Săn + Ly Thủy (98.9% CR thực) · Còn Furina Q9→10 & 4pc Đoàn Kịch",
        },
      },
      {
        title: "Raiden + Furina",
        sub: "✓ Đã bổ sung Healer Jean C3 · 64k → 81k (S)",
        note: "Thêm Healer Jean C3 kích Náo Nhiệt Furina C0 + 4pc VV (hoặc thay bằng Xianyun) · Yelan đã Tây Phong 90",
        status: "ok",
        members: ["Raiden Shogun", "Furina", "Yelan", "Jean"],
        power: {
          cur: 64, proj: 81, curTier: "A+", projTier: "S",
          role: "Đơn mục tiêu", tags: ["st", "upgrade"], badge: "Ảo Cảnh 56s",
          short: "Raiden+Furina", labelPos: "top", cost: "Trung bình",
          chips: ["Furina Q9→10 · 4pc Đoàn Kịch", "Jean 4pc Bóng Hình + Ống Đồng 90"],
          upgrade: "Furina Q9→10 + 4pc Đoàn Kịch · Jean C3 lắp đủ 4pc Bóng Hình + kéo Ống Đồng 90 (✓ Yelan Tây Phong 90)",
        },
      },
      {
        title: "Raiden National",
        sub: "✓ Kiếm Gỗ · Tây Phong 90 · 63k → 68k (A+)",
        note: "Raiden 69.9/132.4 · Bennett Kiếm Gỗ · Yelan đã Tây Phong 90 — Sẵn sàng 100%",
        status: "ok",
        members: ["Raiden Shogun", "Bennett", "Xiangling", "Yelan"],
        power: {
          cur: 63, proj: 68, curTier: "A+", projTier: "A+",
          role: "Đơn mục tiêu", tags: ["st"], badge: "Sẵn sàng 100%",
          short: "National", labelPos: "top", cost: "Thấp",
          chips: ["Tối ưu nhẹ Crit XL"],
          upgrade: "Tối ưu nhẹ Crit Xiangling (✓ Bennett Kiếm Gỗ · ✓ Yelan Tây Phong Lv.90 R5)",
        },
      },
      {
        title: "Keqing Tăng Cường",
        sub: "✓ Bàn Nham 70/231 · 60k → 68k (A+)",
        note: "Đã trả Bàn Nham (1,800 ATK · 70.1/231.4) · Còn đổi Nón CR% cho Yae Ma Nữ",
        status: "ok",
        members: ["Keqing", "Nahida", "Yae Miko", "Kaedehara Kazuha"],
        power: {
          cur: 60, proj: 68, curTier: "A+", projTier: "A+",
          role: "Đơn · AOE nhanh", tags: ["st", "aoe"], badge: "✓ Đã trả Bàn Nham",
          short: "Keqing", labelPos: "right", cost: "0 Nhựa",
          chips: ["Yae Nón CR%", "Tùy chọn 4pc Như Sấm"],
          upgrade: "Đã trả Bàn Nham (CR 26% → 70.1%) · Yae (✓ Ma Nữ) đổi Nón CR%",
        },
      },
      {
        title: "Ayaka Đóng Băng",
        sub: "Sẵn sàng · 54k → 67k (A+)",
        note: "Ayaka 10/10/10 · ~95% CR thực · Mona đã gắn Chương Nhạc 204.6% CD",
        status: "ok",
        members: ["Kamisato Ayaka", "Mona", "Kaedehara Kazuha", "Sangonomiya Kokomi"],
        power: {
          cur: 54, proj: 67, curTier: "A", projTier: "A+",
          role: "AOE Đóng Băng", tags: ["aoe"], badge: "~95% CR thực",
          short: "Ayaka", labelPos: "left", cost: "Thấp",
          chips: ["Thử Furina + Charlotte", "Rosaria C6 / Amenoma R5"],
          upgrade: "Thử ghép Furina + Kokomi/Charlotte hoặc Rosaria C6 + Kokomi Thiên Nham · Amenoma R5",
        },
      },
      {
        title: "Hu Tao Bốc Hơi",
        sub: "2 Thủy An Toàn · 59k → 72k (S)",
        note: "Bản không tranh Furina · Yelan đã Tây Phong 90 · Đổi Nón CR% Hu Tao (54%→70%+) & nâng Đánh Thường 9→10",
        status: "ok",
        members: ["Hu Tao", "Yelan", "Xingqiu", "Zhongli"],
        power: {
          cur: 59, proj: 72, curTier: "A+", projTier: "S",
          role: "Đơn mục tiêu", tags: ["st"], badge: "Không tranh Furina",
          short: "Hu Tao 2 Thủy", labelPos: "top", cost: "Thấp",
          chips: ["Hu Tao CR 70%+", "Đánh Thường 9→10"],
          upgrade: "Đổi Nón CR% cho Hu Tao (54.3%→70%+) · Nâng Đánh Thường 9→10 (✓ Yelan Tây Phong 90)",
        },
      },
      {
        title: "Hu Tao Đánh Đáp",
        sub: "Tạm 4pc Hồi Ức · 62k → 82k (S)",
        note: "Chưa farm Thợ Săn vẫn đánh tạm 4pc Hồi Ức được · ✓ Xianyun đã lên 3,149 ATK (151.2% ER) · Farm ké Thợ Săn sau",
        status: "warn",
        members: ["Hu Tao", "Furina", "Yelan", "Xianyun"],
        power: {
          cur: 62, proj: 82, curTier: "A+", projTier: "S",
          role: "Đơn · Đánh Đáp", tags: ["st", "upgrade"], badge: "✓ Xianyun 3.1k ATK",
          short: "Hu Tao Plunge", labelPos: "right", cost: "1 bí cảnh",
          chips: ["Xianyun thêm ~10% ER", "Farm ké 4pc Thợ Săn + Cát EM", "Furina Narwhal Q10 · 4pc Đoàn Kịch"],
          upgrade: "✓ Xianyun đã đạt 3,149 ATK (Ly ATK%) — Farm ké 4pc Thợ Săn + Cát EM khi farm Fontaine cho Neuv/Furina",
        },
      },
      {
        title: "Yoimiya Đánh Thường",
        sub: "Sẵn sàng · 55k → 62k (A)",
        note: "Yoimiya 74/203 · Yun Jin C6 (2,160 DEF) · Yelan đã Tây Phong 90",
        status: "ok",
        members: ["Yoimiya", "Yelan", "Yun Jin", "Zhongli"],
        power: {
          cur: 55, proj: 62, curTier: "A", projTier: "A",
          role: "Boss bay · Đơn", tags: ["st"], badge: "Sẵn sàng",
          short: "Yoimiya", labelPos: "right", cost: "Thấp",
          chips: ["Bổ sung ~100 EM"],
          upgrade: "Bổ sung ~100 EM cho Yoimiya để tối ưu Bốc Hơi (✓ Yelan Tây Phong 90)",
        },
      },
      {
        title: "Ganyu Thả Nộ · 2 Băng",
        sub: "✓ Lạc Hà 161% ER · 2pc Dấu Ấn",
        note: "✓ Đã sang Lạc Hà R5 (161.0% ER · 59.4/162.2) + 2pc Dấu Ấn · Thay nốt 3 mảnh Đoàn Hát → 4pc Dấu Ấn/Tông Thất (dùng mượt với cả Ayaka & Mitya)",
        status: "warn",
        members: ["Kamisato Ayaka", "Ganyu", "Kaedehara Kazuha", "Sangonomiya Kokomi"],
        power: {
          cur: 55, proj: 68, curTier: "A", projTier: "A+",
          role: "AOE · Quickswap", tags: ["aoe", "upgrade"], badge: "✓ Lạc Hà 161% ER",
          short: "Ganyu Burst", labelPos: "bottom", cost: "Thấp",
          chips: ["✓ Ganyu 161% ER", "Hoàn thiện 4pc Dấu Ấn / Tông Thất"],
          upgrade: "✓ Đã đạt 161.0% ER với Lạc Hà R5 — thay nốt 3 mảnh Đoàn Hát sang đủ 4pc Dấu Ấn Ngăn Cách hoặc 4pc Tông Thất Cổ",
        },
      },
      {
        title: "Nilou Sum Suê",
        sub: "✓ Bến Tàu Lv.70 (56.7k HP) · 60k → 70k (S)",
        note: "✓ Bến Tàu đã lên Lv.70 · Kéo nốt kiếm Lv.90 & đổi 2+2 HP% (68k+ HP)",
        status: "ok",
        members: ["Nilou", "Nahida", "Sangonomiya Kokomi", "Collei"],
        power: {
          cur: 60, proj: 70, curTier: "A+", projTier: "S",
          role: "Vua AOE", tags: ["aoe", "upgrade"], badge: "AOE 78k+",
          short: "Nilou", labelPos: "top", cost: "Thấp",
          chips: ["Bến Tàu 70→90", "Đổi 2+2 HP%", "EM cho Kokomi"],
          upgrade: "Nâng nốt Kiếm Bến Tàu 70→90 · Đổi Nilou sang 2pc+2pc HP% (56.7k → 68k+ HP)",
        },
      },
      {
        title: "Eula Vật Lý",
        sub: "Tình huống · 48k → 56k (A)",
        note: "C2 10/10/10 · Rosaria C6 bù CR · Có thể thay Raiden bằng Yae Ma Nữ",
        status: "warn",
        members: ["Eula", "Raiden Shogun", "Rosaria", "Zhongli"],
        power: {
          cur: 48, proj: 56, curTier: "B+", projTier: "A",
          role: "Nuke Vật Lý", tags: ["st"], badge: "Tình huống",
          short: "Eula", labelPos: "bottom", cost: "Thấp",
          chips: ["Đẩy CR 70%+", "Thử Furina + Mika C4"],
          upgrade: "Đẩy CR Eula (51.7%→70%+) giảm hụt Nộ · Hoặc ghép Furina + Raiden + Mika C4",
        },
      },
      {
        title: "Navia 2 Nham",
        sub: "✓ 6/10/10 · 75.3% CR · Zhongli C1 · 64k → 76k (S)",
        note: "✓ Đã đổi Nón CR% (75.3/153.7 · 142.7% ER) & dùng Zhongli kích 2 búp bê / -20% kháng · Dài hạn ép Tráp 4pc Tiếng Đêm",
        status: "ok",
        members: ["Navia", "Zhongli", "Bennett", "Xiangling"],
        power: {
          cur: 64, proj: 76, curTier: "A+", projTier: "S",
          role: "Phá khiên · Đơn", tags: ["st", "upgrade"], badge: "✓ 75.3% CR",
          short: "Navia", labelPos: "left", cost: "Trung bình",
          chips: ["4pc Tiếng Đêm (Tráp)", "Bù nhẹ CD 154%→175%"],
          upgrade: "✓ Đã chốt 75.3% CR · Còn ép Tráp 4pc Tiếng Đêm & bù thêm dòng STBK",
        },
      },
      {
        title: "Mitya + Yae · 2 Băng Ma Nữ",
        sub: "✓ 2 Băng + 2 Ma Nữ · Diona C6 (+200 EM · +40% ST Tinh-Siêu Dẫn)",
        note: "Đội Mitya trần DPS cao nhất dùng sẵn đồ: Mitya Lv.90 Trấn 90 + Yae Ma Nữ + Ganyu Lạc Hà (161% ER) + Diona C6 Ma Nữ (+3 Trảo Băng ngoài sân)",
        status: "ok",
        members: ["Mitya", "Yae Miko", "Ganyu", "Diona"],
        power: {
          cur: 76, proj: 98, curTier: "S", projTier: "S+",
          role: "Meta 7.2 · 2 Ma Nữ", tags: ["st", "aoe", "upgrade"], badge: "✓ Ly EM +20 · 675 EM",
          short: "Mitya+Diona", labelPos: "right", cost: "Trung bình",
          chips: ["Mitya 4pc Ảo Tưởng", "Yae Nón CR% + 4pc Ảo Tưởng", "Diona 4pc Thiên Nham"],
          upgrade: "✓ Mitya đã Ly EM +20 (675 EM · 74.6/238.7) · Farm 4pc Ảo Tưởng (Mitya + Yae) · Yae Nón CR% · Ganyu 4pc Dấu Ấn · Diona 4pc Thiên Nham",
        },
      },
      {
        title: "Mitya + Yae · 2 Băng Layla",
        sub: "✓ Khiên 34.9k HP · Tây Phong R5 · Bám boss cơ động",
        note: "Phương án khiên trâu & linh hoạt khi boss đánh đau hoặc nhảy khỏi vòng Nộ Diona (có thể đổi Ganyu ↔ Rosaria C6 tùy màn)",
        status: "ok",
        members: ["Mitya", "Yae Miko", "Ganyu", "Layla"],
        power: {
          cur: 68, proj: 88, curTier: "A+", projTier: "S",
          role: "Meta 7.2 · Khiên trâu", tags: ["st", "aoe", "upgrade"], badge: "Khiên 34.9k · Cơ động",
          short: "Mitya+Layla", labelPos: "left", cost: "Trung bình",
          chips: ["Mitya 4pc Ảo Tưởng", "Yae Nón CR% + 4pc Ảo Tưởng", "Layla 4pc Thiên Nham"],
          upgrade: "✓ Mitya đã Ly EM +20 (675 EM · 74.6/238.7) · Farm 4pc Ảo Tưởng (Mitya + Yae) · Yae Nón CR% · Ganyu 4pc Dấu Ấn · Layla đủ 4pc Thiên Nham",
        },
      },
    ],
  },
  abyss: {
    label: "La Hoàn",
    items: [
      {
        title: "12 Nửa 1 · Navia 3 Nham (Kỳ 16/11–16/12)",
        sub: "+75% Nguyệt-Kết Tinh · ✓ 75.3% CR · Phá khiên 12-3",
        note: "Navia 6/10/10 (75.3/153.7) + Zhongli C1 + Chiori C0 (46.6% ST Nham) mở 2 búp bê; Bennett hồi máu giải debuff Kén 12-3 & cấp Hỏa Kết Tinh",
        status: "ok",
        members: ["Navia", "Zhongli", "Chiori", "Bennett"],
      },
      {
        title: "12 Nửa 1 · Neuv + Furina + Jean (Kỳ 16/11–16/12)",
        sub: "Khống chế 12-1 · Full Heal giải Kén 12-3",
        note: "Jean C3 (4pc VV) đẩy Slime 12-1 & hồi 100% HP giải Kén Moongecko 12-3; Zhongli khiên & phá khiên Nham 12-3 — không tranh người với Mitya ở Nửa 2",
        status: "ok",
        members: ["Neuvillette", "Furina", "Zhongli", "Jean"],
      },
      {
        title: "12 Nửa 2 · Mitya 2 Băng Ma Nữ (Kỳ 16/11–16/12)",
        sub: "+200 EM (Mitya 875 EM) · Trọn Uyên Nguyệt",
        note: "Mitya 8/8/8 + Yae Ma Nữ xả thanh Dũng Khí Wavebinder 12-1, phá thế Kiếm Tuyết 12-2 & dồn sát thương PMA 12-3 · Đổi Diona → Layla nếu cần khiên cơ động",
        status: "ok",
        members: ["Mitya", "Yae Miko", "Ganyu", "Diona"],
      },
      {
        title: "12 Nửa 2 · Raiden Quốc Dân (Kỳ 16/11–16/12)",
        sub: "+200 EM · Phá Wavebinder & Kiếm Tuyết",
        note: "Phương án dự phòng cực mạnh cho Nửa 2 khi Nửa 1 dùng Neuvillette + Furina + Zhongli + Jean (không tranh Bennett)",
        status: "ok",
        members: ["Raiden Shogun", "Bennett", "Xiangling", "Yelan"],
      },
      {
        title: "Chuẩn bị 16/12 (7.3) · Nửa 1 Mitya Tinh-Siêu Dẫn",
        sub: "+75% ST Tinh Quang (12-1 Sư Tử · 12-3 Volkodlak)",
        note: "Đội lõi Snezhnaya (Mitya 8/8/8 Trấn 90 + Yae Ma Nữ 75/209) hưởng trọn +75% ST Tinh Quang & giữ nguyên ngôi vương Nửa 1 kỳ 16/12",
        status: "ok",
        members: ["Mitya", "Yae Miko", "Ganyu", "Layla"],
      },
      {
        title: "Chuẩn bị 16/12 (7.3) · Nửa 2 Neuv + Kazuha / Đánh Đáp",
        sub: "+75% ST Phong (12-2 Sói Băng · 12-3 Rồng Đất)",
        note: "Kazuha hưởng +75% ST Phong + Zhongli khiên phản đòn Rồng Đất Cổ 12-3 (hoặc đổi Diluc + Furina + Xianyun + Bennett phá khiên Sói Băng 12-2)",
        status: "ok",
        members: ["Neuvillette", "Furina", "Kaedehara Kazuha", "Zhongli"],
      },
    ],
  },
  theater: {
    label: "Nhà Hát",
    items: THEATER_PLANS.vis10.items,
  },
  meta: {
    label: "Meta 7.2",
    items: [
      { title: "Build Ngay (Vùng Mở)", sub: "Fontaine 64% · Inazuma 100%", note: "✓ Furina đã lên Lv.90 (4/10/9 · vương miện E10) · Farm bí cảnh Tội Lỗi (Thợ Săn + Đoàn Kịch) · Aino dừng ở Lv.80", status: "ok", members: ["Furina", "Neuvillette", "Chiori", "Nilou"] },
      { title: "Snezhnaya (44% · 109 Băng Đồng)", sub: "Lõi Tinh-Siêu Dẫn 7.2", note: "✓ Mitya 8/8/8 + Trấn 90 (675 EM · 74.6/238.7) · Yae 75/209 · Valeriy Lv.40 · Illuga Lv.20 C2", status: "warn", members: ["Mitya", "Yae Miko", "Valeriy", "Alyosha"] },
      { title: "Mục Tiêu Roll Tiếp", sub: "Pity 5★: 65 (50/50) · Thường: 6 (Quyển Thiên Không @18)", note: "222 roll (04/12 · 301: +33 roll [Illuga, Ningguang x3, Cung Tây Phong] · 200: Quyển Thiên Không @18 & Kirara) · Chờ Băng Thần Anastasya (7.3) · Xilonen · Odette · Columbina", status: "ok", members: ["Furina", "Xilonen", "Odette", "Columbina"] },
    ],
  },
};

const CHAR_BENCHMARKS = {
  // Core & Meta 7.2
  Neuvillette: { role: "Carry Thủy", group: "core", stats: [{ key: "Giới Hạn HP", label: "HP", target: 38000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 240, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 120, unit: "%" }] },
  Furina: { role: "Buffer / Sub Thủy", group: "core", stats: [{ key: "Giới Hạn HP", label: "HP", target: 40000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 160, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 170, unit: "%" }] },
  Mitya: { role: "Carry Tinh-Siêu Dẫn", group: "core", stats: [{ key: "Tinh Thông Nguyên Tố", label: "EM", target: 800, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 180, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 110, unit: "%" }] },
  "Yae Miko": { role: "Sub Lôi (Ma Nữ)", group: "core", stats: [{ key: "Tấn Công", label: "ATK", target: 2200, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 75, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 200, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 150, unit: "" }] },
  Navia: { role: "Carry Nham", group: "core", stats: [{ key: "Tấn Công", label: "ATK", target: 2000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 75, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 175, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 120, unit: "%" }] },
  "Raiden Shogun": { role: "Carry / Nạp Lôi", group: "core", stats: [{ key: "Tấn Công", label: "ATK", target: 1600, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 140, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 260, unit: "%" }] },
  Yelan: { role: "Sub Thủy", group: "core", stats: [{ key: "Giới Hạn HP", label: "HP", target: 32000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 160, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 200, unit: "%" }] },
  Chiori: { role: "Sub Nham", group: "core", stats: [{ key: "Phòng Ngự", label: "DEF", target: 2200, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 140, unit: "%" }] },
  Aino: { role: "Support Nod-Krai (Tây Phong)", group: "core", stats: [{ key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 185, unit: "%" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 400, unit: "" }] },
  "Kaedehara Kazuha": { role: "Buffer Phong", group: "core", stats: [{ key: "Tinh Thông Nguyên Tố", label: "EM", target: 950, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 145, unit: "%" }] },
  Nahida: { role: "Sub Thảo", group: "core", stats: [{ key: "Tinh Thông Nguyên Tố", label: "EM", target: 950, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 120, unit: "%" }] },
  Zhongli: { role: "Khiên Nham", group: "core", stats: [{ key: "Giới Hạn HP", label: "HP", target: 40000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 120, unit: "%" }] },
  Bennett: { role: "Buffer Hỏa", group: "core", stats: [{ key: "Giới Hạn HP", label: "HP", target: 25000, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 240, unit: "%" }] },
  Nilou: { role: "Sum Suê Thủy", group: "core", stats: [{ key: "Giới Hạn HP", label: "HP", target: 68000, unit: "" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 150, unit: "" }] },
  Valeriy: { role: "Khiên / Buffer 7.2", group: "core", stats: [{ key: "Tấn Công", label: "ATK", target: 2200, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 160, unit: "%" }] },
  Alyosha: { role: "Healer / Buffer 7.2", group: "core", stats: [{ key: "Tấn Công", label: "ATK", target: 2000, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 180, unit: "%" }] },

  // DPS
  Keqing: { role: "Carry Lôi", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 200, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 120, unit: "" }] },
  "Hu Tao": { role: "Carry Hỏa", group: "dps", stats: [{ key: "Giới Hạn HP", label: "HP", target: 32000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 75, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 200, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 200, unit: "" }] },
  "Kamisato Ayaka": { role: "Carry Băng", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2100, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 40, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 220, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 135, unit: "%" }] },
  Yoimiya: { role: "Carry Hỏa", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2100, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 75, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 190, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 100, unit: "" }] },
  Ganyu: { role: "Sub Băng (Thả Nộ)", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 1700, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 150, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 175, unit: "%" }] },
  "Kamisato Ayato": { role: "Carry Thủy", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2000, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 170, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 130, unit: "%" }] },
  Eula: { role: "Carry Vật Lý", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2200, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 185, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 125, unit: "%" }] },
  Tighnari: { role: "Carry Thảo", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 1600, unit: "" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 300, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 160, unit: "%" }] },
  Diluc: { role: "Carry Hỏa", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2200, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 70, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 170, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 120, unit: "" }] },
  Ningguang: { role: "DPS Nham", group: "dps", stats: [{ key: "Tấn Công", label: "ATK", target: 2100, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 65, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 150, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 120, unit: "%" }] },

  // Sub-DPS & Support
  Fischl: { role: "Sub Lôi", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 1800, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 65, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 140, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 150, unit: "" }] },
  Xiangling: { role: "Sub Hỏa", group: "support", stats: [{ key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 120, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 220, unit: "%" }, { key: "Tinh Thông Nguyên Tố", label: "EM", target: 150, unit: "" }] },
  Xingqiu: { role: "Sub Thủy", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 1500, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 130, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 200, unit: "%" }] },
  Beidou: { role: "Sub Lôi", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 1600, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 60, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 120, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 170, unit: "%" }] },
  "Sangonomiya Kokomi": { role: "Healer Thủy", group: "support", stats: [{ key: "Giới Hạn HP", label: "HP", target: 35000, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 150, unit: "%" }] },
  Jean: { role: "Healer Phong", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 1800, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 190, unit: "%" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 50, unit: "%" }] },
  Xianyun: { role: "Healer / Đáp Phong", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 2800, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 180, unit: "%" }] },
  Mona: { role: "Buffer Thủy", group: "support", stats: [{ key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 220, unit: "%" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 55, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 130, unit: "%" }] },
  Venti: { role: "Gom quái Phong", group: "support", stats: [{ key: "Tinh Thông Nguyên Tố", label: "EM", target: 600, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 180, unit: "%" }] },
  "Kuki Shinobu": { role: "Nở Rộ Lôi", group: "support", stats: [{ key: "Tinh Thông Nguyên Tố", label: "EM", target: 900, unit: "" }, { key: "Giới Hạn HP", label: "HP", target: 25000, unit: "" }] },
  Chevreuse: { role: "Buffer Quá Tải", group: "support", stats: [{ key: "Giới Hạn HP", label: "HP", target: 40000, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 140, unit: "%" }] },
  Rosaria: { role: "Sub / Buff CR Băng", group: "support", stats: [{ key: "Tỷ Lệ Bạo Kích", label: "CR", target: 75, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 160, unit: "%" }, { key: "Tấn Công", label: "ATK", target: 1700, unit: "" }] },
  Diona: { role: "Khiên / Buff Băng (Ma Nữ)", group: "support", stats: [{ key: "Giới Hạn HP", label: "HP", target: 28000, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 195, unit: "%" }] },
  "Yun Jin": { role: "Buffer Đánh Thường", group: "support", stats: [{ key: "Phòng Ngự", label: "DEF", target: 2300, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 190, unit: "%" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 45, unit: "%" }] },
  Layla: { role: "Khiên Băng", group: "support", stats: [{ key: "Giới Hạn HP", label: "HP", target: 38000, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 140, unit: "%" }] },
  Noelle: { role: "Khiên / DPS Nham", group: "support", stats: [{ key: "Phòng Ngự", label: "DEF", target: 2400, unit: "" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 55, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 110, unit: "%" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 130, unit: "%" }] },
  Sucrose: { role: "Buffer EM Phong", group: "support", stats: [{ key: "Tinh Thông Nguyên Tố", label: "EM", target: 750, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 150, unit: "%" }] },
  "Kujou Sara": { role: "Buffer Lôi", group: "support", stats: [{ key: "Tấn Công", label: "ATK", target: 1800, unit: "" }, { key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 180, unit: "%" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 55, unit: "%" }, { key: "Sát Thương Bạo Kích", label: "CD", target: 120, unit: "%" }] },
  Gorou: { role: "Buffer Nham", group: "support", stats: [{ key: "Hiệu Quả Nạp Nguyên Tố", label: "ER", target: 180, unit: "%" }, { key: "Tỷ Lệ Bạo Kích", label: "CR", target: 45, unit: "%" }] },
};

const THEATER_PICK_STORAGE_KEY = "genshin_uid_802472241_theater_pick_dec2026_v1";

let APP = {
  data: null,
  view: "tracker",      // tracker | bench | artifacts | stage | power | week
  trackerTab: "chars",  // chars | now | farm | weapons
  filter: "pending",    // pending | all
  benchGroup: "all",    // all | core | dps | support
  benchStatus: "all",   // all | bad | warn | ok
  benchSort: "score_asc", // score_asc | score_desc | level
  artTab: "swap",       // swap | audit | domains | vault
  artSwapFilter: "all", // all | same | offset | fix
  artAuditFilter: "issues", // issues | core
  artVaultMode: "all",  // all | go | reroll | four
  artSlot: "all",       // all | Hoa | Lông | Cát | Ly | Nón
  artSet: "all",
  artChar: "all",
  artSort: "cv_desc",   // cv_desc | rv_desc | rolls_desc | lvl_asc
  artLimit: 36,
  mode: "teams",
  theaterTier: "vis10", // vis10 | hard8
  theaterTab: "flow",   // flow | pick | draft | acts
  theaterNode: null,    // null (auto) | 0 (pick) | 1..10 (act)
  theaterActFilter: "all", // all | boss | focus
  theaterPicked: loadTheaterPicked(),
  index: 0,
  powerTab: "chart",    // chart | matrix | vs
  powerSort: "proj",    // proj | cur | gain
  powerTag: "all",      // all | st | aoe | upgrade
  matrixActive: 0,
  vsA: 0,
  vsB: 12,
  modalChar: null,
  done: loadDone(),
};

function loadTheaterPicked() {
  try { return JSON.parse(localStorage.getItem(THEATER_PICK_STORAGE_KEY) || "{}"); } catch { return {}; }
}
function saveTheaterPicked() {
  try { localStorage.setItem(THEATER_PICK_STORAGE_KEY, JSON.stringify(APP.theaterPicked)); } catch {}
}

function loadDone() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
}
function saveDone() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(APP.done)); } catch {}
}

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function byName(name) {
  return APP.data.characters.find((c) => c.name === name) || null;
}

function stat(c, key) {
  return (c && c.stats && c.stats[key] && c.stats[key].final) || "-";
}

function formatCrawlDate(withTime = false) {
  const raw = APP.data?.crawled_at || "";
  const m = String(raw).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return "Mới nhất";
  return withTime ? `${m[3]}/${m[2]} ${m[4]}:${m[5]}` : `${m[3]}/${m[2]}`;
}

function regionPct(name) {
  const list = APP.data?.world_explorations || [];
  const q = String(name || "").toLowerCase();
  const r = list.find((it) => String(it.name || "").toLowerCase().includes(q));
  return r ? Math.round(Number(r.exploration_percentage || 0) / 10) : 0;
}

function parseTalents(c) {
  return String(c?.talent_levels || "1/1/1")
    .split("/")
    .slice(0, 3)
    .map((v) => Number(v) || 1);
}

function dpsToTier(dps) {
  if (dps >= 90) return "S+";
  if (dps >= 70) return "S";
  if (dps >= 58) return "A+";
  if (dps >= 50) return "A";
  if (dps >= 46) return "B+";
  return "B";
}

function evalTheaterStatus() {
  const chars = APP.data?.characters || [];
  const elig = chars.filter(
    (c) => c.level >= 70 && ["Pyro", "Hydro", "Geo"].includes(c.element)
  );
  const needGear = new Set();
  elig.forEach((c) => {
    const wRar = Number(c.weapon?.rarity || 1);
    const arts = c.artifacts || [];
    const hasZeroArt = arts.some((a) => Number(a.level || 0) === 0);
    const b = evalCharBenchmark(c.name);
    if (wRar <= 2 || arts.length < 5 || hasZeroArt || (b && b.score < 70)) {
      needGear.add(c.name);
    }
  });
  return { elig, needGear };
}

function getActionShortFix(a, c) {
  if (!a) return "";
  if (!c) return a.shortFix || a.fixTitle;
  const lv = Number(c.level || 1);
  const wLv = Number(c.weapon?.level || 1);
  const wRar = Number(c.weapon?.rarity || 1);
  const [na, e, q] = parseTalents(c);
  const sets = c.artifact_sets || "";
  const arts = c.artifacts || [];
  const zeroArts = arts.filter((ar) => Number(ar.level || 0) === 0).length;
  const cr = parseStatNum(stat(c, "Tỷ Lệ Bạo Kích"));
  const hp = parseStatNum(stat(c, "Giới Hạn HP"));
  const em = parseStatNum(stat(c, "Tinh Thông Nguyên Tố"));
  const er = parseStatNum(stat(c, "Hiệu Quả Nạp Nguyên Tố"));

  switch (a.name) {
    case "Furina": {
      const hasSet = /4pc\s+Đoàn Kịch/i.test(sets);
      if (lv >= 90 && q >= 10 && hasSet) return "✓ Đã hoàn thiện Lv.90 Q10 · 4pc Đoàn Kịch";
      const parts = [];
      if (lv < 90) parts.push(`Kéo Lv.${lv}→90`);
      if (q < 10) parts.push(`Q${q}→10`);
      if (!hasSet) parts.push("4pc Đoàn Kịch");
      return `✓ Lv.${lv} ${na}/${e}/${q} · Còn ${parts.join(" & ")}`;
    }
    case "Neuvillette":
      return /4pc\s+Thợ Săn/i.test(sets)
        ? "✓ Đã đủ 4pc Thợ Săn Marechaussee"
        : `Farm 4pc Thợ Săn (${cr.toFixed(1)}% CR trước buff)`;
    case "Chiori": {
      const doneE = e >= 8;
      const doneAll = doneE && zeroArts === 0 && cr >= 65;
      if (doneAll) return "✓ Đã xong Chiori (E8+ · Đủ Crit)";
      const parts = [];
      if (!doneE) parts.push(`Nâng E ${e}→8–9`);
      parts.push("Ly Nham +20 / STBK");
      return parts.join(" · ");
    }
    case "Aino":
      return cr < 55
        ? `Đổi Nón CR% nổ Tây Phong (đang ${cr.toFixed(0)}%) · Dừng farm`
        : "✓ Đã ổn định Nhà Hát · Chờ đồng đội Nod-Krai";
    case "Jean": {
      const hasVV = /4pc\s+Bóng Hình/i.test(sets);
      if (wLv >= 90 && hasVV && zeroArts === 0) return "✓ Đã xong Jean 90 · 4pc Bóng Hình";
      return `Ống Đồng Lv.${wLv}→90 · ${hasVV ? "✓ VV" : "Ép 4pc Bóng Hình"}`;
    }
    case "Venti":
      return zeroArts > 0 ? `Nâng ${zeroArts} món TDV +0 → +20` : "✓ Đã cường hóa đủ 5 món TDV";
    case "Navia":
      return cr < 70 ? `✓ ${na}/${e}/${q} · Đẩy lại CR ${cr.toFixed(1)}% → 70%+` : `✓ ${na}/${e}/${q} · Đã đủ ${cr.toFixed(1)}% CR`;
    case "Nilou": {
      const hasSet = /2pc\s+Thiên Nham.*2pc\s+Vầng Sáng|2pc\s+Vầng Sáng.*2pc\s+Thiên Nham/i.test(sets);
      if (wLv >= 90 && hasSet && hp >= 68000) return `✓ Đã hoàn thiện Nilou (${fmtBenchVal(hp, "")} HP)`;
      const todo = [];
      if (wLv < 90) todo.push(`Bến Tàu ${wLv}→90`);
      if (!hasSet) todo.push("2+2 HP%");
      return `✓ ${(hp / 1000).toFixed(1)}k HP · Còn ${todo.join(" & ")}`;
    }
    case "Yelan":
      return wLv >= 90 ? `✓ Tây Phong 90 (${er.toFixed(1)}% ER)` : `Nâng Cung Tây Phong Lv.${wLv} → 90`;
    case "Ningguang":
      return cr < 55 ? `Ly Nham +20 · Đổi Nón CR% (đang ${cr.toFixed(1)}%)` : "✓ Đã đủ CR · Sẵn sàng Nhà Hát";
    case "Beidou":
      return arts.length < 5 || er < 155
        ? `✓ ${c.weapon?.name || "Vua Biển"} · Đủ 5 TDV (ER ${er.toFixed(0)}%)`
        : "✓ Đã đủ đồ đi Nhà Hát";
    case "Fischl":
      return cr < 55 ? `Đổi Nón CR% (đang ${cr.toFixed(1)}% CR)` : "✓ Đã ổn Crit · Tùy chọn 4pc Đoàn Kịch";
    case "Chevreuse":
      return hp < 38000 ? `Đổi 3 món HP% · Kéo Lv.${lv}→80 (${(hp / 1000).toFixed(1)}k HP)` : `✓ Đã chạm ${(hp / 1000).toFixed(1)}k HP`;
    case "Kuki Shinobu":
      return em < 800 || lv < 90 ? `Đổi 3 món EM (${Math.round(em)}) · Kéo Lv.${lv}→90` : `✓ Đã đạt ${Math.round(em)} EM Lv.${lv}`;
    case "Yae Miko":
      return /4pc\s+Ảo Tưởng/i.test(sets) && cr >= 70
        ? "✓ Yae Ma Nữ · 4pc Ảo Tưởng"
        : cr < 68
          ? `Đổi Nón CR% (${cr.toFixed(1)}%→~75%)`
          : "Farm 4pc Ảo Tưởng chung Mitya";
    case "Gorou":
      return wRar <= 2 || arts.length < 5 ? "Bỏ cung 1★ · Lắp cung Nạp + đủ 5 TDV" : "✓ Đã đủ đồ dự bị Nham";
    case "Mitya": {
      const hasSet = /4pc\s+Ảo Tưởng/i.test(sets);
      if (lv >= 90 && wLv >= 90 && zeroArts === 0 && hasSet) return "✓ Đã hoàn thiện Mitya Lv.90";
      const todo = [];
      if (zeroArts > 0) todo.push("Ly EM +20");
      if (lv < 90 || wLv < 90) todo.push(`Lv.${lv}/VK ${wLv}→90`);
      if (!hasSet) todo.push("4pc Ảo Tưởng");
      return todo.join(" · ");
    }
    case "Valeriy":
      return lv < 80 ? `✓ ${c.weapon?.name || "VK"} Lv.${wLv} · Build gọn Lv.70/80 (sau Mitya)` : `✓ Đã Lv.${lv} · Tối ưu TDV ATK%`;
    case "Alyosha":
      return lv < 80 ? `✓ ${c.weapon?.name || "VK"} Lv.${wLv} · Kéo Lv.${lv}→80` : `✓ Đã Lv.${lv} · Sẵn sàng Tinh-Siêu Dẫn`;
    default:
      return a.shortFix || a.fixTitle;
  }
}

function compactStats(c) {
  if (!c) return "";
  const hpSet = new Set(["Furina", "Neuvillette", "Chevreuse", "Nilou", "Yelan", "Layla", "Sangonomiya Kokomi", "Zhongli"]);
  const defSet = new Set(["Chiori", "Noelle", "Gorou", "Kachina", "Yun Jin"]);
  const emSet = new Set(["Mitya", "Nahida", "Kuki Shinobu", "Aino", "Kaedehara Kazuha", "Sucrose"]);
  const cr = stat(c, "Tỷ Lệ Bạo Kích");
  const cd = stat(c, "Sát Thương Bạo Kích");
  const er = stat(c, "Hiệu Quả Nạp Nguyên Tố");
  const parts = [];
  if (hpSet.has(c.name)) parts.push(`${stat(c, "Giới Hạn HP")} HP`);
  if (defSet.has(c.name)) parts.push(`${stat(c, "Phòng Ngự")} DEF`);
  if (emSet.has(c.name)) parts.push(`${stat(c, "Tinh Thông Nguyên Tố")} EM`);
  if (!hpSet.has(c.name) && !defSet.has(c.name) && !emSet.has(c.name)) parts.push(`${stat(c, "Tấn Công")} ATK`);
  parts.push(`${cr}/${cd}`);
  parts.push(`ER ${er}`);
  return parts.join(" · ");
}

function findActionForChar(name) {
  return ACTIONS.find((a) => a.name === name) || null;
}

function renderFaceStrip(names) {
  return names
    .map((n) => {
      const c = byName(n);
      return c?.icon
        ? `<img class="clickable-face" data-open-char="${esc(n)}" src="${esc(c.icon)}" alt="${esc(n)}" title="${esc(n)} — bấm xem chi tiết" referrerpolicy="no-referrer" />`
        : "";
    })
    .join("");
}

function tagTone(tag) {
  if (!tag) return "";
  if (tag === "0 Nhựa" || tag === "Ổn định" || tag === "Ma Nữ ✓") return "tag-ok";
  if (tag === "Nhà Hát" || tag === "Nâng VK") return "tag-bad";
  if (tag === "Snezhnaya") return "tag-purple";
  return "tag-gold";
}

function renderTodayStrip() {
  const todayKey = new Date().getDay();
  const day = FARM_DAYS.find((d) => d.key === todayKey) || FARM_DAYS[0];
  const chips = (day.resinChips || []).map((t) => `<span class="today-chip">${esc(t)}</span>`).join("");

  return `
    <section class="today-strip">
      <div class="today-left">
        <span class="today-badge">Hôm nay · ${esc(day.short)}</span>
        <div class="today-faces">${renderFaceStrip(day.chars)}</div>
        <div class="today-chips">${chips}</div>
      </div>
      <div class="today-extra">${esc(day.extra)}</div>
    </section>
  `;
}

function parseStatNum(raw) {
  const num = parseFloat(String(raw ?? "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function fmtBenchVal(val, unit) {
  if (unit === "%") return `${val.toFixed(val % 1 === 0 ? 0 : 1)}%`;
  if (val >= 10000) return `${(val / 1000).toFixed(1)}k`;
  if (val >= 1000) return Math.round(val).toLocaleString("en-US");
  return String(Math.round(val));
}

function evalCharBenchmark(name) {
  const spec = CHAR_BENCHMARKS[name];
  const c = byName(name);
  if (!spec || !c) return null;
  const items = spec.stats.map((st) => {
    const actual = parseStatNum(stat(c, st.key));
    const ratio = st.target > 0 ? actual / st.target : 1;
    const barPct = Math.max(2, Math.min(100, Math.round(ratio * 100)));
    const tone = ratio >= 0.95 ? "ok" : ratio >= 0.78 ? "warn" : "bad";
    const diff = actual - st.target;
    const deltaText = ratio >= 0.98
      ? (diff > st.target * 0.05 ? `+${fmtBenchVal(diff, st.unit)}` : "Đạt ✓")
      : `-${fmtBenchVal(Math.abs(diff), st.unit)}`;
    return { ...st, actual, ratio, barPct, tone, deltaText };
  });
  const score = Math.round(
    (items.reduce((acc, it) => acc + Math.min(it.ratio, 1.05), 0) / items.length) * 100
  );
  const clampedScore = Math.min(100, score);
  const status = clampedScore >= 90 ? "ok" : clampedScore >= 72 ? "warn" : "bad";
  const weakest = items.reduce((a, b) => (b.ratio < a.ratio ? b : a), items[0]);
  return { name, c, spec, items, score: clampedScore, status, weakest };
}

function renderBenchMeters(items, detailed = false) {
  return `<div class="${detailed ? "modal-bench-grid" : "bench-meters"}">${items
    .map((it) => `
      <div class="b-meter">
        <div class="b-meter-top">
          <span class="b-lbl">${esc(it.label)}</span>
          <span class="b-nums tone-${it.tone}"><strong>${esc(fmtBenchVal(it.actual, it.unit))}</strong><small>/${esc(fmtBenchVal(it.target, it.unit))}</small></span>
          ${detailed ? `<span class="b-delta tone-${it.tone}">${esc(it.deltaText)}</span>` : ""}
        </div>
        <div class="b-track"><div class="b-fill tone-${it.tone}" style="width:${it.barPct}%"></div></div>
      </div>
    `)
    .join("")}</div>`;
}

const SLOT_SHORT_MAP = {
  "Hoa Sự Sống": "Hoa",
  "Lông Vũ Tử Vong": "Lông",
  "Cát Thời Gian": "Cát",
  "Ly Không Gian": "Ly",
  "Nón Lý Trí": "Nón",
};

const STAT_SHORT_MAP = {
  "Tỷ Lệ Bạo Kích": "CR",
  "Sát Thương Bạo Kích": "CD",
  "Hiệu Quả Nạp Nguyên Tố": "ER",
  "Tinh Thông Nguyên Tố": "EM",
  "Tỷ Lệ Tấn Công": "ATK%",
  "Tấn Công": "ATK",
  "Tỷ Lệ HP": "HP%",
  HP: "HP",
  "Tỷ Lệ Phòng Ngự": "DEF%",
  "Phòng Ngự": "DEF",
  "Tăng Trị Liệu": "Trị Liệu",
  "Tăng Sát Thương Nguyên Tố Thủy": "ST Thủy",
  "Tăng Sát Thương Nguyên Tố Hỏa": "ST Hỏa",
  "Tăng Sát Thương Nguyên Tố Lôi": "ST Lôi",
  "Tăng Sát Thương Nguyên Tố Băng": "ST Băng",
  "Tăng Sát Thương Nguyên Tố Phong": "ST Phong",
  "Tăng Sát Thương Nguyên Tố Nham": "ST Nham",
  "Tăng Sát Thương Nguyên Tố Thảo": "ST Thảo",
  "Tăng Sát Thương Vật Lý": "ST Vật Lý",
};

function shortStatName(name) {
  return STAT_SHORT_MAP[name] || name || "-";
}

const ART_BUILD_SPECS = {
  Neuvillette: { role: "crit", wantSubs: ["CR", "CD", "HP%", "ER"], main: { Cát: ["HP%"], Ly: ["ST Thủy", "HP%"], Nón: ["CR", "CD", "HP%"] } },
  Furina: { role: "crit", wantSubs: ["CR", "CD", "HP%", "ER"], main: { Cát: ["HP%", "ER"], Ly: ["HP%", "ST Thủy"], Nón: ["CR", "CD", "HP%"] } },
  Mitya: { role: "crit", wantSubs: ["CR", "CD", "EM", "ATK%", "ER"], main: { Cát: ["EM"], Ly: ["EM", "ST Lôi"], Nón: ["CR", "CD", "EM"] } },
  "Yae Miko": { role: "crit", wantSubs: ["CR", "CD", "ATK%", "EM"], main: { Cát: ["ATK%", "EM"], Ly: ["ST Lôi", "ATK%"], Nón: ["CR", "CD"] }, preferCR: true },
  "Hu Tao": { role: "crit", wantSubs: ["CR", "CD", "HP%", "EM"], main: { Cát: ["HP%", "EM"], Ly: ["ST Hỏa"], Nón: ["CR", "CD"] }, preferCR: true },
  Navia: { role: "crit", wantSubs: ["CR", "CD", "ATK%", "ER"], main: { Cát: ["ATK%"], Ly: ["ST Nham"], Nón: ["CR", "CD"] }, preferCR: true },
  "Raiden Shogun": { role: "crit", wantSubs: ["CR", "CD", "ER", "ATK%"], main: { Cát: ["ER", "ATK%"], Ly: ["ST Lôi", "ATK%"], Nón: ["CR", "CD"] } },
  Yelan: { role: "crit", wantSubs: ["CR", "CD", "HP%", "ER"], main: { Cát: ["HP%", "ER"], Ly: ["ST Thủy"], Nón: ["CR", "CD", "HP%"] } },
  Chiori: { role: "crit", wantSubs: ["CR", "CD", "DEF%"], main: { Cát: ["DEF%"], Ly: ["ST Nham"], Nón: ["CR", "CD"] } },
  Keqing: { role: "crit", wantSubs: ["CR", "CD", "ATK%", "EM"], main: { Cát: ["ATK%", "EM"], Ly: ["ST Lôi"], Nón: ["CR", "CD"] } },
  "Kamisato Ayaka": { role: "crit", wantSubs: ["CR", "CD", "ATK%", "ER"], main: { Cát: ["ATK%"], Ly: ["ST Băng"], Nón: ["CD", "ATK%"] } },
  Yoimiya: { role: "crit", wantSubs: ["CR", "CD", "ATK%", "EM"], main: { Cát: ["ATK%", "EM"], Ly: ["ST Hỏa"], Nón: ["CR", "CD"] } },
  Ganyu: { role: "crit", wantSubs: ["CR", "CD", "ER", "ATK%"], main: { Cát: ["ER", "ATK%"], Ly: ["ST Băng"], Nón: ["CR", "CD"] }, preferER: 160 },
  Diona: { role: "support", wantSubs: ["HP%", "ER"], main: { Cát: ["ER", "HP%"], Ly: ["HP%"], Nón: ["HP%", "Trị Liệu"] } },
  Fischl: { role: "crit", wantSubs: ["CR", "CD", "ATK%", "EM"], main: { Cát: ["ATK%", "EM"], Ly: ["ST Lôi"], Nón: ["CR", "CD"] }, preferCR: true },
  Xiangling: { role: "crit", wantSubs: ["CR", "CD", "ER", "EM", "ATK%"], main: { Cát: ["ER", "EM", "ATK%"], Ly: ["ST Hỏa"], Nón: ["CR", "CD"] } },
  Xingqiu: { role: "crit", wantSubs: ["CR", "CD", "ATK%", "ER"], main: { Cát: ["ATK%", "ER"], Ly: ["ST Thủy"], Nón: ["CR", "CD"] } },
  Beidou: { role: "crit", wantSubs: ["CR", "CD", "ER", "ATK%"], main: { Cát: ["ER", "ATK%"], Ly: ["ST Lôi"], Nón: ["CR", "CD"] }, preferER: 155 },
  Ningguang: { role: "crit", wantSubs: ["CR", "CD", "ATK%"], main: { Cát: ["ATK%"], Ly: ["ST Nham"], Nón: ["CR", "CD"] }, preferCR: true },
  Eula: { role: "crit", wantSubs: ["CR", "CD", "ATK%", "ER"], main: { Cát: ["ATK%"], Ly: ["ST Vật Lý"], Nón: ["CR", "CD"] }, preferCR: true },
  Xianyun: { role: "support", wantSubs: ["ATK%", "ER"], main: { Cát: ["ER", "ATK%"], Ly: ["ATK%"], Nón: ["ATK%"] }, preferER: 155 },
  "Kuki Shinobu": { role: "support", wantSubs: ["EM", "HP%"], main: { Cát: ["EM"], Ly: ["EM"], Nón: ["EM"] } },
  Nilou: { role: "support", wantSubs: ["HP%", "EM", "ER"], main: { Cát: ["HP%"], Ly: ["HP%"], Nón: ["HP%"] } },
  Aino: { role: "support", wantSubs: ["CR", "ER", "EM"], main: { Cát: ["ER", "EM"], Ly: ["EM", "ST Thủy"], Nón: ["CR"] }, preferCR: true },
  Jean: { role: "support", wantSubs: ["ATK%", "ER", "CR"], main: { Cát: ["ER", "ATK%"], Ly: ["ATK%"], Nón: ["ATK%", "Trị Liệu", "CR"] } },
  "Kaedehara Kazuha": { role: "support", wantSubs: ["EM", "ER"], main: { Cát: ["EM", "ER"], Ly: ["EM"], Nón: ["EM"] } },
  Nahida: { role: "support", wantSubs: ["EM", "CR", "CD", "ER"], main: { Cát: ["EM"], Ly: ["EM", "ST Thảo"], Nón: ["EM", "CR", "CD"] } },
  Zhongli: { role: "support", wantSubs: ["HP%", "CR", "CD"], main: { Cát: ["HP%"], Ly: ["HP%", "ST Nham"], Nón: ["HP%", "CR"] } },
  Bennett: { role: "support", wantSubs: ["ER", "HP%"], main: { Cát: ["ER", "HP%"], Ly: ["HP%"], Nón: ["Trị Liệu", "HP%"] } },
  "Sangonomiya Kokomi": { role: "support", wantSubs: ["HP%", "ER", "EM"], main: { Cát: ["HP%", "EM"], Ly: ["HP%", "EM"], Nón: ["Trị Liệu", "EM", "HP%"] } },
  Rosaria: { role: "crit", wantSubs: ["CR", "ER", "ATK%", "CD"], main: { Cát: ["ER", "ATK%"], Ly: ["ST Băng", "ATK%"], Nón: ["CR"] } },
};

const SWAP_TARGETS = [
  "Neuvillette", "Furina", "Mitya", "Yae Miko", "Navia", "Raiden Shogun", "Yelan",
  "Hu Tao", "Kamisato Ayaka", "Yoimiya", "Ganyu", "Keqing", "Chiori", "Xianyun",
  "Nilou", "Kuki Shinobu", "Fischl", "Jean", "Xingqiu", "Xiangling", "Bennett",
];

const PROTECTED_OWNERS = new Set([
  ...SWAP_TARGETS,
  "Kaedehara Kazuha", "Nahida", "Zhongli", "Sangonomiya Kokomi",
  "Mona", "Rosaria", "Diona", "Yun Jin", "Collei", "Eula",
  "Barbara", "Gorou", "Kujou Sara", "Aino", "Beidou", "Ningguang", "Noelle", "Lisa", "Sucrose",
]);

function isSafeDonor(c) {
  if (!c) return false;
  if (PROTECTED_OWNERS.has(c.name)) return false;
  if (c.rarity === 5 && (c.level || 0) >= 80) return false;
  return true;
}

const ER_FLOOR = {
  Neuvillette: 118,
  Furina: 148,
  "Raiden Shogun": 250,
  Yelan: 195,
  Xiangling: 220,
  Xingqiu: 200,
  Bennett: 235,
  Xianyun: 160,
  Jean: 185,
  "Kamisato Ayaka": 130,
  Navia: 120,
  Ganyu: 160,
};

const KEY_STAT = {
  Nilou: "HP%",
  "Kuki Shinobu": "EM",
  Xianyun: "ER",
  Jean: "ER",
  Bennett: "ER",
};

function getPieceStatVal(ar, shortK) {
  if (!ar) return 0;
  let val = 0;
  if (shortStatName(ar.main_stat) === shortK) val += parseStatNum(ar.main_val);
  (ar.substats || []).forEach((s) => {
    if (shortStatName(s.name) === shortK) val += parseStatNum(s.value);
  });
  return val;
}

const DOMAIN_PLANS = [
  {
    title: "Kết Cục Của Tội Lỗi (Fontaine)",
    tag: "Ưu tiên #1 · Nhựa",
    tone: "tag-gold",
    note: "Farm 1 bí cảnh nuôi đồng thời Neuvillette + Furina + Fischl/Chiori (mảnh Thợ Săn dư có EM/STBK giữ cho Hu Tao đi Furina)",
    targets: [
      { char: "Neuvillette", setKey: "mh", match: "Thợ Săn" },
      { char: "Furina", setKey: "gt", match: "Đoàn Kịch" },
      { char: "Fischl", setKey: "gt", match: "Đoàn Kịch" },
      { char: "Chiori", setKey: "gt", match: "Đoàn Kịch" },
    ],
    lootRules: {
      keep: [
        { set: "Thợ Săn", text: "Cát HP% (Neuv) · Cát EM (Hu Tao) · Ly Thủy/Hỏa/HP% · Nón STBK/CR (trần CR Hu Tao ≤64%)" },
        { set: "Đoàn Kịch", text: "Cát HP%/ER% (Furina) · Cát ATK%/EM (Fischl) · Cát DEF% (Chiori) · Ly HP%/Lôi/Nham · Nón CR/STBK" },
      ],
      trash: "Đốt ép Tráp: Cát/Ly DEF% trên Thợ Săn · Cát ATK% không Crit kép · Mảnh 3 dòng không có Crit/HP%/ER/EM.",
    },
  },
  {
    title: "Thorny Crown (Mondstadt)",
    tag: "Ưu tiên #2 · Nhựa",
    tone: "tag-purple",
    note: "Farm chung bộ 4pc Ảo Tưởng cho cả cặp lõi Tinh-Siêu Dẫn Mitya + Yae Miko",
    targets: [
      { char: "Mitya", setKey: "dids", match: "Ảo Tưởng" },
      { char: "Yae Miko", setKey: "dids", match: "Ảo Tưởng" },
    ],
    lootRules: {
      keep: [
        { set: "Ảo Tưởng", text: "Cát EM (Mitya) & ATK% (Yae) · Ly EM/Lôi/ATK% · Nón CR/STBK (ưu tiên Nón CR cho Yae Ma Nữ)" },
      ],
      trash: "Đốt ép Tráp: Cát/Ly HP% & DEF% · Nón Trị Liệu · Mảnh 3 dòng không có Crit/EM/ATK%.",
    },
  },
  {
    title: "Tráp Thánh (Strongbox · 0 Nhựa bí cảnh)",
    tag: "0 Nhựa · Ép Tráp",
    tone: "tag-ok",
    note: "Đổi phôi rác 5★ thành các bộ cũ — không tốn nhựa đi bí cảnh",
    targets: [
      { char: "Jean", setKey: "vv", match: "Bóng Hình" },
      { char: "Beidou", setKey: "esf", match: "Dấu Ấn" },
      { char: "Navia", setKey: "nw", match: "Tiếng Đêm" },
      { char: "Nilou", setKey: "hp2", match: "Thiên Nham|Vầng Sáng", need: 2 },
    ],
    lootRules: {
      keep: [
        { set: "Bóng Hình", text: "Cát ER% + Ly/Nón ATK% (Xianyun/Jean) · Hoặc giữ mọi mảnh EM cho hệ Phong" },
        { set: "Tông Thất / Tiếng Đêm", text: "3 món ATK% (Valeriy/Alyosha) · Cát ATK% + Ly Nham + Nón CR% (Navia)" },
      ],
      trash: "Chỉ đổ phôi rác 5★ từ Fontaine / Mondstadt — tuyệt đối không tốn nhựa đi bí cảnh cũ.",
    },
  },
  {
    title: "Nod-Krai · Tạm Hoãn",
    tag: "Tạm dừng",
    tone: "tag-bad",
    note: "Chờ roll thêm đồng đội Nod-Krai 5★ (Columbina) mới đáng quay lại farm",
    targets: [
      { char: "Aino", setKey: "silken", match: "Khúc Ca" },
    ],
    lootRules: {
      keep: [
        { set: "Khúc Ca", text: "Tạm chưa farm · Chờ roll 5★ Nod-Krai (Columbina) mới giữ Cát ER%/EM & Nón CR%." },
      ],
      trash: "Hiện tại giữ Aino Lv.80 với đồ sẵn có hoặc 4pc Giáo Quan nếu đi đội phản ứng.",
    },
  },
];

function calcUsefulRolls(ar, charName) {
  const spec = ART_BUILD_SPECS[charName];
  const want = new Set(spec?.wantSubs || ["CR", "CD", "ATK%", "ER", "EM"]);
  let total = 0;
  (ar?.substats || []).forEach((s) => {
    const k = shortStatName(s.name);
    if (want.has(k)) total += 1 + Number(s.rolls || 0);
  });
  return total;
}

function getSlotMainIssue(ar, ownerChar) {
  const name = ownerChar?.name || "";
  const spec = ART_BUILD_SPECS[name];
  if (!spec || !ar) return null;
  const slotShort = SLOT_SHORT_MAP[ar.slot] || ar.slot || "";
  if (!["Cát", "Ly", "Nón"].includes(slotShort)) return null;
  const mainShort = shortStatName(ar.main_stat);
  const allowed = spec.main?.[slotShort];
  if (allowed && !allowed.includes(mainShort)) {
    return `${slotShort} ${mainShort} → ${allowed.join("/")}`;
  }
  if (spec.preferCR && slotShort === "Nón" && mainShort === "CD") {
    const isHuTaoMH = name === "Hu Tao" && /4pc\s+Thợ Săn/i.test(ownerChar?.artifact_sets || "");
    if (!isHuTaoMH && parseStatNum(stat(ownerChar, "Tỷ Lệ Bạo Kích")) < 62) {
      return `Nón STBK → CR%`;
    }
  }
  if (spec.preferER && slotShort === "Cát" && mainShort !== "ER") {
    if (parseStatNum(stat(ownerChar, "Hiệu Quả Nạp Nguyên Tố")) < spec.preferER) {
      return `Cát ${mainShort} → ER%`;
    }
  }
  if (spec.preferEM && slotShort === "Cát" && mainShort !== "EM") {
    if (parseStatNum(stat(ownerChar, "Tinh Thông Nguyên Tố")) < spec.preferEM) {
      return `Cát ${mainShort} → EM`;
    }
  }
  return null;
}

function evalArtifact(ar, ownerChar) {
  const subs = ar?.substats || [];
  let cr = 0;
  let cd = 0;
  let crRolls = 0;
  let cdRolls = 0;
  let totRolls = 0;
  let hasCR = false;
  let hasCD = false;
  subs.forEach((s) => {
    const r = Number(s.rolls || 0);
    totRolls += r;
    const val = parseStatNum(s.value);
    if (s.name === "Tỷ Lệ Bạo Kích") {
      hasCR = true;
      cr += val;
      crRolls += r;
    } else if (s.name === "Sát Thương Bạo Kích") {
      hasCD = true;
      cd += val;
      cdRolls += r;
    }
  });
  const rarity = Number(ar?.rarity || 0);
  const level = Number(ar?.level || 0);
  const cv = +(cr * 2 + cd).toFixed(1);
  const critRolls = crRolls + cdRolls;
  const badRolls = Math.max(0, totRolls - critRolls);
  const is4Liner = rarity === 5 && level >= 20 && totRolls >= 5;
  const hasDoubleCrit = hasCR && hasCD;
  const slotShort = SLOT_SHORT_MAP[ar?.slot] || ar?.slot || "-";
  const isRareSlot = slotShort === "Cát" || slotShort === "Ly" || slotShort === "Nón";
  const ownerName = ownerChar?.name || "";
  const isCore = CHAR_BENCHMARKS[ownerName]?.group === "core";
  const isTempSet = Boolean(TARGET_SET_CHECK[ownerName] && !TARGET_SET_CHECK[ownerName](ownerChar?.artifact_sets || ""));
  const cvTier = cv >= 40 ? "god" : cv >= 30 ? "high" : cv >= 20 ? "mid" : "low";
  const spec = ART_BUILD_SPECS[ownerName];
  const role = spec?.role || "crit";
  const rvRolls = calcUsefulRolls(ar, ownerName);
  const rvTier = rvRolls >= 7 ? "god" : rvRolls >= 5 ? "high" : rvRolls >= 3 ? "mid" : "low";
  const mainIssue = getSlotMainIssue(ar, ownerChar);

  let rerollVerdict = "none";
  let rerollReason = "";
  const rerollCost = isRareSlot ? 2 : 1;
  if (rarity === 5 && level >= 20 && hasDoubleCrit && badRolls >= 3) {
    if (isRareSlot && is4Liner && !isTempSet) {
      rerollVerdict = "go";
      rerollReason = "Đáng cứu ★";
    } else {
      rerollVerdict = "hold";
      if (isTempSet) rerollReason = "Bộ tạm · Giữ Bụi";
      else if (!isRareSlot) rerollReason = "Hoa/Lông · Farm mới";
      else rerollReason = "3 dòng gốc · Cân nhắc";
    }
  }

  return {
    ar,
    owner: ownerChar,
    slotShort,
    isRareSlot,
    rarity,
    level,
    cr,
    cd,
    cv,
    cvTier,
    role,
    rvRolls,
    rvTier,
    mainIssue,
    totRolls,
    crRolls,
    cdRolls,
    critRolls,
    badRolls,
    is4Liner,
    hasDoubleCrit,
    isCore,
    isTempSet,
    rerollVerdict,
    rerollReason,
    rerollCost,
  };
}

function evalAllArtifacts() {
  const out = [];
  (APP.data?.characters || []).forEach((c) => {
    (c.artifacts || []).forEach((ar) => {
      out.push(evalArtifact(ar, c));
    });
  });
  return out;
}

function findZeroResinSwaps(allArts) {
  const donors = allArts.filter((x) => x.rarity === 5 && x.level >= 20 && isSafeDonor(x.owner));
  const candidates = [];

  SWAP_TARGETS.forEach((targetName) => {
    const target = byName(targetName);
    const spec = ART_BUILD_SPECS[targetName];
    if (!target || !spec) return;
    const arts = target.artifacts || [];
    const setCounts = {};
    arts.forEach((a) => {
      const s = a.set || "";
      setCounts[s] = (setCounts[s] || 0) + 1;
    });
    const hasFiveSet = Object.values(setCounts).some((v) => v >= 5);
    const curER = parseStatNum(stat(target, "Hiệu Quả Nạp Nguyên Tố"));
    const erFloor = ER_FLOOR[targetName] || 0;
    const keyStat = KEY_STAT[targetName];

    arts.forEach((rawCur) => {
      const cur = evalArtifact(rawCur, target);
      const isOffSet = (setCounts[cur.ar.set] || 0) <= 1 || hasFiveSet;
      const curMain = shortStatName(cur.ar.main_stat);
      const curMainIssue = getSlotMainIssue(cur.ar, target);

      donors.forEach((cand) => {
        if (cand.slotShort !== cur.slotShort) return;
        const sameSet = cand.ar.set === cur.ar.set;
        if (!sameSet && !isOffSet) return;
        if (["Cát", "Ly", "Nón"].includes(cur.slotShort)) {
          const candMain = shortStatName(cand.ar.main_stat);
          if (!curMainIssue && candMain !== curMain) return;
          const allowed = spec.main?.[cur.slotShort];
          if (allowed && !allowed.includes(candMain)) return;
          if (getSlotMainIssue(cand.ar, { ...target, artifact_sets: target.artifact_sets || "" })) return;
        }

        const dCR = +(getPieceStatVal(cand.ar, "CR") - getPieceStatVal(cur.ar, "CR")).toFixed(1);
        const dCD = +(getPieceStatVal(cand.ar, "CD") - getPieceStatVal(cur.ar, "CD")).toFixed(1);
        const dER = +(getPieceStatVal(cand.ar, "ER") - getPieceStatVal(cur.ar, "ER")).toFixed(1);
        const dHP = +(getPieceStatVal(cand.ar, "HP%") - getPieceStatVal(cur.ar, "HP%")).toFixed(1);
        const dATK = +(getPieceStatVal(cand.ar, "ATK%") - getPieceStatVal(cur.ar, "ATK%")).toFixed(1);
        const dDEF = +(getPieceStatVal(cand.ar, "DEF%") - getPieceStatVal(cur.ar, "DEF%")).toFixed(1);
        const dEM = Math.round(getPieceStatVal(cand.ar, "EM") - getPieceStatVal(cur.ar, "EM"));

        if (erFloor > 0 && curER + dER < erFloor && dER < 0) return;
        if (keyStat && !curMainIssue) {
          const dKs = getPieceStatVal(cand.ar, keyStat) - getPieceStatVal(cur.ar, keyStat);
          if (dKs < 0) return;
        }

        const candRvForTarget = calcUsefulRolls(cand.ar, targetName);
        const cvGain = +(cand.cv - cur.cv).toFixed(1);
        const rvGain = candRvForTarget - cur.rvRolls;

        let kind = null;
        let headline = "";
        let score = 0;
        if (cur.level < 20 && (spec.role === "support" ? candRvForTarget >= 3 : (cand.cv >= 15 || candRvForTarget >= 4))) {
          kind = "fix";
          headline = `Thay +${cur.level} → +20`;
          score = 70 + cand.cv + rvGain * 6 + (sameSet ? 12 : 0);
        } else if (curMainIssue) {
          if (spec.role === "support" ? candRvForTarget >= 2 : (cand.cv >= 12 || candRvForTarget >= 4)) {
            kind = "fix";
            headline = `Sửa ${curMainIssue}`;
            score = 65 + Math.max(0, cvGain) + rvGain * 7 + (sameSet ? 10 : 0);
          }
        } else if (spec.role === "crit" && cvGain >= 10 && rvGain >= 0) {
          kind = sameSet ? "same" : "offset";
          headline = `+${cvGain.toFixed(1)} CV`;
          score = cvGain * 2 + (sameSet ? 12 : 0) + rvGain * 3;
        } else if (spec.role === "support" && rvGain >= 3) {
          kind = sameSet ? "same" : "offset";
          headline = `+${rvGain} dòng tốt`;
          score = rvGain * 14 + (sameSet ? 10 : 0) + Math.max(0, cvGain) * 0.3;
        }
        if (!kind) return;

        const deltas = [];
        const addDelta = (val, suf, thr) => {
          if (Math.abs(val) < thr) return;
          deltas.push({ text: `${val > 0 ? "+" : ""}${val}${suf}`, pos: val > 0 });
        };
        addDelta(dCR, "% CR", 1);
        addDelta(dCD, "% CD", 1);
        addDelta(dER, "% ER", 2);
        addDelta(dHP, "% HP", 2);
        addDelta(dATK, "% ATK", 2);
        addDelta(dDEF, "% DEF", 3);
        addDelta(dEM, " EM", 15);

        candidates.push({
          target,
          donor: cand.owner,
          cur,
          cand,
          sameSet,
          isOffSet,
          hasFiveSet,
          kind,
          headline,
          cvGain,
          rvGain,
          candRvForTarget,
          deltas,
          score,
        });
      });
    });
  });

  candidates.sort((a, b) => b.score - a.score || b.cvGain - a.cvGain || b.rvGain - a.rvGain);
  const usedDonors = new Set();
  const usedTargets = new Set();
  const perTargetCount = new Map();
  const usedFiveOffset = new Set();
  const picked = [];

  for (const item of candidates) {
    const dk = `${item.donor.name}::${item.cand.slotShort}`;
    const tk = `${item.target.name}::${item.cur.slotShort}`;
    if (usedDonors.has(dk) || usedTargets.has(tk)) continue;
    if ((perTargetCount.get(item.target.name) || 0) >= 2) continue;
    if (item.hasFiveSet && !item.sameSet) {
      if (usedFiveOffset.has(item.target.name)) continue;
      usedFiveOffset.add(item.target.name);
    }
    usedDonors.add(dk);
    usedTargets.add(tk);
    perTargetCount.set(item.target.name, (perTargetCount.get(item.target.name) || 0) + 1);
    picked.push(item);
  }
  return picked;
}

function auditCharArtifactsSmart() {
  const rows = [];
  (APP.data?.characters || []).forEach((c) => {
    const spec = ART_BUILD_SPECS[c.name];
    if ((c.level || 0) < 70 && !spec) return;
    if ((c.level || 0) < 70) return;
    const arts = c.artifacts || [];
    const missing = Math.max(0, 5 - arts.length);
    const lowArts = arts.filter((a) => Number(a.level || 0) < 20);
    const zeroCount = lowArts.filter((a) => Number(a.level || 0) === 0).length;
    const mainIssues = [];
    let weakestSlot = null;
    let weakestScore = Infinity;

    arts.forEach((a) => {
      const ev = evalArtifact(a, c);
      if (ev.mainIssue) mainIssues.push({ slot: ev.slotShort, msg: ev.mainIssue });
      if (spec) {
        const pieceScore = ev.level < 20 || ev.mainIssue
          ? -100 + ev.level
          : spec.role === "support"
            ? ev.rvRolls * 10 + (ev.isCore ? 0 : 0)
            : ev.cv + ev.rvRolls * 2;
        if (pieceScore < weakestScore) {
          weakestScore = pieceScore;
          weakestSlot = ev.slotShort;
        }
      }
    });

    const isCore = CHAR_BENCHMARKS[c.name]?.group === "core" || Boolean(spec);
    const hasIssues = missing > 0 || lowArts.length > 0 || mainIssues.length > 0;
    if (!hasIssues && !spec) return;

    rows.push({
      c,
      spec,
      missing,
      lowArts,
      zeroCount,
      mainIssues,
      weakestSlot,
      hasIssues,
      isCore: CHAR_BENCHMARKS[c.name]?.group === "core",
    });
  });

  rows.sort((a, b) => (
    Number(b.hasIssues) - Number(a.hasIssues) ||
    Number(b.isCore) - Number(a.isCore) ||
    b.mainIssues.length - a.mainIssues.length ||
    b.missing - a.missing ||
    b.zeroCount - a.zeroCount ||
    b.lowArts.length - a.lowArts.length ||
    (b.c.level || 0) - (a.c.level || 0)
  ));
  return rows;
}

function evalDomainPlans() {
  return DOMAIN_PLANS.map((dom) => ({
    ...dom,
    rows: dom.targets.map((tg) => {
      const c = byName(tg.char);
      const re = new RegExp(tg.match, "i");
      const need = tg.need || 4;
      const count = (c?.artifacts || []).filter((a) => re.test(a.set || "")).length;
      const clamped = Math.min(need, count);
      const tone = clamped >= need ? "ok" : clamped >= Math.ceil(need / 2) ? "warn" : "bad";
      return { ...tg, c, count, need, pct: Math.round((clamped / need) * 100), tone, setMeta: SET_META[tg.setKey] };
    }),
  }));
}

function renderRingGauge(pct, colorVar, label, size = 44) {
  const r = (size / 2) - 4;
  const circ = +(2 * Math.PI * r).toFixed(2);
  const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
  const offset = +(circ * (1 - clamped / 100)).toFixed(2);
  const cx = size / 2;
  return `
    <div class="ring-wrap" style="width:${size}px;height:${size}px;">
      <svg viewBox="0 0 ${size} ${size}" class="ring-svg" aria-hidden="true">
        <circle cx="${cx}" cy="${cx}" r="${r}" class="ring-bg" />
        <circle cx="${cx}" cy="${cx}" r="${r}" class="ring-fg" style="stroke:${colorVar};stroke-dasharray:${circ};stroke-dashoffset:${offset};" />
      </svg>
      <span class="ring-lbl">${esc(label)}</span>
    </div>
  `;
}

function renderSubstatMiniGrid(subs) {
  return `<div class="rc-subs">${(subs || [])
    .map((sp) => {
      const label = shortStatName(sp.name);
      const isCrit = label === "CR" || label === "CD";
      const isGood = isCrit || label === "ER" || label === "EM" || label.endsWith("%");
      const cls = isCrit ? "is-crit" : isGood ? "is-good" : "is-flat";
      const rolls = Math.max(0, Number(sp.rolls || 0));
      const pips = Array.from({ length: Math.min(5, rolls + 1) }, (_, i) => `<i class="rc-pip ${i === 0 ? "pip-base" : "pip-up"}"></i>`).join("");
      return `
        <div class="rc-sub ${cls}">
          <div class="rc-sub-top">
            <span class="rc-sub-k">${esc(label)}</span>
            <strong class="rc-sub-v">+${esc(sp.value)}</strong>
          </div>
          <div class="rc-ticks" title="${rolls} lần nâng">${pips}</div>
        </div>
      `;
    })
    .join("")}</div>`;
}

function renderRollDots(critRolls, badRolls) {
  const dots = [];
  for (let i = 0; i < critRolls; i++) dots.push(`<i class="roll-dot dot-crit"></i>`);
  for (let i = 0; i < badRolls; i++) dots.push(`<i class="roll-dot dot-bad"></i>`);
  const tot = critRolls + badRolls;
  return `<div class="roll-meter" title="${critRolls} lần vào CR/CD · ${badRolls} lần lệch"><span class="roll-dots">${dots.join("")}</span><small>${critRolls}/${tot} Crit</small></div>`;
}

const FIVE_SLOT_ORDER = ["Hoa", "Lông", "Cát", "Ly", "Nón"];

function renderVisualSlotTiles(char, auditRow) {
  const bySlot = new Map();
  (char?.artifacts || []).forEach((ar) => {
    bySlot.set(SLOT_SHORT_MAP[ar.slot] || ar.slot, ar);
  });
  const weakSlot = auditRow?.weakestSlot;
  const spec = auditRow?.spec;
  return `<div class="slot-tile-strip">${FIVE_SLOT_ORDER.map((sl) => {
    const ar = bySlot.get(sl);
    if (!ar) {
      return `
        <div class="slot-tile tile-miss" title="Thiếu ${sl}">
          <span class="st-empty">+</span>
          <span class="st-slot">${sl}</span>
        </div>
      `;
    }
    const lvl = Number(ar.level || 0);
    const isLow = lvl < 20;
    const ev = evalArtifact(ar, char);
    const isWrong = Boolean(ev.mainIssue);
    const isWeak = !isWrong && !isLow && weakSlot === sl;
    const cls = isWrong ? "tile-wrong" : isLow ? "tile-low" : isWeak ? "tile-weak" : "tile-ok";
    const metric = spec?.role === "support" ? `${ev.rvRolls}d` : `${ev.cv.toFixed(0)}cv`;
    const tip = [
      `${sl} ${shortStatName(ar.main_stat)} (${ar.set})`,
      `+${lvl}`,
      `${ev.cv.toFixed(1)} CV`,
      `${ev.rvRolls} dòng hữu ích`,
      ev.mainIssue ? `⚠ ${ev.mainIssue}` : isWeak ? "Khe yếu nhất" : "",
    ].filter(Boolean).join(" · ");
    return `
      <div class="slot-tile ${cls}" title="${esc(tip)}">
        ${ar.icon ? `<img src="${esc(ar.icon)}" alt="${esc(sl)}" loading="lazy" referrerpolicy="no-referrer" />` : `<span class="st-empty">${sl}</span>`}
        <span class="st-lv ${isWrong ? "lv-wrong" : isLow ? "lv-bad" : ""}">${isWrong ? "!" : `+${lvl}`}</span>
        <span class="st-slot">${sl} <em class="st-metric">${metric}</em></span>
      </div>
    `;
  }).join("")}</div>`;
}

function renderCvDistBar(allArts) {
  const tot = allArts.length || 1;
  const bGod = allArts.filter((x) => x.cv >= 40).length;
  const bHigh = allArts.filter((x) => x.cv >= 30 && x.cv < 40).length;
  const bMid = allArts.filter((x) => x.cv >= 20 && x.cv < 30).length;
  const bLow = allArts.filter((x) => x.cv < 20).length;
  const segs = [
    { cls: "seg-god", cnt: bGod, label: "40+ CV", pct: (bGod / tot) * 100 },
    { cls: "seg-high", cnt: bHigh, label: "30–39 CV", pct: (bHigh / tot) * 100 },
    { cls: "seg-mid", cnt: bMid, label: "20–29 CV", pct: (bMid / tot) * 100 },
    { cls: "seg-low", cnt: bLow, label: "<20 CV", pct: (bLow / tot) * 100 },
  ];
  const slotAvgs = FIVE_SLOT_ORDER.map((sl) => {
    const sub = allArts.filter((x) => x.slotShort === sl && x.level >= 20);
    const avg = sub.length ? (sub.reduce((a, b) => a + b.cv, 0) / sub.length).toFixed(1) : "0.0";
    return `<span class="slot-avg-pill"><b>${sl}</b> ${avg}</span>`;
  }).join("");

  return `
    <div class="cv-dist-card">
      <div class="cv-dist-top">
        <div class="cv-dist-legend">
          ${segs.map((s) => `<span class="cv-leg-item"><i class="${s.cls}"></i>${s.label} <b>${s.cnt}</b></span>`).join("")}
        </div>
        <div class="slot-avg-strip" title="CV trung bình mảnh +20 theo khe">${slotAvgs}</div>
      </div>
      <div class="cv-stacked-bar">
        ${segs.map((s) => (s.cnt > 0 ? `<div class="cv-seg ${s.cls}" style="width:${s.pct.toFixed(2)}%" title="${s.label}: ${s.cnt} món (${Math.round(s.pct)}%)"></div>` : "")).join("")}
      </div>
    </div>
  `;
}

function renderRelicCard(x, mode = "vault") {
  const isSup = x.role === "support" && mode !== "reroll";
  const tierAura = mode === "reroll"
    ? (x.rerollVerdict === "go" ? "rc-go" : "rc-hold")
    : `rc-${isSup ? x.rvTier : x.cvTier}`;
  const mainPill = isSup
    ? `<span class="cv-pill cv-${x.rvTier}">${x.rvRolls} dòng tốt</span>`
    : `<span class="cv-pill cv-${x.cvTier}">${x.cv.toFixed(1)} CV</span>`;
  const subPill = x.is4Liner
    ? `<span class="four-pill is-4">4 dòng</span>`
    : mode === "reroll"
      ? `<span class="four-pill">3 dòng</span>`
      : isSup
        ? `<span class="four-pill">${x.cv.toFixed(0)} CV</span>`
        : `<span class="four-pill">${x.rvRolls} dòng tốt</span>`;
  return `
    <article class="relic-card ${tierAura}" data-open-char="${esc(x.owner.name)}">
      <div class="rc-head">
        <div class="rc-ico-wrap">
          ${x.ar.icon ? `<img class="rc-ico" src="${esc(x.ar.icon)}" alt="${esc(x.slotShort)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
          ${x.owner.icon ? `<img class="rc-owner" src="${esc(x.owner.icon)}" alt="${esc(x.owner.name)}" title="${esc(x.owner.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
        </div>
        <div class="rc-title">
          <div class="rc-main-row">
            <strong>${esc(shortStatName(x.ar.main_stat))} ${esc(x.ar.main_val)}</strong>
            <span class="rc-lvl ${x.level < 20 ? "is-low" : ""}">+${esc(x.level)}</span>
          </div>
          <small>${esc(x.owner.name)} · ${esc(x.slotShort)} · ${esc(x.ar.set)}</small>
        </div>
        <div class="rc-badges">
          ${mainPill}
          ${subPill}
        </div>
      </div>
      ${mode === "reroll" ? `<div class="rc-roll-strip">${renderRollDots(x.critRolls, x.badRolls)}<span class="rc-leak-tag">Lệch ${x.badRolls}</span></div>` : ""}
      ${renderSubstatMiniGrid(x.ar.substats)}
      ${mode === "reroll" ? `<div class="rc-footer ${x.rerollVerdict === "go" ? "is-go" : "is-hold"}"><span>${esc(x.rerollReason)}</span><b>${x.rerollCost} Bụi</b></div>` : ""}
    </article>
  `;
}

function renderSwapSubLine(subs, wantList) {
  const want = new Set(wantList || ["CR", "CD", "ATK%", "ER", "EM"]);
  return (subs || [])
    .map((s) => {
      const k = shortStatName(s.name);
      const cls = (k === "CR" || k === "CD") ? "is-crit" : want.has(k) ? "is-good" : "is-flat";
      return `<span class="sw-sub ${cls}">${esc(k)} +${esc(s.value)}</span>`;
    })
    .join("");
}

function renderSwapCard(sw) {
  const el = sw.target.element || "Geo";
  const spec = ART_BUILD_SPECS[sw.target.name];
  const scopeTag = sw.kind === "fix"
    ? `<span class="art-flag flag-bad">Sửa lỗi</span>`
    : sw.sameSet
      ? `<span class="art-flag flag-ok">Cùng bộ</span>`
      : `<span class="art-flag flag-warn">Off-set</span>`;
  const curMetric = spec?.role === "support" ? `${sw.cur.rvRolls} dòng` : `${sw.cur.cv.toFixed(1)} CV`;
  const newMetric = spec?.role === "support" ? `${sw.candRvForTarget} dòng` : `${sw.cand.cv.toFixed(1)} CV`;

  return `
    <article class="swap-card" style="--el: var(--el-${esc(el)}, 211,188,142);">
      <div class="swap-head">
        <div class="swap-target" data-open-char="${esc(sw.target.name)}">
          ${sw.target.icon ? `<img class="swap-face" src="${esc(sw.target.icon)}" alt="${esc(sw.target.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
          <div>
            <strong>${esc(sw.target.name)} · ${esc(sw.cur.slotShort)}</strong>
            <small>${sw.sameSet ? `Giữ nguyên bộ ${esc(sw.cand.ar.set)}` : sw.hasFiveSet ? `Đang 5pc → lắp Off-set giữ nguyên 4pc` : `Khe Off-set tự do`}</small>
          </div>
        </div>
        <div class="swap-head-right">
          ${scopeTag}
          <span class="swap-gain-pill">${esc(sw.headline)}</span>
        </div>
      </div>

      <div class="swap-pair">
        <div class="swap-box is-cur" data-open-char="${esc(sw.target.name)}">
          <div class="sb-top">
            <span class="sb-role">Đang đeo</span>
            <span class="sb-metric">${esc(curMetric)}</span>
          </div>
          <div class="sb-piece">
            ${sw.cur.ar.icon ? `<img src="${esc(sw.cur.ar.icon)}" alt="" loading="lazy" referrerpolicy="no-referrer" />` : ""}
            <div>
              <strong>${esc(shortStatName(sw.cur.ar.main_stat))} ${esc(sw.cur.ar.main_val)} <em>+${sw.cur.level}</em></strong>
              <small>${esc(sw.cur.ar.set)}</small>
            </div>
          </div>
          <div class="swap-subs-line">${renderSwapSubLine(sw.cur.ar.substats, spec?.wantSubs)}</div>
        </div>

        <div class="swap-arrow" aria-hidden="true">→</div>

        <div class="swap-box is-new" data-open-char="${esc(sw.donor.name)}">
          <div class="sb-top">
            <span class="sb-role">Lấy từ <b>${esc(sw.donor.name)}</b> (Lv.${sw.donor.level})</span>
            <span class="sb-metric is-up">${esc(newMetric)}</span>
          </div>
          <div class="sb-piece">
            ${sw.cand.ar.icon ? `<img src="${esc(sw.cand.ar.icon)}" alt="" loading="lazy" referrerpolicy="no-referrer" />` : ""}
            <div>
              <strong>${esc(shortStatName(sw.cand.ar.main_stat))} ${esc(sw.cand.ar.main_val)} <em>+${sw.cand.level}</em></strong>
              <small>${esc(sw.cand.ar.set)}</small>
            </div>
          </div>
          <div class="swap-subs-line">${renderSwapSubLine(sw.cand.ar.substats, spec?.wantSubs)}</div>
        </div>
      </div>
      ${sw.deltas?.length ? `<div class="swap-deltas">${sw.deltas.map((d) => `<span class="sw-delta ${d.pos ? "is-pos" : "is-neg"}">${esc(d.text)}</span>`).join("")}</div>` : ""}
    </article>
  `;
}

function renderArtifactsView() {
  const allArts = evalAllArtifacts();
  const swaps = findZeroResinSwaps(allArts);
  const sameSetCount = swaps.filter((s) => s.sameSet).length;
  const fixSwapCount = swaps.filter((s) => s.kind === "fix").length;

  const auditAll = auditCharArtifactsSmart();
  const issueChars = auditAll.filter((r) => r.hasIssues);
  const wrongMainTotal = issueChars.reduce((acc, r) => acc + r.mainIssues.length, 0);
  const lowPiecesCount = issueChars.reduce((acc, r) => acc + r.lowArts.length + r.missing, 0);
  const cleanPct = auditAll.length ? Math.round(((auditAll.length - issueChars.length) / auditAll.length) * 100) : 100;

  const rerollAll = allArts
    .filter((x) => x.rerollVerdict !== "none")
    .sort((a, b) => (a.rerollVerdict === "go" ? 0 : 1) - (b.rerollVerdict === "go" ? 0 : 1) || b.is4Liner - a.is4Liner || b.badRolls - a.badRolls || b.cv - a.cv);
  const goCount = rerollAll.filter((x) => x.rerollVerdict === "go").length;
  const topCvCount = allArts.filter((x) => x.cv >= 30).length;
  const topCvPct = allArts.length ? Math.round((topCvCount / allArts.length) * 100) : 0;
  const fourLinerCount = allArts.filter((x) => x.is4Liner).length;

  const domains = evalDomainPlans();
  const totalDomainPieces = domains.slice(0, 3).reduce((acc, d) => acc + d.rows.reduce((a, r) => a + r.need, 0), 0);
  const haveDomainPieces = domains.slice(0, 3).reduce((acc, d) => acc + d.rows.reduce((a, r) => a + Math.min(r.need, r.count), 0), 0);
  const domPct = totalDomainPieces ? Math.round((haveDomainPieces / totalDomainPieces) * 100) : 0;
  const pendingDomainChars = domains.slice(0, 3).reduce((acc, d) => acc + d.rows.filter((r) => r.count < r.need).length, 0);

  const tabCards = [
    { key: "swap", cls: "kpi-ok", color: "var(--ok)", pct: Math.min(100, swaps.length * 8), ring: `${swaps.length}`, title: "Tráo Đồ 0 Nhựa", val: `${swaps.length} kèo đổi`, sub: `${sameSetCount} cùng bộ · ${fixSwapCount} sửa lỗi` },
    { key: "audit", cls: "kpi-bad", color: "var(--bad)", pct: cleanPct, ring: `${cleanPct}%`, title: "Lỗi Build & Khe Yếu", val: `${issueChars.length} NV lỗi`, sub: `${wrongMainTotal} sai dòng · ${lowPiecesCount} thiếu/<20` },
    { key: "domains", cls: "kpi-gold", color: "var(--gold)", pct: domPct, ring: `${haveDomainPieces}/${totalDomainPieces}`, title: "Bí Cảnh & Khóa Đồ", val: `${pendingDomainChars} NV chờ`, sub: "Tiến độ x/4 + bảng khóa" },
    { key: "vault", cls: "kpi-warn", color: "var(--warn)", pct: topCvPct, ring: `${topCvPct}%`, title: "Kho & Bụi Khai Sáng", val: `${goCount} đáng cứu`, sub: `${allArts.length} món · ${topCvCount} món ≥30 CV` },
  ];

  let bodyHtml = "";

  if (APP.artTab === "swap") {
    const sFilters = [
      ["all", `Tất cả (${swaps.length})`],
      ["fix", `Sửa lỗi / +0 (${swaps.filter((s) => s.kind === "fix").length})`],
      ["same", `Cùng bộ (${swaps.filter((s) => s.kind !== "fix" && s.sameSet).length})`],
      ["offset", `Khe Off-set (${swaps.filter((s) => s.kind !== "fix" && !s.sameSet).length})`],
    ];
    const shownSwaps = swaps.filter((s) => {
      if (APP.artSwapFilter === "fix") return s.kind === "fix";
      if (APP.artSwapFilter === "same") return s.kind !== "fix" && s.sameSet;
      if (APP.artSwapFilter === "offset") return s.kind !== "fix" && !s.sameSet;
      return true;
    });
    bodyHtml = `
      <div class="art-rule-bar">
        <strong>Tráo Đồ 0 Nhựa:</strong> Chỉ mượn mảnh 5★ +20 từ <b>dự bị bỏ kho</b> (không đụng 5★ Lv.80+ hay NV Nhà Hát), giữ nguyên bộ 4pc, khóa dòng chính hợp lệ và không làm tụt ngưỡng Nạp (ER).
      </div>
      <div class="art-controls">
        <div class="filter-group">
          ${sFilters.map(([k, lbl]) => `<button type="button" class="filter-btn ${APP.artSwapFilter === k ? "active" : ""}" data-art-swap-filter="${k}">${esc(lbl)}</button>`).join("")}
        </div>
      </div>
      ${shownSwaps.length ? `<div class="swap-grid">${shownSwaps.map(renderSwapCard).join("")}</div>` : `<div class="empty-done">Không còn kèo tráo đồ nào khớp bộ lọc này.</div>`}
    `;
  } else if (APP.artTab === "audit") {
    const auditFilters = [
      ["issues", `Có lỗi cần sửa (${issueChars.length})`],
      ["core", `Tất cả NV chính · Soi khe yếu (${auditAll.filter((r) => r.spec).length})`],
    ];
    const shownRows = APP.artAuditFilter === "core" ? auditAll.filter((r) => r.spec) : issueChars;
    const coreAudit = shownRows.filter((r) => r.isCore || r.spec);
    const otherAudit = shownRows.filter((r) => !r.isCore && !r.spec);

    const renderAuditGroup = (title, toneCls, rows) => {
      if (!rows.length) return "";
      return `
        <section class="art-group-block">
          <div class="art-group-head">
            <h3 class="${toneCls}">${esc(title)} <em>(${rows.length})</em></h3>
            <span>Chấm than (!) = sai dòng chính · Viền tím = khe yếu nhất nên thay trước</span>
          </div>
          <div class="art-char-grid">
            ${rows
              .map((r) => {
                const el = r.c.element || "Geo";
                const flags = [];
                if (r.mainIssues.length > 0) flags.push(`<span class="art-flag flag-bad">${r.mainIssues.length} sai dòng</span>`);
                if (r.missing > 0) flags.push(`<span class="art-flag flag-bad">Thiếu ${r.missing}</span>`);
                if (r.zeroCount > 0) flags.push(`<span class="art-flag flag-bad">${r.zeroCount} món +0</span>`);
                const midLow = r.lowArts.filter((a) => Number(a.level || 0) > 0).length;
                if (midLow > 0) flags.push(`<span class="art-flag flag-warn">${midLow} chưa +20</span>`);
                if (!flags.length && r.weakestSlot) flags.push(`<span class="art-flag flag-purple">Yếu: ${esc(r.weakestSlot)}</span>`);
                const issueLine = r.mainIssues.length
                  ? `Cần đổi: ${r.mainIssues.map((m) => m.msg).join(" · ")}`
                  : r.weakestSlot
                    ? `Khe yếu nhất hiện tại: ${r.weakestSlot} (ưu tiên thay/farm trước)`
                    : "";
                return `
                  <article class="art-char-card" style="--el: var(--el-${esc(el)}, 211,188,142);" data-open-char="${esc(r.c.name)}">
                    ${r.c.splash ? `<img class="acc-splash" src="${esc(r.c.splash)}" alt="" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                    <div class="acc-inner">
                      <div class="acc-head">
                        <div class="acc-id">
                          ${r.c.icon ? `<img class="acc-avatar" src="${esc(r.c.icon)}" alt="${esc(r.c.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                          <div>
                            <strong>${esc(r.c.name)}${r.isCore ? ` <em class="core-dot">★</em>` : ""}</strong>
                            <small>Lv.${esc(r.c.level)} C${esc(r.c.constellation)} · ${esc(r.c.artifact_sets || "Chưa có bộ")}</small>
                          </div>
                        </div>
                        <div class="art-fix-flags">${flags.join("")}</div>
                      </div>
                      ${renderVisualSlotTiles(r.c, r)}
                      ${issueLine ? `<div class="acc-issues-line ${r.mainIssues.length ? "is-bad" : ""}">${esc(issueLine)}</div>` : ""}
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    };

    bodyHtml = `
      <div class="art-controls">
        <div class="filter-group">
          ${auditFilters.map(([k, lbl]) => `<button type="button" class="filter-btn ${APP.artAuditFilter === k ? "active" : ""}" data-art-audit-filter="${k}">${esc(lbl)}</button>`).join("")}
        </div>
      </div>
      ${
        shownRows.length
          ? `${renderAuditGroup("★ Nhân vật ưu tiên & Build chính", "tone-bad-txt", coreAudit)}${renderAuditGroup("Nhân vật Lv.70+ khác (Nhà Hát / Dự bị)", "tone-muted-txt", otherAudit)}`
          : `<div class="empty-done">✓ Toàn bộ nhân vật đã đúng dòng chính và đủ 5 món +20!</div>`
      }
    `;
  } else if (APP.artTab === "domains") {
    bodyHtml = `
      <div class="domain-grid">
        ${domains
          .map((dom) => {
            const uniqIcons = [...new Set(dom.rows.map((r) => r.setMeta?.icon).filter(Boolean))].slice(0, 3);
            const keepHtml = (dom.lootRules?.keep || [])
              .map((k) => `<div class="dl-row"><span class="dl-set-tag">${esc(k.set)}</span><span>${esc(k.text)}</span></div>`)
              .join("");
            return `
              <article class="domain-card">
                <div class="domain-head">
                  <div class="domain-head-left">
                    ${uniqIcons.length ? `<div class="domain-set-icons">${uniqIcons.map((u) => `<img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer" />`).join("")}</div>` : ""}
                    <div>
                      <h3>${esc(dom.title)}</h3>
                      <small>${esc(dom.note)}</small>
                    </div>
                  </div>
                  <span class="act-tag ${esc(dom.tone)}">${esc(dom.tag)}</span>
                </div>
                <div class="domain-char-grid">
                  ${dom.rows
                    .map((r) => {
                      const ringCol = r.tone === "ok" ? "var(--ok)" : r.tone === "warn" ? "var(--warn)" : "var(--bad)";
                      return `
                        <div class="domain-tile" data-open-char="${esc(r.char)}">
                          ${r.c?.icon ? `<img class="dt-face" src="${esc(r.c.icon)}" alt="${esc(r.char)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                          <div class="dt-info">
                            <strong>${esc(r.char)}</strong>
                            <small>${esc(r.setMeta?.short || r.match)}</small>
                          </div>
                          ${renderRingGauge(r.pct, ringCol, `${r.count}/${r.need}`, 36)}
                        </div>
                      `;
                    })
                    .join("")}
                </div>
                ${
                  dom.lootRules
                    ? `<div class="domain-loot-box">
                        <div class="dl-title">Khóa ngay khi farm xong:</div>
                        ${keepHtml}
                        ${dom.lootRules.trash ? `<div class="dl-trash">${esc(dom.lootRules.trash)}</div>` : ""}
                      </div>`
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  } else {
    const vModes = [
      ["all", `Tất cả kho (${allArts.length})`],
      ["go", `★ Đáng dùng Bụi (${goCount})`],
      ["reroll", `Lệch Crit (${rerollAll.length})`],
      ["four", `4 dòng gốc (${fourLinerCount})`],
    ];
    const slotBtns = [
      ["all", "Tất cả khe"],
      ["Hoa", "Hoa"],
      ["Lông", "Lông"],
      ["Cát", "Cát"],
      ["Ly", "Ly"],
      ["Nón", "Nón"],
    ];
    const sortBtns = [
      ["cv_desc", "CV ↓"],
      ["rv_desc", "Dòng tốt ↓"],
      ["rolls_desc", "4 dòng ↓"],
      ["lvl_asc", "Cấp ↑"],
    ];
    const setCounts = new Map();
    const charCounts = new Map();
    allArts.forEach((x) => {
      const s = x.ar.set || "Khác";
      setCounts.set(s, (setCounts.get(s) || 0) + 1);
      const cn = x.owner.name;
      charCounts.set(cn, (charCounts.get(cn) || 0) + 1);
    });
    const setOpts = [...setCounts.entries()].sort((a, b) => b[1] - a[1]);
    const charOpts = [...charCounts.entries()].sort((a, b) => a[0].localeCompare(b[0]));

    const basePool = APP.artVaultMode === "go"
      ? rerollAll.filter((x) => x.rerollVerdict === "go")
      : APP.artVaultMode === "reroll"
        ? rerollAll
        : APP.artVaultMode === "four"
          ? allArts.filter((x) => x.is4Liner)
          : allArts;

    const filtered = basePool
      .filter((x) => APP.artSlot === "all" || x.slotShort === APP.artSlot)
      .filter((x) => APP.artSet === "all" || x.ar.set === APP.artSet)
      .filter((x) => APP.artChar === "all" || x.owner.name === APP.artChar)
      .sort((a, b) => {
        if (APP.artSort === "rv_desc") return b.rvRolls - a.rvRolls || b.cv - a.cv;
        if (APP.artSort === "rolls_desc") return Number(b.is4Liner) - Number(a.is4Liner) || b.critRolls - a.critRolls || b.cv - a.cv;
        if (APP.artSort === "lvl_asc") return a.level - b.level || b.cv - a.cv;
        return b.cv - a.cv || b.rvRolls - a.rvRolls;
      });
    const visible = filtered.slice(0, APP.artLimit);
    const cardMode = APP.artVaultMode === "go" || APP.artVaultMode === "reroll" ? "reroll" : "vault";

    bodyHtml = `
      ${renderCvDistBar(allArts)}
      <div class="art-controls">
        <div class="filter-group">
          ${vModes.map(([k, lbl]) => `<button type="button" class="filter-btn ${APP.artVaultMode === k ? "active" : ""}" data-art-vmode="${k}">${esc(lbl)}</button>`).join("")}
        </div>
        <div class="filter-group">
          ${sortBtns.map(([k, lbl]) => `<button type="button" class="filter-btn ${APP.artSort === k ? "active" : ""}" data-art-sort="${k}">${esc(lbl)}</button>`).join("")}
        </div>
      </div>
      ${
        cardMode === "reroll"
          ? `<div class="art-rule-bar"><strong>Quy tắc Bụi Khai Sáng:</strong> Chỉ dùng cho <b>Cát / Ly / Nón</b> đúng bộ cuối · <b>4 dòng gốc</b> · lệch ≥3 chấm (2 Bụi). Không tốn Bụi vào bộ tạm!</div>`
          : ""
      }
      <div class="art-controls">
        <div class="filter-group">
          ${slotBtns.map(([k, lbl]) => `<button type="button" class="filter-btn ${APP.artSlot === k ? "active" : ""}" data-art-slot="${esc(k)}">${esc(lbl)}</button>`).join("")}
        </div>
        <div class="filter-group">
          <select class="art-select" data-art-char aria-label="Lọc theo nhân vật">
            <option value="all" ${APP.artChar === "all" ? "selected" : ""}>Tất cả NV (${charOpts.length})</option>
            ${charOpts.map(([name, cnt]) => `<option value="${esc(name)}" ${APP.artChar === name ? "selected" : ""}>${esc(name)} (${cnt})</option>`).join("")}
          </select>
          <select class="art-select" data-art-set aria-label="Lọc theo bộ Thánh Di Vật">
            <option value="all" ${APP.artSet === "all" ? "selected" : ""}>Tất cả bộ (${setOpts.length})</option>
            ${setOpts.map(([name, cnt]) => `<option value="${esc(name)}" ${APP.artSet === name ? "selected" : ""}>${esc(name)} (${cnt})</option>`).join("")}
          </select>
        </div>
      </div>
      ${visible.length ? `<div class="relic-grid">${visible.map((x) => renderRelicCard(x, cardMode)).join("")}</div>` : `<div class="empty-done">Không có Thánh Di Vật nào khớp bộ lọc.</div>`}
      ${filtered.length > APP.artLimit ? `<div class="art-more-wrap"><button type="button" class="art-more-btn" data-art-more="1">Xem thêm (+36 · đang hiện ${visible.length}/${filtered.length})</button></div>` : ""}
    `;
  }

  return `
    <div class="art-tab-cards">
      ${tabCards
        .map(
          (tc) => `
            <button type="button" class="art-tab-card ${tc.cls} ${APP.artTab === tc.key ? "active" : ""}" data-art-tab="${tc.key}">
              ${renderRingGauge(tc.pct, tc.color, tc.ring, 46)}
              <div class="atc-body">
                <span class="atc-title">${esc(tc.title)}</span>
                <strong>${esc(tc.val)}</strong>
                <small>${esc(tc.sub)}</small>
              </div>
            </button>
          `
        )
        .join("")}
    </div>

    ${bodyHtml}
  `;
}

function renderViewBar() {
  const allTasks = [...ACTIONS, ...SURPLUS_WEAPONS, ...COLLECT_WEAPONS];
  const total = allTasks.length;
  const doneCount = allTasks.filter((a) => APP.done[a.id]).length;
  const pct = Math.round((doneCount / total) * 100);
  const pendingCount = total - doneCount;
  const benchCount = Object.keys(CHAR_BENCHMARKS).length;
  const artCount = (APP.data?.characters || []).reduce((acc, c) => acc + (c.artifacts?.length || 0), 0);

  return `
    <div class="view-bar">
      <nav class="view-tabs">
        <button class="view-tab ${APP.view === "tracker" ? "active" : ""}" data-view="tracker">Việc Làm (${pendingCount})</button>
        <button class="view-tab ${APP.view === "bench" ? "active" : ""}" data-view="bench">Chỉ Số (${benchCount})</button>
        <button class="view-tab ${APP.view === "artifacts" ? "active" : ""}" data-view="artifacts">TDV (${artCount})</button>
        <button class="view-tab ${APP.view === "stage" ? "active" : ""}" data-view="stage">Đội Hình</button>
        <button class="view-tab ${APP.view === "power" ? "active" : ""}" data-view="power">Sức Mạnh (${getDynamicTeams().length})</button>
        <button class="view-tab ${APP.view === "week" ? "active" : ""}" data-view="week">Lịch 7 Ngày</button>
      </nav>
      <div class="progress-inline">
        <span><strong>${doneCount}/${total}</strong> xong</span>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
      </div>
    </div>
  `;
}

function renderActionBucket(title, sub, cls, items) {
  const filtered = APP.filter === "pending" ? items.filter((a) => !APP.done[a.id]) : items;
  if (filtered.length === 0) return "";

  return `
    <section class="bucket ${cls}">
      <div class="bucket-head">
        <h2>${esc(title)} <em>(${filtered.length})</em></h2>
        <span>${esc(sub)}</span>
      </div>
      <div class="action-table">
        ${filtered
          .map((a) => {
            const c = byName(a.name);
            const fromC = a.swapFrom ? byName(a.swapFrom) : null;
            const w = fromC ? fromC.weapon : c?.weapon;
            const s = a.setKey ? SET_META[a.setKey] : null;
            const isDone = !!APP.done[a.id];

            const weaponChip = `
              <div class="gear-pill">
                ${fromC?.icon ? `<img class="mini-face" src="${esc(fromC.icon)}" title="Từ ${esc(a.swapFrom)}" referrerpolicy="no-referrer" /><span class="swap-arrow">→</span>` : ""}
                ${w?.icon ? `<img class="gear-ico" src="${esc(w.icon)}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                <span class="gear-txt">${a.swapFrom ? `Đổi ${esc(w?.name || "")}` : `${esc(w?.name || "-")} · R${esc(w?.refinement || 1)} Lv.${esc(w?.level || 1)}`}</span>
              </div>`;

            const artChip = s
              ? `<div class="gear-pill">
                  <img class="gear-ico" src="${esc(s.icon)}" alt="${esc(s.name)}" loading="lazy" referrerpolicy="no-referrer" />
                  <span class="gear-txt">${esc(s.short || s.name)}</span>
                </div>`
              : `<div class="gear-pill is-ok"><span class="gear-txt">TDV ổn ✓</span></div>`;

            return `
              <div class="action-row ${isDone ? "done" : ""}" data-open-char="${esc(a.name)}">
                <div class="col-char">
                  <input type="checkbox" data-act-id="${esc(a.id)}" ${isDone ? "checked" : ""} aria-label="Hoàn thành ${esc(a.name)}" />
                  ${c?.icon ? `<img src="${esc(c.icon)}" alt="${esc(a.name)}" referrerpolicy="no-referrer" />` : ""}
                  <div class="char-id">
                    <strong>${esc(a.name)}</strong>
                    <small>Lv.${esc(c?.level ?? "-")} · C${esc(c?.constellation ?? "-")} · ${esc(c?.talent_levels ?? "")}</small>
                  </div>
                </div>
                <div class="col-main">
                  <div class="main-top">
                    <strong class="short-fix">${esc(getActionShortFix(a, c))}</strong>
                    ${a.tag ? `<span class="act-tag ${tagTone(a.tag)}">${esc(a.tag)}</span>` : ""}
                  </div>
                  ${c ? `<div class="char-live-stat">${esc(compactStats(c))}</div>` : ""}
                </div>
                <div class="col-gear-compact">
                  ${weaponChip}
                  ${artChip}
                </div>
                <span class="row-chevron" aria-hidden="true">›</span>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderSurplusBucket() {
  const filtered = APP.filter === "pending" ? SURPLUS_WEAPONS.filter((s) => !APP.done[s.id]) : SURPLUS_WEAPONS;
  if (filtered.length === 0) return "";

  return `
    <section class="bucket bucket-surplus">
      <div class="bucket-head">
        <h2>Xoay Vòng Vũ Khí <em>(${filtered.length})</em></h2>
        <span>Tận dụng đồ Lv.60–90 đang có giữa các nhân vật</span>
      </div>
      <div class="action-table">
        ${filtered
          .map((s) => {
            const fromC = s.from ? byName(s.from) : null;
            const toC = s.to ? byName(s.to) : null;
            const w = s.customWeapon || fromC?.weapon;
            const isDone = !!APP.done[s.id];

            const fromHtml = fromC
              ? `<span class="sflow-char clickable-face" data-open-char="${esc(s.from)}" title="${esc(s.from)}">
                  ${fromC.icon ? `<img src="${esc(fromC.icon)}" alt="${esc(s.from)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                  <span>${esc(s.from)}</span>
                </span>`
              : `<span class="sflow-vault">${esc(s.fromLabel || "Túi đồ")}</span>`;

            const destHtml = toC
              ? `<span class="sflow-char clickable-face" data-open-char="${esc(s.to)}" title="${esc(s.to)}">
                  <img src="${esc(toC.icon)}" alt="${esc(s.to)}" loading="lazy" referrerpolicy="no-referrer" />
                  <strong>${esc(s.to)}</strong>
                </span>`
              : `<span class="sflow-vault">Kho dự phòng</span>`;

            return `
              <div class="surplus-row ${isDone ? "done" : ""}">
                <div class="col-sw">
                  <input type="checkbox" data-act-id="${esc(s.id)}" ${isDone ? "checked" : ""} aria-label="Xử lý ${esc(w?.name || s.id)}" />
                  ${w?.icon ? `<img class="w-pic" src="${esc(w.icon)}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                  <div>
                    <strong>${esc(w?.name || "-")}</strong>
                    <small>${esc(w?.rarity || 4)}★ Lv.${esc(w?.level || 1)} · R${esc(w?.refinement || 1)}</small>
                  </div>
                </div>
                <div class="col-sflow">
                  ${fromHtml}
                  <span class="swap-arrow">→</span>
                  ${destHtml}
                </div>
                <div class="col-splan">
                  <b>${esc(s.shortAction || s.action)}</b>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderCollectBucket() {
  const filtered = APP.filter === "pending" ? COLLECT_WEAPONS.filter((w) => !APP.done[w.id]) : COLLECT_WEAPONS;
  if (filtered.length === 0) return "";

  return `
    <section class="bucket bucket-collect">
      <div class="bucket-head">
        <h2>Vũ Khí Rèn / Miễn Phí <em>(${filtered.length})</em></h2>
        <span>Làm quest hoặc rèn khi dư Phôi</span>
      </div>
      <div class="action-table">
        ${filtered
          .map((w) => {
            const isDone = !!APP.done[w.id];
            const faces = w.chars
              .map((n) => {
                const c = byName(n);
                return `<span class="sflow-char clickable-face" data-open-char="${esc(n)}" title="${esc(n)}">
                  ${c?.icon ? `<img src="${esc(c.icon)}" alt="${esc(n)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                  <strong>${esc(n)}</strong>
                </span>`;
              })
              .join("");

            return `
              <div class="surplus-row ${isDone ? "done" : ""}">
                <div class="col-sw">
                  <input type="checkbox" data-act-id="${esc(w.id)}" ${isDone ? "checked" : ""} aria-label="Thu thập ${esc(w.name)}" />
                  <img class="w-pic" src="${esc(w.icon)}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer" />
                  <div>
                    <strong>${esc(w.name)}</strong>
                    <small>${esc(w.type)}</small>
                  </div>
                </div>
                <div class="col-cfor">
                  <span class="csource">${esc(w.source)}</span>
                  <div class="cfaces">
                    ${faces}
                    ${w.extraTarget ? `<span class="sflow-vault">${esc(w.extraTarget)}</span>` : ""}
                  </div>
                </div>
                <div class="col-splan">
                  <b>${esc(w.shortWhy || w.why)}</b>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderTrackerView() {
  const nowItems = ACTIONS.filter((a) => a.bucket === "now");
  const farmItems = ACTIONS.filter((a) => a.bucket === "farm");
  const laterItems = ACTIONS.filter((a) => a.bucket === "later");
  const weaponItems = [...SURPLUS_WEAPONS, ...COLLECT_WEAPONS];
  const countOpen = (arr) => arr.filter((x) => !APP.done[x.id]).length;
  const totalCount = ACTIONS.length + weaponItems.length;

  const tabs = [
    ["chars", `Nhân vật (${countOpen(ACTIONS)})`],
    ["now", `Làm ngay (${countOpen(nowItems)})`],
    ["farm", `Cần farm (${countOpen([...farmItems, ...laterItems])})`],
    ["weapons", `Vũ khí (${countOpen(weaponItems)})`],
  ];

  const blocks = [];
  if (APP.trackerTab === "chars" || APP.trackerTab === "now") {
    blocks.push(renderActionBucket("1. Chỉnh Ngay · 0 Nhựa", "Đổi đồ có sẵn · Nón CR% · Slot Nhà Hát", "bucket-now", nowItems));
  }
  if (APP.trackerTab === "chars" || APP.trackerTab === "farm") {
    blocks.push(renderActionBucket("2. Cần Farm · Vùng Đã Mở", `Fontaine ${regionPct("Fontaine")}% · Nod-Krai ${regionPct("Nod-Krai")}% · Inazuma ${regionPct("Inazuma")}%`, "bucket-farm", farmItems));
    blocks.push(renderActionBucket(`3. Snezhnaya (${regionPct("Snezhnaya")}%)`, `${APP.data?.account?.stats?.iceculus_number ?? 10} Băng Thần Đồng · Sách Charity & Boss`, "bucket-later", laterItems));
  }
  if (APP.trackerTab === "weapons") {
    blocks.push(renderSurplusBucket());
    blocks.push(renderCollectBucket());
  }

  const body = blocks.join("");

  return `
    <div class="tracker-controls">
      <div class="power-subtabs">
        ${tabs.map(([k, label]) => `<button type="button" class="subtab-btn ${APP.trackerTab === k ? "active" : ""}" data-tracker-tab="${k}">${esc(label)}</button>`).join("")}
      </div>
      <div class="filter-group">
        <button class="filter-btn ${APP.filter === "pending" ? "active" : ""}" data-filter="pending">Chưa xong</button>
        <button class="filter-btn ${APP.filter === "all" ? "active" : ""}" data-filter="all">Tất cả (${totalCount})</button>
      </div>
    </div>
    ${body || `<div class="empty-done">✓ Đã hoàn thành toàn bộ mục trong tab này!</div>`}
  `;
}

function powerGainPct(p) {
  if (!p || !p.cur) return 0;
  return Math.round(((p.proj - p.cur) / p.cur) * 100);
}

function tierClass(tier) {
  const t = String(tier || "").toLowerCase();
  if (t === "s+") return "tier-s-plus";
  if (t === "s") return "tier-s";
  if (t === "a+") return "tier-a-plus";
  if (t === "a") return "tier-a";
  if (t.startsWith("b")) return "tier-b";
  return "tier-c";
}

function renderFoot() {
  if (APP.mode === "teams") {
    const items = getDynamicTeams();
    const active = items[APP.index] || items[0];
    const p = active?.power;
    if (!p) return "";
    const maxProj = Math.max(...items.map((it) => it.power?.proj || 0), 1);
    const curW = Math.round((p.cur / maxProj) * 100);
    const projW = Math.round((p.proj / maxProj) * 100);
    const gain = powerGainPct(p);
    const chipsHtml = (p.chips || []).map((ch) => `<span class="up-chip">${esc(ch)}</span>`).join("");
    return `
      <div class="stage-foot stage-power-foot">
        <div class="stage-power-top">
          <div class="stage-power-meta">
            <span><strong>${p.cur}k</strong> <em class="tier-pill ${tierClass(p.curTier)}">${esc(p.curTier)}</em></span>
            <span class="swap-arrow">→</span>
            <span><strong class="proj-val">${p.proj}k DPS</strong> <em class="tier-pill ${tierClass(p.projTier)}">${esc(p.projTier)}</em></span>
            <span class="power-gain">+${gain}%</span>
          </div>
          <button class="power-jump-btn" type="button" data-view-jump="power">So sánh ${items.length} đội →</button>
        </div>
        <div class="power-bar-track">
          <div class="power-bar-proj" style="width:${projW}%"></div>
          <div class="power-bar-cur" style="width:${curW}%"></div>
        </div>
        <div class="stage-foot-chips">
          <span class="cost-pill ${costClass(p.cost)}">${esc(p.cost)}</span>
          ${chipsHtml}
        </div>
      </div>
    `;
  }
  if (APP.mode === "theater") {
    const plan = THEATER_PLANS[APP.theaterTier] || THEATER_PLANS.hard8;
    const { needGear } = evalTheaterStatus();
    const renderTheaterPill = (name, isMuted = false) => {
      const c = byName(name);
      const sp = THEATER_SPECIAL[name];
      const isExternal = sp && (sp.tag === "Dùng thử" || sp.tag === "Mượn bạn");
      if (isExternal) {
        const cls = sp.tag === "Dùng thử" ? "is-trial" : "is-friend";
        const avatar = c?.icon
          ? `<img src="${esc(c.icon)}" alt="${esc(name)}" loading="lazy" referrerpolicy="no-referrer" />`
          : `<span class="face-dot el-${esc(sp.element)}">${esc(sp.element.slice(0, 1))}</span>`;
        return `<span class="t-face ${cls}" title="${esc(sp.sub)}">${avatar}${esc(name)} <small>${esc(sp.tag)}</small></span>`;
      }
      const cls = isMuted ? "is-excl" : needGear.has(name) ? "warn" : "";
      const tagHtml = sp ? ` <small>${esc(sp.tag)}</small>` : "";
      return `<span class="t-face ${cls}" ${c ? `data-open-char="${esc(c.name)}" title="${esc(c.name)} Lv.${c.level} C${c.constellation}"` : ""}>${
        c?.icon ? `<img src="${esc(c.icon)}" alt="${esc(c.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""
      }${esc(name)}${tagHtml}</span>`;
    };

    const rulesHtml = THEATER_RULES.map((r) => `<span class="theater-rule-pill">✓ ${esc(r)}</span>`).join("");

    const groupsHtml = plan.groups
      .map(
        (g) => `
          <div class="theater-group">
            <span class="theater-group-lbl">${esc(g.label)}</span>
            <div class="theater-faces">${g.members.map((n) => renderTheaterPill(n)).join("")}</div>
          </div>
        `
      )
      .join("");

    const tipsHtml = plan.flowerTips.map((t) => `<li>${esc(t)}</li>`).join("");

    return `
      <div class="stage-foot theater-strategy">
        <div class="foot-title">
          <span><strong>Checklist ${esc(plan.pickCount)}/${esc(plan.pickCount)}</strong> · ${esc(plan.short)} (${esc(plan.season)})</span>
          <span>Mượn: <strong style="color:var(--ok);">Odette</strong></span>
        </div>
        <div class="theater-rules-bar">${rulesHtml}</div>
        <div class="theater-groups">
          ${groupsHtml}
          <div class="theater-group">
            <span class="theater-group-lbl">${esc(plan.extraLabel)}</span>
            <div class="theater-faces">${plan.extraMembers.map((n) => renderTheaterPill(n, !plan.extraIsBonus)).join("")}</div>
          </div>
        </div>
        <div class="theater-tips-wrap">
          <div class="theater-tips-title">Chiến thuật Hoa Ảo Kịch &amp; xử lý RNG rút thẻ</div>
          <ul class="theater-tips">${tipsHtml}</ul>
        </div>
      </div>
    `;
  }
  if (APP.mode === "abyss") {
    const ab = APP.data?.spiral_abyss?.[0];
    return `
      <div class="stage-foot">
        <div class="foot-title">
          <span><strong>La Hoàn</strong> · ${esc(ab?.max_floor || "12-1")} (${esc(ab?.total_star ?? 28)}/36★)</span>
          <span>Kỳ 16/11–16/12 (7.2): Nửa 1 +75% Nguyệt-Kết Tinh · Nửa 2 +200 EM · Uyên Nguyệt Siêu Dẫn</span>
        </div>
        <div class="abyss-chamber-grid">
          <div class="abyss-chamber-card">
            <strong>12-1 · Prism Slime / Wavebinder</strong>
            <span>Nửa 1: Jean E khống chế · Nửa 2: Mitya + Yae xả ngay thanh Dũng Khí khi boss uống nước</span>
          </div>
          <div class="abyss-chamber-card">
            <strong>12-2 · Frostnight Herra / Kiếm Tuyết</strong>
            <span>Nửa 1: Đòn thường/đổi ấn phá thế · Nửa 2: Đòn Lôi/Hỏa bóc giáp Kiếm Tuyết</span>
          </div>
          <div class="abyss-chamber-card">
            <strong>12-3 · Radiant Moongecko / PMA</strong>
            <span>Nửa 1: Nham phá khiên + Heal 100% giải Kén · Nửa 2: Dồn burst ngay khi PMA mở lõi</span>
          </div>
        </div>
        <div class="abyss-preview-bar">
          <span class="kpi-pill kpi-gold">Xem trước kỳ 16/12 (7.3)</span>
          <span>Nửa 1 +75% ST Tinh Quang (Sư Tử · Cỗ Máy · Volkodlak) · Nửa 2 +75% ST Phong (Fallen Vigil · Sói Băng · Rồng Đất Cổ)</span>
        </div>
      </div>
    `;
  }
  return "";
}

function getTheaterCharMeta(name, needGear) {
  const c = byName(name);
  const sp = THEATER_SPECIAL[name];
  const isForcedSpecial = Boolean(sp?.forceTrial);
  const el = sp?.element || c?.element || "Pyro";
  const role = THEATER_ROLE_MAP[name] || sp?.sub || "Linh hoạt";
  const subTag = isForcedSpecial
    ? sp.tag
    : c
    ? `Lv.${c.level ?? 1} · C${c.constellation ?? 0}`
    : (sp?.tag || "Đặc biệt");
  const canOpen = Boolean(c && !isForcedSpecial);
  return {
    name,
    c,
    canOpen,
    sp,
    el,
    role,
    subTag,
    icon: c?.icon || "",
    gearWarn: Boolean(canOpen && needGear.has(name)),
  };
}

function renderTheaterAvatar(meta, cls = "th-ava") {
  if (meta.icon) {
    return `<img class="${cls}" src="${esc(meta.icon)}" alt="${esc(meta.name)}" referrerpolicy="no-referrer" />`;
  }
  const elShort =
    meta.el === "Pyro" ? "Hỏa" : meta.el === "Cryo" ? "Băng" : meta.el === "Geo" ? "Nham" : meta.el === "Hydro" ? "Thủy" : "Lôi";
  return `<span class="${cls} th-ava-ghost" data-el="${esc(meta.el)}">${esc(meta.name.slice(0, 2).toUpperCase())}<small>${esc(elShort)}</small></span>`;
}

function getTheaterNodeBranches(tier, actNum, plan) {
  const isVis10 = tier === "vis10";
  const phaseIdx = isVis10
    ? (actNum <= 3 ? 0 : actNum <= 6 ? 1 : 2)
    : (actNum <= 3 ? 0 : actNum <= 6 ? 1 : 2);
  const dp = (plan.draftPhases || [])[phaseIdx] || {};
  const fb = (plan.flowerBudget || [])[phaseIdx] || {};
  const buffS = (plan.buffPriority || [])[actNum >= 6 ? 1 : 0] || {};

  const actFallbackVis10 = {
    1: "Nếu tay mở đầu đã có đủ 6 Mở Màn → KHÔNG rút thêm thẻ trước M1; chọn phòng quái thường lấy nhiều Hoa.",
    2: "Nếu thiếu Yoimiya hoặc Thoma → dùng tạm Yanfei / Dehya / Xiangling (tránh chạm Neuvillette, Arlecchino lượt 2, Navia).",
    3: "Nếu thiếu Diluc cho Boss 3 → thế bằng Hu Tao hoặc Yoimiya + Furina Pneuma tắt trường lực (vẫn giữ 1 lượt Furina cho M9!).",
    4: "Nếu thiếu Ningguang/Noelle ở Thủ Trụ → chọn phòng quái đi bộ chậm, ưu tiên Mona E khiêu khích + Dehya/Yanfei câu hết giờ.",
    5: "Nếu thiếu Ayato → thay bằng Mona / Hu Tao (giữ nguyên Neuvillette & Mavuika cho chặng M9–10).",
    6: "Nếu thiếu Chiori hoặc Aino ở Boss 6 → bắt buộc giữ Navia + Zhongli (hoặc Noelle/Illuga) phá khiên Nham +200% kháng.",
    7: "Nếu thiếu Hu Tao hoặc Yelan → dùng Diluc/Yanfei + Mona/Barbara (ưu tiên phòng thường ăn thêm Hoa Làm Mới trước Boss 8).",
    8: "Nếu thiếu Chiori ở Boss 8 → thế bằng Zhongli hoặc Noelle phá khiên Nham; thiếu Kokomi → bắt buộc lấy Barbara hồi 100% HP giải Kén.",
    9: "Nếu thiếu Dehya → thế bằng Thoma/Noelle/Illuga (chỉ tuyệt đối không đẩy quá 2 Thủy cùng Neuvillette + Furina).",
    10: "Nếu thiếu Ayato ở Boss 10 → thay bằng Xingqiu/Yelan/Mona bất kỳ; chỉ cần giữ đủ Mavuika + Arlecchino + Bennett đốt Hỏa Lưu Lựu.",
  };
  const actFallbackHard8 = {
    1: "100% dùng 4 thẻ Mở Màn — KHÔNG tiêu Sức Bền của Navia hay Furina ở M1.",
    2: "Nếu thiếu Zhongli → thế bằng Dehya/Xiangling (vẫn giữ 2 Thủy Hu Tao + Xingqiu + Yelan).",
    3: "Nếu thiếu Yelan ở Boss 3 → dùng Xingqiu/Barbara bù Thủy; Furina Trọng Kích Pneuma tắt trường lực cực nhanh.",
    4: "Nếu thiếu Chiori ở Thủ Trụ → chọn phòng quái đánh chậm, ưu tiên Neuvillette xoay tia AOE + Xiangling.",
    5: "Nếu thiếu Zhongli ở M5 → kẹp Dehya giảm sát thương cho Arlecchino (Arle không nhận Heal Nộ Bennett).",
    6: "Nếu thiếu Illuga ở Boss 6 → bắt buộc có Navia + Chiori (hoặc Zhongli) bóc khiên Nham +200% kháng.",
    7: "Nếu thiếu Dehya → thế bằng Chiori/Illuga/Zhongli miễn sao đội hình chỉ có đúng 2 Thủy (Neuv + Furina).",
    8: "Nếu thiếu Dehya ở Boss 8 → dùng Xiangling/Bennett kích 2 Hỏa; quan trọng nhất vẫn là Navia + Trọng Kiếm Mavuika + Kokomi Heal 100%.",
  };

  return {
    phaseLabel: dp.phase || fb.phase || `Màn ${actNum}`,
    buy: fb.spend || dp.note || "Mua Sự Kiện Đồng Hành đúng hệ ưu tiên.",
    skip: fb.skip || "Không mua Thẻ Bí Ẩn ngẫu nhiên; không xả lượt 2/2 của chủ lực Boss sau.",
    buffTip: `${buffS.title || "Chúc Phúc Bốc Hơi / Kết Tinh"} (${buffS.tag || "Tier S"}) — ${dp.companionPriority || "Ưu tiên Đồng Hành"}`,
    fallback: (isVis10 ? actFallbackVis10[actNum] : actFallbackHard8[actNum]) || "Dùng Làm Mới Thẻ hoặc Thẻ Bí Ẩn Đổi Nhân Vật nếu thiếu chủ lực.",
  };
}

function renderTheaterView() {
  const tier = APP.theaterTier === "hard8" ? "hard8" : "vis10";
  const plan = THEATER_PLANS[tier] || THEATER_PLANS.vis10;
  const { needGear } = evalTheaterStatus();
  const thData = APP.data?.imaginarium_theater || {};
  const roundDone = Number(thData.max_round_id ?? 0);
  const roundMax = plan.items.length;

  const allPickNames = plan.groups.flatMap((g) => g.members);
  const uniquePickCount = new Set(allPickNames).size;
  const pickedInTier = allPickNames.filter((n) => APP.theaterPicked[`${tier}:${n}`]).length;
  const pickPct = Math.round((pickedInTier / Math.max(uniquePickCount, 1)) * 100);
  const gearIssues = allPickNames.filter((n) => !THEATER_SPECIAL[n]?.forceTrial && needGear.has(n));

  // Precompute per-character act usage & cumulative vigor for every act
  const usageTotal = {};
  const actsWithVigor = plan.items.map((it, idx) => {
    const actNum = idx + 1;
    const isBoss = /BOSS/i.test(it.title);
    const isPillar = /Thủ Trụ/i.test(it.title);
    const actType = isBoss ? "boss" : isPillar ? "pillar" : actNum >= (plan.focusFrom || 8) ? "elite" : "normal";
    const members = it.members.map((n) => {
      usageTotal[n] = (usageTotal[n] || 0) + 1;
      const used = usageTotal[n];
      return { name: n, used, isFinal: used >= 2 };
    });
    return { ...it, actNum, isBoss, isPillar, actType, members };
  });

  const charActsMap = {};
  actsWithVigor.forEach((act) => {
    act.members.forEach((m) => {
      if (!charActsMap[m.name]) charActsMap[m.name] = [];
      charActsMap[m.name].push(`M${act.actNum}`);
    });
  });

  const modeNavHtml = Object.entries(MODES)
    .map(([k, m]) => `<button class="mode-tab ${APP.mode === k ? "active" : ""}" data-mode="${k}">${esc(m.label)}</button>`)
    .join("");

  const tierBtnsHtml = Object.entries(THEATER_PLANS)
    .map(
      ([k, p]) =>
        `<button class="th-tier-btn ${tier === k ? "active" : ""}" data-theater-tier="${k}">${esc(p.label)}</button>`
    )
    .join("");

  const activeTab = ["flow", "pick", "draft", "acts"].includes(APP.theaterTab) ? APP.theaterTab : "flow";
  const tabsHtml = [
    { id: "flow", label: "Sơ Đồ Nhánh Tương Tác" },
    { id: "pick", label: `Pick ${plan.pickCount} NV` },
    { id: "draft", label: "Buff & Ngân Sách Hoa" },
    { id: "acts", label: `Tổng Quan ${plan.items.length} Màn` },
  ]
    .map(
      (t) =>
        `<button class="th-step-tab ${activeTab === t.id ? "active" : ""}" data-th-tab="${t.id}">${esc(t.label)}</button>`
    )
    .join("");

  let bodyHtml = "";

  if (activeTab === "flow") {
    const defaultNode = roundDone > 0 && roundDone < roundMax ? roundDone + 1 : 0;
    const rawNode = APP.theaterNode === null || APP.theaterNode === undefined ? defaultNode : Number(APP.theaterNode);
    const activeNode = Math.max(0, Math.min(roundMax, Number.isFinite(rawNode) ? rawNode : 0));

    const railNodes = [
      `<button class="th-flow-node is-prep ${activeNode === 0 ? "is-active" : ""} ${pickedInTier === uniquePickCount ? "is-done" : ""}" data-th-node="0">
        <span class="th-fn-badge">BƯỚC 0</span>
        <strong>Chuẩn bị</strong>
        <small>${pickedInTier}/${uniquePickCount} NV</small>
      </button>`,
    ];
    actsWithVigor.forEach((act) => {
      const doneCls = act.actNum <= roundDone ? " is-done" : "";
      const activeCls = activeNode === act.actNum ? " is-active" : "";
      const typeCls = act.isBoss ? " is-boss" : act.isPillar ? " is-pillar" : "";
      const tag = act.isBoss ? "BOSS" : act.isPillar ? "Thủ Trụ" : act.actNum <= roundDone ? "Đã qua" : "Thường";
      railNodes.push(`<span class="th-flow-arrow" aria-hidden="true">→</span>`);
      railNodes.push(
        `<button class="th-flow-node${typeCls}${doneCls}${activeCls}" data-th-node="${act.actNum}">
          <span class="th-fn-badge">M${act.actNum}</span>
          <strong>${esc(tag)}</strong>
          <small>${esc(act.members[0])}</small>
        </button>`
      );
    });

    let stageHtml = "";
    if (activeNode === 0) {
      const openingGroup = plan.groups[0] || { label: "6 Mở Màn", members: [] };
      const reserveMembers = plan.groups.slice(1).flatMap((g) => g.members);
      const renderNodeChips = (names) =>
        names
          .map((n) => {
            const meta = getTheaterCharMeta(n, needGear);
            const pickKey = `${tier}:${n}`;
            const checked = Boolean(APP.theaterPicked[pickKey]);
            return `
              <div class="th-fn-pick-item ${checked ? "is-picked" : ""}" data-el="${esc(meta.el)}">
                <input type="checkbox" data-th-pick="${esc(pickKey)}" ${checked ? "checked" : ""} />
                ${renderTheaterAvatar(meta, "th-ava-xs")}
                <span class="${meta.canOpen ? "is-clickable" : ""}"${meta.canOpen ? ` data-open-char="${esc(n)}"` : ""}>${esc(n)}</span>
              </div>
            `;
          })
          .join("");

      stageHtml = `
        <div class="th-flow-stage">
          <div class="th-fs-head">
            <div>
              <span class="kpi-pill kpi-gold">NÚT 0 · TRƯỚC KHI BẤM BẮT ĐẦU</span>
              <h3>Phân Nhánh Chọn Đúng ${plan.pickCount} Nhân Vật Tham Gia (${pickedInTier}/${uniquePickCount} đã tick)</h3>
            </div>
            <div class="th-fs-nav">
              <button class="filter-pill active" data-th-node="1">Bắt đầu vào Màn 1 →</button>
            </div>
          </div>

          <div class="th-flow-tree">
            <div class="th-prep-branches">
              <article class="th-prep-branch is-open">
                <div class="th-pb-title">Nhánh 1 · ${esc(openingGroup.label)}</div>
                <p class="th-pb-sub">Dùng luôn cho Màn 1 để không tiêu lượt nhân vật dự bị.</p>
                <div class="th-fn-pick-list">${renderNodeChips(openingGroup.members)}</div>
              </article>
              <article class="th-prep-branch is-reserve">
                <div class="th-pb-title">Nhánh 2 · Hàng Chờ &amp; Mượn Bạn (${reserveMembers.length} NV)</div>
                <p class="th-pb-sub">Rút qua Sự Kiện Đồng Hành ở Màn 1–9. Lưu ý mượn đúng <strong>Mavuika</strong>.</p>
                <div class="th-fn-pick-list">${renderNodeChips(reserveMembers)}</div>
              </article>
              <article class="th-prep-branch is-skip">
                <div class="th-pb-title">Nhánh 3 · ${plan.extraIsBonus ? "Thưởng Thêm (Nếu Mở Ô)" : "Bỏ Ngoài Tránh Loãng Thẻ"}</div>
                <p class="th-pb-sub">${esc(plan.extraLabel)}</p>
                <div class="th-extra-grid">
                  ${(plan.extraMembers || [])
                    .map((n) => {
                      const meta = getTheaterCharMeta(n, needGear);
                      return `<span class="th-mini-char">${renderTheaterAvatar(meta, "th-ava-xs")}<span>${esc(n)}</span></span>`;
                    })
                    .join("")}
                </div>
              </article>
            </div>
          </div>
        </div>
      `;
    } else {
      const act = actsWithVigor[activeNode - 1];
      const br = getTheaterNodeBranches(tier, act.actNum, plan);
      const badgeText = act.isBoss ? "BOSS CỘT MỐC" : act.isPillar ? "THỦ TRỤ ĐỊA MẠCH" : act.actNum <= roundDone ? "ĐÃ VƯỢT QUA" : "MÀN THƯỜNG / TINH ANH";
      const badgeCls = act.isBoss ? "kpi-bad" : act.isPillar ? "kpi-warn" : act.actNum <= roundDone ? "kpi-ok" : "kpi-gold";

      const membersHtml = act.members
        .map((m) => {
          const meta = getTheaterCharMeta(m.name, needGear);
          const openAttr = meta.canOpen ? ` data-open-char="${esc(m.name)}"` : "";
          return `
            <div class="th-act-member ${m.isFinal ? "is-spent" : ""}${meta.canOpen ? " is-clickable" : ""}" data-el="${esc(meta.el)}"${openAttr}>
              ${renderTheaterAvatar(meta, "th-ava-sm")}
              <div class="th-act-mem-body">
                <div class="th-act-mem-top">
                  <strong>${esc(m.name)}</strong>
                  <span class="th-vigor ${m.isFinal ? "is-final" : ""}">${m.isFinal ? "Xả 2/2" : "Lượt 1/2"}</span>
                </div>
                <div class="th-act-mem-role">${esc(meta.role)}</div>
              </div>
            </div>
          `;
        })
        .join("");

      const prevBtn = `<button class="filter-pill" data-th-node="${act.actNum - 1}">${act.actNum === 1 ? "← Về Chuẩn bị" : `← Màn ${act.actNum - 1}`}</button>`;
      const nextBtn =
        act.actNum < roundMax
          ? `<button class="filter-pill active" data-th-node="${act.actNum + 1}">Sang Màn ${act.actNum + 1} →</button>`
          : `<span class="kpi-pill kpi-ok">Chốt sổ ${roundMax}/${roundMax} ★</span>`;

      stageHtml = `
        <div class="th-flow-stage ${act.isBoss ? "is-boss" : ""}">
          <div class="th-fs-head">
            <div>
              <div class="th-fs-badges">
                <span class="kpi-pill ${badgeCls}">${esc(badgeText)}</span>
                <span class="th-phase-badge">${esc(br.phaseLabel)}</span>
              </div>
              <h3>${esc(act.title)} — <em>${esc(act.sub)}</em></h3>
            </div>
            <div class="th-fs-nav">${prevBtn}${nextBtn}</div>
          </div>

          <div class="th-flow-tree">
            <div class="th-flow-step">
              <div class="th-step-lbl"><span>1</span> Quyết định Sảnh (Rút thẻ &amp; Pick Buff trước khi vào phòng)</div>
              <div class="th-branch-fork">
                <div class="th-branch-card is-do">
                  <div class="th-bc-head">✓ NÊN MUA / ƯU TIÊN PICK</div>
                  <p>${esc(br.buy)}</p>
                  <div class="th-bc-buff"><strong>Buff ưu tiên:</strong> ${esc(br.buffTip)}</div>
                </div>
                <div class="th-branch-card is-skip">
                  <div class="th-bc-head">✕ TRÁNH / ĐỪNG BẤM NHẦM</div>
                  <p>${esc(br.skip)}</p>
                </div>
              </div>
            </div>

            <div class="th-flow-connector" aria-hidden="true"><span>↓ Kéo đủ người &amp; chốt Buff xong → Bấm vào phòng</span></div>

            <div class="th-flow-step">
              <div class="th-step-lbl"><span>2</span> Đội hình ra sân 4 NV &amp; Kiểm soát Sức Bền</div>
              <div class="th-flow-squad-grid">${membersHtml}</div>
              <div class="th-fallback-branch">
                <strong>Nhánh dự phòng (Nếu RNG chưa ra đủ thẻ?):</strong> ${esc(br.fallback)}
              </div>
            </div>

            <div class="th-flow-connector" aria-hidden="true"><span>↓ Vào chiến đấu</span></div>

            <div class="th-flow-step">
              <div class="th-step-lbl"><span>3</span> Thao tác xử lý cơ chế &amp; Rotation</div>
              <div class="th-exec-box">
                <p>${esc(act.note)}</p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    bodyHtml = `
      <div class="th-flow-wrap">
        <div class="th-flow-rail-head">
          <span>Bấm vào từng nút Màn để xem nhánh quyết định &amp; phương án dự phòng</span>
          ${roundDone > 0 && roundDone < roundMax ? `<span class="kpi-pill kpi-ok">Crawl đang ở Màn ${roundDone}/${roundMax} → tự mở sẵn Màn ${roundDone + 1}</span>` : ""}
        </div>
        <div class="th-flow-rail">${railNodes.join("")}</div>
        ${stageHtml}
      </div>
    `;
  } else if (activeTab === "pick") {
    const groupsHtml = plan.groups
      .map((g) => {
        const gPicked = g.members.filter((n) => APP.theaterPicked[`${tier}:${n}`]).length;
        const cardsHtml = g.members
          .map((n) => {
            const meta = getTheaterCharMeta(n, needGear);
            const pickKey = `${tier}:${n}`;
            const checked = Boolean(APP.theaterPicked[pickKey]);
            const assignedActs = (charActsMap[n] || []).join(" · ") || "Dự bị xoay RNG";
            const openAttr = meta.canOpen ? ` data-open-char="${esc(n)}"` : "";
            const clickCls = meta.canOpen ? " is-clickable" : "";
            return `
              <article class="th-pick-card ${checked ? "is-picked" : ""}${meta.gearWarn ? " has-warn" : ""}${clickCls}" data-el="${esc(meta.el)}"${openAttr}>
                <label class="th-pick-check" title="Tick đã pick vào đội hình chờ">
                  <input type="checkbox" data-th-pick="${esc(pickKey)}" ${checked ? "checked" : ""} />
                </label>
                <div class="th-pick-ava-wrap" data-el="${esc(meta.el)}">
                  ${renderTheaterAvatar(meta, "th-ava")}
                </div>
                <div class="th-pick-info">
                  <div class="th-pick-top">
                    <strong>${esc(n)}</strong>
                    <span class="th-tag ${meta.sp ? "is-special" : ""}">${esc(meta.subTag)}</span>
                  </div>
                  <div class="th-pick-role">${esc(meta.role)}</div>
                  <div class="th-pick-foot">
                    <span class="th-act-chip">${esc(assignedActs)}</span>
                    ${
                      meta.gearWarn
                        ? `<span class="kpi-pill kpi-warn">Thiếu đồ · Xem build</span>`
                        : `<span class="kpi-pill kpi-ok">Sẵn sàng</span>`
                    }
                  </div>
                </div>
              </article>
            `;
          })
          .join("");
        return `
          <section class="th-group-block">
            <header class="th-group-head">
              <h3>${esc(g.label)}</h3>
              <span class="th-group-stat">${gPicked}/${g.members.length} đã tick</span>
            </header>
            <div class="th-pick-grid">${cardsHtml}</div>
          </section>
        `;
      })
      .join("");

    const extraChipsHtml = (plan.extraMembers || [])
      .map((n) => {
        const meta = getTheaterCharMeta(n, needGear);
        const openAttr = meta.canOpen ? ` data-open-char="${esc(n)}"` : "";
        return `
          <div class="th-extra-chip ${meta.canOpen ? "is-clickable" : ""}" data-el="${esc(meta.el)}"${openAttr}>
            ${renderTheaterAvatar(meta, "th-ava-sm")}
            <div>
              <strong>${esc(n)}</strong>
              <span>${esc(meta.role)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    bodyHtml = `
      <div class="th-pick-toolbar">
        <div class="th-pick-progress">
          <div class="th-pick-progress-meta">
            <span>Checklist trước khi bấm Bắt Đầu</span>
            <strong>${pickedInTier} / ${uniquePickCount} nhân vật (${pickPct}%)</strong>
          </div>
          <div class="th-bar"><i style="width:${pickPct}%"></i></div>
        </div>
        <div class="th-pick-actions">
          ${
            gearIssues.length
              ? `<span class="kpi-pill kpi-warn">Lưu ý: ${esc(gearIssues.join(", "))} cần kiểm tra đồ trước khi vào</span>`
              : `<span class="kpi-pill kpi-ok">100% đội hình đã đủ đồ chiến đấu</span>`
          }
          <button class="filter-pill" data-th-pick-reset="${esc(tier)}">Reset tick ${esc(tier === "vis10" ? "26 NV" : "16 NV")}</button>
        </div>
      </div>
      ${groupsHtml}
      <section class="th-extra-panel ${plan.extraIsBonus ? "is-bonus" : "is-exclude"}">
        <div class="th-extra-head">${esc(plan.extraLabel)}</div>
        <div class="th-extra-grid">${extraChipsHtml}</div>
      </section>
    `;
  } else if (activeTab === "draft") {
    const phasesHtml = (plan.draftPhases || [])
      .map((ph) => {
        const chips = (ph.targetChars || [])
          .map((n) => {
            const meta = getTheaterCharMeta(n, needGear);
            const openAttr = meta.canOpen ? ` data-open-char="${esc(n)}"` : "";
            return `
              <span class="th-mini-char ${meta.canOpen ? "is-clickable" : ""}" data-el="${esc(meta.el)}"${openAttr}>
                ${renderTheaterAvatar(meta, "th-ava-xs")}
                <span>${esc(n)}</span>
              </span>
            `;
          })
          .join("");
        return `
          <article class="th-phase-card">
            <div class="th-phase-top">
              <span class="th-phase-badge">${esc(ph.phase)}</span>
              <span class="kpi-pill kpi-gold">${esc(ph.companionPriority)}</span>
            </div>
            <h4>${esc(ph.goal)}</h4>
            <p class="th-phase-note">${esc(ph.note)}</p>
            <div class="th-phase-targets">${chips}</div>
          </article>
        `;
      })
      .join("");

    const buffsHtml = (plan.buffPriority || [])
      .map((b) => {
        const tierCls = b.tier === "S" ? "kpi-gold" : b.tier === "A" ? "kpi-ok" : "kpi-warn";
        return `
          <article class="th-buff-card tier-${esc(b.tier)}">
            <div class="th-buff-head">
              <span class="th-tier-badge tier-${esc(b.tier)}">Tier ${esc(b.tier)}</span>
              <span class="kpi-pill ${tierCls}">${esc(b.tag)}</span>
            </div>
            <h4>${esc(b.title)}</h4>
            <div class="th-buff-sub">${esc(b.subtitle)}</div>
            <p>${esc(b.note)}</p>
          </article>
        `;
      })
      .join("");

    const budgetHtml = (plan.flowerBudget || [])
      .map(
        (fb) => `
        <article class="th-budget-card">
          <div class="th-budget-phase">${esc(fb.phase)} · ${esc(fb.title)}</div>
          <div class="th-budget-row is-do"><strong>Nên mua:</strong> ${esc(fb.spend)}</div>
          <div class="th-budget-row is-skip"><strong>Tránh:</strong> ${esc(fb.skip)}</div>
        </article>
      `
      )
      .join("");

    const tipsHtml = (plan.flowerTips || []).map((t) => `<li>${esc(t)}</li>`).join("");

    bodyHtml = `
      <div class="th-strategy-grid">
        <section class="th-strategy-col">
          <div class="th-sec-head">
            <h3>1. Chiến thuật chọn thẻ nhân vật theo giai đoạn</h3>
            <span>Ưu tiên đúng tên cho Boss — tránh rút lệch</span>
          </div>
          <div class="th-phase-list">${phasesHtml}</div>
          <div class="th-sec-head" style="margin-top:16px">
            <h3>2. Chia ngân sách Hoa Ảo Kịch</h3>
            <span>Tiêu Hoa đúng thời điểm</span>
          </div>
          <div class="th-budget-list">${budgetHtml}</div>
        </section>
        <section class="th-strategy-col">
          <div class="th-sec-head">
            <h3>3. Thứ tự ưu tiên Pick Buff (Chúc Phúc Huy Hoàng)</h3>
            <span>S → A → B cho Thủy · Lôi · Nham</span>
          </div>
          <div class="th-buff-list">${buffsHtml}</div>
          <div class="th-tips-box">
            <h4>Mẹo xử lý RNG &amp; Quay Lại Màn</h4>
            <ul>${tipsHtml}</ul>
          </div>
        </section>
      </div>
    `;
  } else {
    const actFilter = ["all", "boss", "focus"].includes(APP.theaterActFilter) ? APP.theaterActFilter : "all";
    const filteredActs = actsWithVigor.filter((act) => {
      if (actFilter === "boss") return act.isBoss;
      if (actFilter === "focus") return act.actNum >= (plan.focusFrom || 8);
      return true;
    });

    const actsHtml = filteredActs
      .map((act) => {
        const badgeText = act.isBoss
          ? "BOSS CHỐT"
          : act.isPillar
          ? "THỦ TRỤ"
          : act.actNum >= (plan.focusFrom || 8)
          ? "TRỌNG TÂM"
          : "MỞ ĐƯỜNG";
        const badgeCls = act.isBoss ? "kpi-bad" : act.isPillar ? "kpi-warn" : act.actNum >= (plan.focusFrom || 8) ? "kpi-gold" : "kpi-ok";
        const memsHtml = act.members
          .map((m) => {
            const meta = getTheaterCharMeta(m.name, needGear);
            const openAttr = meta.canOpen ? ` data-open-char="${esc(m.name)}"` : "";
            return `
              <div class="th-act-member ${m.isFinal ? "is-spent" : ""}${meta.canOpen ? " is-clickable" : ""}" data-el="${esc(meta.el)}"${openAttr}>
                ${renderTheaterAvatar(meta, "th-ava-sm")}
                <div class="th-act-mem-body">
                  <div class="th-act-mem-top">
                    <strong>${esc(m.name)}</strong>
                    <span class="th-vigor ${m.isFinal ? "is-final" : ""}">${m.isFinal ? "Xả 2/2" : "Lượt 1/2"}</span>
                  </div>
                  <div class="th-act-mem-role">${esc(meta.role)}</div>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="th-act-card ${act.isBoss ? "is-boss" : ""}">
            <div class="th-act-head">
              <div class="th-act-title-wrap">
                <span class="th-act-num">M${act.actNum}</span>
                <div>
                  <h4>${esc(act.title)}</h4>
                  <div class="th-act-sub">${esc(act.sub)}</div>
                </div>
              </div>
              <span class="kpi-pill ${badgeCls}">${esc(badgeText)}</span>
            </div>
            <div class="th-act-members">${memsHtml}</div>
            <div class="th-act-note">${esc(act.note)}</div>
          </article>
        `;
      })
      .join("");

    const filterBtnsHtml = [
      { id: "all", label: `Tất cả (${actsWithVigor.length} Màn)` },
      { id: "boss", label: `Chỉ Màn Boss (${actsWithVigor.filter((a) => a.isBoss).length})` },
      { id: "focus", label: plan.focusLabel || "Màn Cuối" },
    ]
      .map(
        (f) =>
          `<button class="filter-pill ${actFilter === f.id ? "active" : ""}" data-th-act-filter="${f.id}">${esc(f.label)}</button>`
      )
      .join("");

    bodyHtml = `
      <div class="th-acts-bar">
        <div class="th-act-filters">${filterBtnsHtml}</div>
        <div class="th-vigor-legend">
          <span><i class="th-dot is-fresh"></i> Lượt 1/2 (còn giữ lại)</span>
          <span><i class="th-dot is-final"></i> Xả 2/2 (hết Sức Bền sau màn này)</span>
        </div>
      </div>
      <div class="th-acts-grid">${actsHtml}</div>
    `;
  }

  const rulesChips = THEATER_RULES.map((r) => `<span class="th-rule-chip">${esc(r)}</span>`).join("");

  return `
    <section class="theater-shell">
      <div class="th-top-bar">
        <nav class="mode-nav">${modeNavHtml}</nav>
        <div class="th-tier-switch">${tierBtnsHtml}</div>
      </div>

      <header class="th-hero">
        <div class="th-hero-main">
          <div class="th-hero-eyebrow">${esc(plan.season)}</div>
          <h2>Nhà Hát Giả Tưởng · ${esc(plan.label)}</h2>
          <p>Chuẩn bị đúng <strong>${plan.pickCount} nhân vật</strong>, rút thẻ đúng nhịp ${plan.items.length === 10 ? "Boss 3/6/8/10" : "Boss 3/6/8"} và dồn Hoa cho Chúc Phúc mạnh nhất.</p>
        </div>
        <div class="th-hero-kpis">
          <div class="th-kpi">
            <span>Tiến độ crawl</span>
            <strong>Màn ${roundDone}/${roundMax}</strong>
          </div>
          <div class="th-kpi">
            <span>Danh sách pick</span>
            <strong>${pickedInTier}/${uniquePickCount} NV</strong>
          </div>
          <div class="th-kpi">
            <span>Tổng lượt đội hình</span>
            <strong>${plan.items.length * 4} lượt</strong>
          </div>
        </div>
      </header>

      <div class="th-rules-strip">
        <span class="th-rules-label">Nguyên tắc sống còn</span>
        ${rulesChips}
      </div>

      <nav class="th-step-tabs">${tabsHtml}</nav>
      <div class="th-body">${bodyHtml}</div>
    </section>
  `;
}

function renderStageView() {
  if (APP.mode === "theater") return renderTheaterView();
  let items = APP.mode === "teams" ? getDynamicTeams() : MODES[APP.mode].items;
  if (APP.mode === "meta" && APP.data) {
    items = items.map((it) => {
      if (it.title.startsWith("Build Ngay")) return { ...it, sub: `Fontaine ${regionPct("Fontaine")}% · Nod-Krai ${regionPct("Nod-Krai")}%` };
      if (it.title.startsWith("Snezhnaya")) return { ...it, title: `Snezhnaya (${regionPct("Snezhnaya")}%)` };
      return it;
    });
  }
  if (APP.index >= items.length) APP.index = 0;
  const active = items[APP.index] || items[0];

  const rowsHtml = items
    .map((it, idx) => {
      const faces = it.members
        .map((n) => {
          const c = byName(n);
          return c?.icon ? `<img src="${esc(c.icon)}" alt="${esc(n)}" referrerpolicy="no-referrer" />` : `<span class="face-ghost">${esc(n.slice(0, 2).toUpperCase())}</span>`;
        })
        .join("");

      return `
        <button class="roster-row ${idx === APP.index ? "active" : ""}" data-idx="${idx}">
          <span class="status-dot dot-${esc(it.status)}"></span>
          <div class="row-faces">${faces}</div>
          <div class="row-text">
            <strong>${esc(it.title)}</strong>
            <span>${esc(it.sub)}</span>
          </div>
        </button>
      `;
    })
    .join("");

  const vigorMap = {};
  if (APP.mode === "theater") {
    items.slice(0, APP.index + 1).forEach((it) => {
      (it.members || []).forEach((m) => {
        vigorMap[m] = (vigorMap[m] || 0) + 1;
      });
    });
  }

  const pillarsHtml = active.members
    .map((name) => {
      const c = byName(name);
      const sp = APP.mode === "theater" ? THEATER_SPECIAL[name] : null;
      const isExternal = Boolean(sp && (sp.tag === "Dùng thử" || sp.tag === "Mượn bạn"));
      const showChar = Boolean(c && !isExternal);
      const act = showChar ? findActionForChar(name) : null;
      const isPending = Boolean(act && !APP.done[act.id]);
      const el = showChar ? c.element : sp?.element || c?.element || "Geo";
      const artUrl = c?.splash || c?.icon || "";
      const wIcon = showChar ? c?.weapon?.icon : null;
      const artIcons = showChar ? (c?.artifacts || []).slice(0, 3).map((a) => a.icon).filter(Boolean) : [];
      const vigor = vigorMap[name];
      const vigorSuffix = vigor ? ` · Lượt ${vigor}/2` : "";

      let noteClass = "note-ok";
      let noteText = isExternal ? `${sp.sub}${vigorSuffix}` : showChar ? "Ổn định ✓" : "Chưa có";
      if (!isExternal && isPending) {
        noteClass = act.bucket === "now" ? "note-bad" : "note-warn";
        noteText = getActionShortFix(act, c);
      } else if (!isExternal && act && APP.done[act.id]) {
        noteText = "Đã xong ✓";
      }
      if (!isExternal && showChar && vigorSuffix) {
        const tagPrefix = sp ? ` · ${sp.tag}` : "";
        noteText += `${tagPrefix}${vigorSuffix}`;
      }

      const lvTag = isExternal ? sp.tag : showChar ? `Lv.${esc(c.level)} C${esc(c.constellation)}` : "Target";
      const gearRow = showChar
        ? `<div class="pillar-gear">
            ${wIcon ? `<img src="${esc(wIcon)}" title="${esc(c.weapon?.name || "")}" referrerpolicy="no-referrer" />` : ""}
            ${artIcons.map((u) => `<img src="${esc(u)}" referrerpolicy="no-referrer" />`).join("")}
            <span class="talent-txt">${esc(c.talent_levels)}</span>
          </div>`
        : `<div class="pillar-gear"><span class="talent-txt">${esc(isExternal ? (sp.tag === "Dùng thử" ? "Bản dùng thử Mở màn" : "Mượn từ bạn bè") : "Mục tiêu")}</span></div>`;

      return `
        <article class="character-pillar" style="--el: var(--el-${esc(el)}, 211,188,142);" ${showChar ? `data-open-char="${esc(name)}" title="Bấm xem chi tiết & 5 món TDV"` : ""}>
          <div class="splash-wrap">
            ${artUrl ? `<img class="splash-img" src="${esc(artUrl)}" alt="${esc(name)}" referrerpolicy="no-referrer" />` : `<div class="splash-ghost">${esc(name.slice(0, 2).toUpperCase())}</div>`}
          </div>
          <div class="pillar-meta">
            <div class="pillar-name-row">
              <strong>${esc(name)}</strong>
              <span>${lvTag}</span>
            </div>
            ${gearRow}
            ${showChar ? `<div class="pillar-stats">${esc(compactStats(c))}</div>` : ""}
            <div class="pillar-note ${noteClass}">${esc(noteText)}</div>
          </div>
        </article>
      `;
    })
    .join("");

  const theaterTierBar =
    APP.mode === "theater"
      ? `<div class="theater-tier-bar">
          ${Object.entries(THEATER_PLANS)
            .map(([k, p]) => `<button type="button" class="theater-tier-btn ${APP.theaterTier === k ? "active" : ""}" data-theater-tier="${k}">${esc(p.label)}</button>`)
            .join("")}
        </div>`
      : "";

  const headerSub = active.power?.badge
    ? `<span class="power-badge status-${esc(active.status)}">${esc(active.power.badge)}</span>`
    : `<span class="showcase-sub">${esc(active.note)}</span>`;

  return `
    <section class="stage-layout">
      <aside>
        <nav class="mode-nav">
          ${Object.entries(MODES)
            .map(([k, m]) => `<button class="mode-tab ${APP.mode === k ? "active" : ""}" data-mode="${k}">${esc(m.label)}</button>`)
            .join("")}
        </nav>
        ${theaterTierBar}
        <div class="roster-list">${rowsHtml}</div>
      </aside>

      <section>
        <div class="showcase-header">
          <h2>${esc(active.title)}</h2>
          ${headerSub}
        </div>
        <div class="party-stage">${pillarsHtml}</div>
        ${renderFoot()}
      </section>
    </section>
  `;
}

const EL_HEX = {
  Hydro: "#4ea8f5",
  Electro: "#b07af5",
  Geo: "#e5b556",
  Pyro: "#eb6c4a",
  Cryo: "#7adaf5",
  Anemo: "#5edab2",
  Dendro: "#8ad452",
};

function calcTeamReadiness(members) {
  if (!members || !members.length) return { pct: 0, avgLv: 0, maxArts: 0, maxWeapons: 0 };
  let scoreSum = 0;
  let lvSum = 0;
  let maxArts = 0;
  let maxWeapons = 0;
  members.forEach((n) => {
    const c = byName(n);
    if (!c) return;
    const lv = Number(c.level || 0);
    const wLv = Number(c.weapon?.level || 0);
    const arts = (c.artifacts || []).slice(0, 5);
    const artSum = arts.reduce((acc, a) => acc + Math.min(Number(a.level || 0), 20), 0);
    const talSum = String(c.talent_levels || "1/1/1")
      .split("/")
      .slice(0, 3)
      .reduce((acc, v) => acc + (Number(v) || 1), 0);
    scoreSum +=
      (Math.min(lv, 90) / 90) * 0.35 +
      (Math.min(wLv, 90) / 90) * 0.25 +
      (Math.min(artSum, 100) / 100) * 0.25 +
      (Math.min(talSum, 24) / 24) * 0.15;
    lvSum += lv;
    maxArts += arts.filter((a) => Number(a.level || 0) >= 20).length;
    if (wLv >= 90) maxWeapons += 1;
  });
  return {
    pct: Math.round((scoreSum / members.length) * 100),
    avgLv: Math.round(lvSum / members.length),
    maxArts,
    maxWeapons,
  };
}

const TARGET_SET_CHECK = {
  Neuvillette: (s) => /4pc\s+Thợ Săn/i.test(s),
  Furina: (s) => /4pc\s+Đoàn Kịch/i.test(s),
  "Hu Tao": (s) => /4pc\s+Thợ Săn/i.test(s),
  Jean: (s) => /4pc\s+Bóng Hình/i.test(s),
  Mitya: (s) => /4pc\s+Ảo Tưởng/i.test(s),
  "Yae Miko": (s) => /4pc\s+Ảo Tưởng/i.test(s),
  Nilou: (s) => /2pc\s+Thiên Nham.*2pc\s+Vầng Sáng|2pc\s+Vầng Sáng.*2pc\s+Thiên Nham/i.test(s),
  Navia: (s) => /4pc\s+Tiếng Đêm/i.test(s),
  Ganyu: (s) => /4pc\s+Dấu Ấn|4pc\s+Nghi Thức Tông Thất|4pc\s+Dũng Sĩ/i.test(s),
  Diona: (s) => /4pc\s+Thiên Nham|4pc\s+Nghi Thức Tông Thất/i.test(s),
  Layla: (s) => /4pc\s+Thiên Nham/i.test(s),
  Valeriy: (s) => /4pc\s+Trái Tim Lửa Nung|4pc\s+Nghi Thức Tông Thất/i.test(s),
};

const TEAM_POWER_CFG = {
  "Neuvillette + Furina": {
    weights: [0.46, 0.34, 0.11, 0.09],
    setCheck: ["Neuvillette", "Furina"],
    maxCurCap: 92,
    checks: [
      ({ get, sets, statN }) => (sets(get("Neuvillette")).includes("4pc Thợ Săn") ? null : `Neuv 4pc Thợ Săn (${statN(get("Neuvillette"), "Tỷ Lệ Bạo Kích").toFixed(1)}% CR)`),
      ({ get, tals }) => {
        const f = get("Furina");
        if (!f) return null;
        const lv = f.level || 1;
        const q = tals(f)[2];
        if (lv < 90 && q < 10) return `Furina Lv.${lv}→90 · Q${q}→10`;
        if (lv < 90) return `Furina Lv.${lv}→90`;
        if (q < 10) return `Furina Q${q}→10`;
        return null;
      },
      ({ get, sets }) => (sets(get("Furina")).includes("4pc Đoàn Kịch") ? null : "Furina 4pc Đoàn Kịch"),
    ],
  },
  "Raiden + Furina": {
    weights: [0.38, 0.30, 0.22, 0.10],
    setCheck: ["Furina", "Jean"],
    maxCurCap: 81,
    checks: [
      ({ get, tals, sets }) => {
        const f = get("Furina");
        if (!f) return null;
        const lv = f.level || 1;
        const q = tals(f)[2];
        const parts = [];
        if (lv < 90) parts.push(`Lv.${lv}→90`);
        if (q < 10) parts.push(`Q${q}→10`);
        if (!sets(f).includes("4pc Đoàn Kịch")) parts.push("4pc Đoàn Kịch");
        return parts.length ? `Furina ${parts.join(" · ")}` : null;
      },
      ({ get, sets, wLv }) => {
        const j = get("Jean");
        if (!j) return null;
        const parts = [];
        if (!sets(j).includes("4pc Bóng Hình")) parts.push("4pc Bóng Hình");
        if (wLv(j) < 90) parts.push(`Ống Đồng ${wLv(j)}→90`);
        return parts.length ? `Jean ${parts.join(" · ")}` : null;
      },
      ({ get, wLv }) => (wLv(get("Yelan")) >= 90 ? null : `Yelan Tây Phong ${wLv(get("Yelan"))}→90`),
    ],
  },
  "Raiden National": {
    weights: [0.38, 0.20, 0.24, 0.18],
    setCheck: [],
    maxCurCap: 68,
    checks: [
      ({ get, wLv }) => (wLv(get("Yelan")) >= 90 ? null : `Yelan Tây Phong ${wLv(get("Yelan"))}→90`),
      ({ get, statN }) => (statN(get("Xiangling"), "Tỷ Lệ Bạo Kích") >= 65 ? null : `Tối ưu nhẹ Crit XL (${statN(get("Xiangling"), "Tỷ Lệ Bạo Kích").toFixed(0)}% CR)`),
    ],
  },
  "Keqing Tăng Cường": {
    weights: [0.46, 0.20, 0.24, 0.10],
    setCheck: [],
    maxCurCap: 68,
    checks: [
      ({ get, statN }) => (statN(get("Keqing"), "Tỷ Lệ Bạo Kích") >= 65 ? null : "Keqing Bàn Nham 70% CR"),
      ({ get, statN }) => (statN(get("Yae Miko"), "Tỷ Lệ Bạo Kích") >= 68 ? null : `Yae Nón CR% (${statN(get("Yae Miko"), "Tỷ Lệ Bạo Kích").toFixed(0)}%)`),
      ({ get, sets }) => (sets(get("Keqing")).includes("4pc Như Sấm") ? null : "Tùy chọn 4pc Như Sấm"),
    ],
  },
  "Ayaka Đóng Băng": {
    weights: [0.55, 0.18, 0.15, 0.12],
    setCheck: [],
    maxCurCap: 61,
    checks: [
      ({ get, wR }) => (wR(get("Kamisato Ayaka")) >= 5 ? null : "Amenoma R3→R5"),
    ],
    extraChips: ["Thử Furina + Charlotte"],
  },
  "Hu Tao Bốc Hơi": {
    weights: [0.48, 0.24, 0.18, 0.10],
    setCheck: [],
    maxCurCap: 68,
    checks: [
      ({ get, wLv }) => (wLv(get("Yelan")) >= 90 ? null : `Yelan Tây Phong ${wLv(get("Yelan"))}→90`),
      ({ get, statN }) => (statN(get("Hu Tao"), "Tỷ Lệ Bạo Kích") >= 70 ? null : `Hu Tao CR ${statN(get("Hu Tao"), "Tỷ Lệ Bạo Kích").toFixed(0)}%→70%+`),
      ({ get, tals }) => (tals(get("Hu Tao"))[0] >= 10 ? null : "Hu Tao Đánh Thường 9→10"),
    ],
  },
  "Hu Tao Đánh Đáp": {
    weights: [0.44, 0.24, 0.18, 0.14],
    setCheck: ["Hu Tao", "Furina"],
    maxCurCap: 82,
    checks: [
      ({ get, statN }) => {
        const er = statN(get("Xianyun"), "Hiệu Quả Nạp Nguyên Tố");
        return er >= 160 ? null : `Xianyun Cát ER (${er.toFixed(0)}%→160%+)`;
      },
      ({ get, sets }) => (sets(get("Hu Tao")).includes("4pc Thợ Săn") ? null : "Farm ké 4pc Thợ Săn + Cát EM (tạm Hồi Ức)"),
      ({ get, tals, sets }) => {
        const f = get("Furina");
        if (!f) return null;
        const parts = [];
        if (tals(f)[2] < 10) parts.push(`Q${tals(f)[2]}→10`);
        if (!sets(f).includes("4pc Đoàn Kịch")) parts.push("4pc Đoàn Kịch");
        return parts.length ? `Furina ${parts.join(" · ")}` : null;
      },
    ],
  },
  "Yoimiya Đánh Thường": {
    weights: [0.52, 0.24, 0.14, 0.10],
    setCheck: [],
    maxCurCap: 62,
    checks: [
      ({ get, wLv }) => (wLv(get("Yelan")) >= 90 ? null : `Yelan Tây Phong ${wLv(get("Yelan"))}→90`),
      ({ get, statN }) => (statN(get("Yoimiya"), "Tinh Thông Nguyên Tố") >= 90 ? null : `Bổ sung EM (${Math.round(statN(get("Yoimiya"), "Tinh Thông Nguyên Tố"))}→100+)`),
    ],
  },
  "Ganyu Thả Nộ · 2 Băng": {
    weights: [0.45, 0.28, 0.15, 0.12],
    setCheck: ["Ganyu"],
    maxCurCap: 68,
    checks: [
      ({ get, statN }) => (statN(get("Ganyu"), "Hiệu Quả Nạp Nguyên Tố") >= 160 ? null : `Ganyu ER (${statN(get("Ganyu"), "Hiệu Quả Nạp Nguyên Tố").toFixed(0)}%→160%+)`),
      ({ get, sets }) => (/4pc\s+Dấu Ấn|4pc\s+Nghi Thức Tông Thất|4pc\s+Dũng Sĩ/i.test(sets(get("Ganyu"))) ? null : "Đổi nốt 3pc Đoàn Hát → 4pc Dấu Ấn/Tông Thất"),
      ({ get }) => (/Trừ Ma/i.test(get("Ganyu")?.weapon?.name || "") ? "Đổi Cung Trừ Ma → Cung ER" : null),
    ],
  },
  "Nilou Sum Suê": {
    weights: [0.50, 0.24, 0.16, 0.10],
    setCheck: ["Nilou"],
    maxCurCap: 70,
    checks: [
      ({ get, wLv }) => (wLv(get("Nilou")) >= 90 ? null : `Bến Tàu ${wLv(get("Nilou"))}→90`),
      ({ get, sets, statN }) => (/2pc\s+Thiên Nham.*2pc\s+Vầng Sáng|2pc\s+Vầng Sáng.*2pc\s+Thiên Nham/i.test(sets(get("Nilou"))) && statN(get("Nilou"), "Giới Hạn HP") >= 66000 ? null : `Đổi 2+2 HP% (${(statN(get("Nilou"), "Giới Hạn HP") / 1000).toFixed(1)}k→68k+)`),
      ({ get, statN }) => (statN(get("Sangonomiya Kokomi"), "Tinh Thông Nguyên Tố") >= 400 ? null : "EM cho Kokomi"),
    ],
  },
  "Eula Vật Lý": {
    weights: [0.58, 0.18, 0.14, 0.10],
    setCheck: [],
    maxCurCap: 54,
    checks: [
      ({ get, statN }) => (statN(get("Eula"), "Tỷ Lệ Bạo Kích") >= 68 ? null : `Đẩy CR ${statN(get("Eula"), "Tỷ Lệ Bạo Kích").toFixed(1)}%→70%+`),
    ],
    extraChips: ["Thử Furina + Mika C4"],
  },
  "Navia 2 Nham": {
    weights: [0.54, 0.14, 0.16, 0.16],
    setCheck: ["Navia"],
    maxCurCap: 76,
    checks: [
      ({ get, statN }) => (statN(get("Navia"), "Tỷ Lệ Bạo Kích") >= 70 ? null : `Đẩy lại CR ${statN(get("Navia"), "Tỷ Lệ Bạo Kích").toFixed(1)}%→70%+`),
      ({ get, sets }) => (sets(get("Navia")).includes("4pc Tiếng Đêm") ? null : "Navia 4pc Tiếng Đêm (Tráp)"),
    ],
  },
  "Mitya + Yae · 2 Băng Ma Nữ": {
    weights: [0.44, 0.28, 0.16, 0.12],
    setCheck: ["Mitya", "Yae Miko", "Ganyu", "Diona"],
    maxCurCap: 98,
    checks: [
      ({ get, wLv, art0, sets }) => {
        const m = get("Mitya");
        if (!m) return null;
        const todo = [];
        if ((m.level || 1) < 90) todo.push(`Mitya ${m.level}→90`);
        if (wLv(m) < 90) todo.push(`Trấn ${wLv(m)}→90`);
        if (art0(m) > 0) todo.push("Ly EM +20");
        if (!/4pc\s+Ảo Tưởng/i.test(sets(m))) todo.push("Mitya 4pc Ảo Tưởng");
        return todo.length ? todo.join(" · ") : null;
      },
      ({ get, sets, statN }) => {
        const y = get("Yae Miko");
        const cr = statN(y, "Tỷ Lệ Bạo Kích");
        const hasSet = /4pc\s+Ảo Tưởng/i.test(sets(y));
        if (cr >= 68 && hasSet) return null;
        return [cr < 68 ? "Yae Nón CR%" : null, !hasSet ? "4pc Ảo Tưởng" : null].filter(Boolean).join(" + ");
      },
      ({ get, sets }) => {
        const g = get("Ganyu");
        return /4pc\s+Dấu Ấn|4pc\s+Nghi Thức Tông Thất|4pc\s+Dũng Sĩ/i.test(sets(g)) ? null : "Ganyu 4pc Dấu Ấn";
      },
      ({ get, sets }) => {
        const d = get("Diona");
        return /4pc\s+Thiên Nham|4pc\s+Nghi Thức Tông Thất/i.test(sets(d)) ? null : "Diona 4pc Thiên Nham";
      },
    ],
    extraChips: ["Đổi Ganyu → Odette (>100k)"],
  },
  "Mitya + Yae · 2 Băng Layla": {
    weights: [0.46, 0.28, 0.16, 0.10],
    setCheck: ["Mitya", "Yae Miko", "Ganyu", "Layla"],
    maxCurCap: 88,
    checks: [
      ({ get, art0, sets }) => {
        const m = get("Mitya");
        if (!m) return null;
        const todo = [];
        if (art0(m) > 0) todo.push("Ly EM +20");
        if (!/4pc\s+Ảo Tưởng/i.test(sets(m))) todo.push("Mitya 4pc Ảo Tưởng");
        return todo.length ? todo.join(" · ") : null;
      },
      ({ get, sets, statN }) => {
        const y = get("Yae Miko");
        const cr = statN(y, "Tỷ Lệ Bạo Kích");
        const hasSet = /4pc\s+Ảo Tưởng/i.test(sets(y));
        if (cr >= 68 && hasSet) return null;
        return [cr < 68 ? "Yae Nón CR%" : null, !hasSet ? "4pc Ảo Tưởng" : null].filter(Boolean).join(" + ");
      },
      ({ get, sets }) => {
        const g = get("Ganyu");
        return /4pc\s+Dấu Ấn|4pc\s+Nghi Thức Tông Thất|4pc\s+Dũng Sĩ/i.test(sets(g)) ? null : "Ganyu 4pc Dấu Ấn";
      },
      ({ get, sets }) => {
        const l = get("Layla");
        return /4pc\s+Thiên Nham/i.test(sets(l)) ? null : "Layla 4pc Thiên Nham";
      },
    ],
    extraChips: ["Hoặc thay Ganyu bằng Rosaria C6"],
  },
};

function evalMemberPower(name, checkSet) {
  const c = byName(name);
  if (!c) return 0.25;
  const spec = CHAR_BENCHMARKS[name];
  let statMult = 0.85;
  if (spec && spec.stats.length) {
    let prod = 1;
    for (const st of spec.stats) {
      const actual = parseStatNum(stat(c, st.key));
      const r = st.target > 0 ? Math.max(0.25, Math.min(actual / st.target, 1.04)) : 1;
      prod *= r;
    }
    statMult = Math.min(1.02, Math.pow(prod, 1 / spec.stats.length));
  }
  const lv = Number(c.level || 1);
  const lvMult = 0.35 + 0.65 * (Math.min(lv, 90) / 90);
  const wLv = Number(c.weapon?.level || 1);
  const wRar = Number(c.weapon?.rarity || 1);
  const wpnMult = wRar <= 2 ? 0.55 : 0.72 + 0.28 * (Math.min(wLv, 90) / 90);
  const tals = parseTalents(c).sort((a, b) => b - a);
  const talMult = 0.65 + 0.35 * Math.min((tals[0] + tals[1]) / 19, 1);
  const arts = (c.artifacts || []).slice(0, 5);
  const artSum = arts.reduce((acc, a) => acc + Math.min(Number(a.level || 0), 20), 0);
  const artMult = 0.65 + 0.35 * (artSum / 100);
  const hasSet = !checkSet || !TARGET_SET_CHECK[name] || TARGET_SET_CHECK[name](c.artifact_sets || "");
  const setMult = hasSet ? 1.0 : 0.86;
  return statMult * lvMult * wpnMult * talMult * artMult * setMult;
}

function getDynamicTeams() {
  return MODES.teams.items.map((it, idx) => {
    const p = it.power;
    const cfg = TEAM_POWER_CFG[it.title];
    if (!cfg || !APP.data) return { ...it, idx };

    let sum = 0;
    let wSum = 0;
    it.members.forEach((m, i) => {
      const w = cfg.weights[i] ?? 0.12;
      sum += w * evalMemberPower(m, cfg.setCheck.includes(m));
      wSum += w;
    });
    const eff = sum / (wSum || 1);
    const cur = Math.min(p.proj, Math.round(cfg.maxCurCap * eff));
    const curTier = dpsToTier(cur);
    const projTier = dpsToTier(p.proj);
    const ready = calcTeamReadiness(it.members);

    const ctx = {
      get: (n) => byName(n),
      sets: (c) => c?.artifact_sets || "",
      tals: (c) => parseTalents(c),
      wLv: (c) => Number(c?.weapon?.level || 1),
      wR: (c) => Number(c?.weapon?.refinement || 1),
      art0: (c) => (c?.artifacts || []).filter((a) => Number(a.level || 0) === 0).length,
      statN: (c, k) => parseStatNum(stat(c, k)),
    };
    const liveChips = (cfg.checks || []).map((fn) => fn(ctx)).filter(Boolean);
    const allChips = [...liveChips, ...(cfg.extraChips || [])];
    const chips = allChips.length ? allChips : ["✓ Đã tối ưu đội hình"];
    const status = cur >= 58 && ready.pct >= 85 ? "ok" : "warn";

    return {
      ...it,
      idx,
      status,
      sub: `${cur}k → ${p.proj}k (${projTier}) · Build ${ready.pct}%`,
      power: {
        ...p,
        cur,
        curTier,
        projTier,
        chips,
        upgrade: liveChips.length ? allChips.join(" · ") : p.upgrade,
      },
    };
  });
}

function costClass(cost) {
  if (cost === "0 Nhựa" || cost === "Thấp") return "cost-low";
  if (cost === "Cao") return "cost-high";
  return "cost-mid";
}

function renderTeamFaces(members, sizeCls = "power-faces") {
  return `<div class="${sizeCls}">${members
    .map((n) => {
      const c = byName(n);
      return c?.icon
        ? `<button type="button" class="power-face-btn" data-open-char="${esc(n)}" title="${esc(n)} Lv.${esc(c.level)} C${esc(c.constellation)} — bấm xem chi tiết"><img src="${esc(c.icon)}" alt="${esc(n)}" loading="lazy" referrerpolicy="no-referrer" /></button>`
        : `<span class="face-ghost" title="${esc(n)}">${esc(n.slice(0, 2).toUpperCase())}</span>`;
    })
    .join("")}</div>`;
}

function renderPowerPodium(allTeams) {
  const topCur = allTeams.reduce((a, b) => (b.power.cur > a.power.cur ? b : a), allTeams[0]);
  const topProj = allTeams.reduce((a, b) => (b.power.proj > a.power.proj ? b : a), allTeams[0]);
  const bestRoi = allTeams.reduce((a, b) => (powerGainPct(b.power) > powerGainPct(a.power) ? b : a), allTeams[0]);

  const cards = [
    {
      label: "#1 Đánh Ngay",
      team: topCur,
      metric: `~${topCur.power.cur}k DPS`,
      sub: `${topCur.power.curTier} → ${topCur.power.projTier} · ${topCur.power.badge}`,
      tone: "podium-cur",
    },
    {
      label: "#1 Trần 7.2",
      team: topProj,
      metric: `~${topProj.power.proj}k DPS`,
      sub: `Tier ${topProj.power.projTier} · +${powerGainPct(topProj.power)}%`,
      tone: "podium-proj",
    },
    {
      label: "#1 Tiềm Năng",
      team: bestRoi,
      metric: `+${powerGainPct(bestRoi.power)}%`,
      sub: `${topCur.power.short} +${powerGainPct(topCur.power)}% (1 bí cảnh)`,
      tone: "podium-roi",
    },
  ];

  return `
    <div class="power-podium">
      ${cards
        .map((card) => {
          const lead = byName(card.team.members[0]);
          const el = lead?.element || "Geo";
          const faces = card.team.members
            .map((n) => {
              const c = byName(n);
              return c?.icon ? `<img src="${esc(c.icon)}" alt="${esc(n)}" referrerpolicy="no-referrer" />` : "";
            })
            .join("");
          return `
            <div class="podium-card ${card.tone}" style="--el: var(--el-${esc(el)}, 211,188,142);" data-jump-team="${card.team.idx}">
              ${lead?.splash ? `<img class="podium-splash" src="${esc(lead.splash)}" alt="" referrerpolicy="no-referrer" />` : ""}
              <div class="podium-body">
                <span class="podium-label">${esc(card.label)}</span>
                <div class="podium-title-row">
                  <strong>${esc(card.team.title)}</strong>
                  <span class="podium-metric">${esc(card.metric)}</span>
                </div>
                <div class="podium-foot">
                  <div class="podium-faces">${faces}</div>
                  <small>${esc(card.sub)}</small>
                </div>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderPowerChart(allTeams) {
  const filtered = allTeams.filter((t) => APP.powerTag === "all" || t.power.tags.includes(APP.powerTag));
  const sorted = [...filtered].sort((a, b) => {
    if (APP.powerSort === "cur") return b.power.cur - a.power.cur || b.power.proj - a.power.proj;
    if (APP.powerSort === "gain") return powerGainPct(b.power) - powerGainPct(a.power) || b.power.proj - a.power.proj;
    return b.power.proj - a.power.proj || b.power.cur - a.power.cur;
  });

  const rowsHtml = sorted
    .map((t, rankIdx) => {
      const p = t.power;
      const ready = calcTeamReadiness(t.members);
      const gain = powerGainPct(p);
      const chipsHtml = (p.chips || [])
        .map((ch) => `<span class="up-chip">${esc(ch)}</span>`)
        .join("");

      return `
        <div class="bullet-row">
          <div class="bullet-team">
            <div class="bullet-head">
              <span class="rank-num">#${rankIdx + 1}</span>
              <button type="button" class="power-team-link" data-jump-team="${t.idx}">${esc(t.title)}</button>
            </div>
            <div class="bullet-sub">
              <span class="power-badge status-${esc(t.status)}">${esc(p.badge)}</span>
              <span class="ready-pill" title="Mức hoàn thiện (Lv/VK/TDV/TP)">Build ${ready.pct}%</span>
            </div>
            ${renderTeamFaces(t.members)}
          </div>

          <div class="bullet-viz">
            <div class="bullet-bar-line">
              <div class="bullet-track" title="Hiện tại ~${p.cur}k · Dự tính ~${p.proj}k DPS">
                <i class="tick-line" style="left:55%"></i>
                <i class="tick-line" style="left:75%"></i>
                <i class="tick-line" style="left:90%"></i>
                <div class="bullet-proj" style="width:${p.proj}%"></div>
                <div class="bullet-cur" style="width:${p.cur}%"></div>
              </div>
              <div class="bullet-nums">
                <span class="dps-pair"><strong>${p.cur}k</strong> → <b class="proj-val">${p.proj}k</b></span>
                <span class="power-gain">+${gain}%</span>
                <span class="tier-shift">
                  <em class="tier-pill ${tierClass(p.curTier)}">${esc(p.curTier)}</em>
                  <span class="swap-arrow">→</span>
                  <em class="tier-pill ${tierClass(p.projTier)}">${esc(p.projTier)}</em>
                </span>
                <button type="button" class="vs-mini-btn" data-vs-pick="${t.idx}" title="So Kè 1v1">VS</button>
              </div>
            </div>

            <div class="bullet-chips">
              <span class="cost-pill ${costClass(p.cost)}">${esc(p.cost)}</span>
              ${chipsHtml}
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <div class="bullet-legend-row">
      <span><i class="leg-cur"></i> Hiện tại (${esc(formatCrawlDate())})</span>
      <span><i class="leg-proj"></i> Dự tính</span>
      <span><i class="leg-tick"></i> 55k (36★) · 75k (Nhanh) · 90k (S+)</span>
    </div>

    <div class="bullet-board">
      <div class="bullet-axis-head">
        <div class="bullet-axis-title">Đội hình</div>
        <div class="bullet-axis-scale">
          <span style="left:0%">0k</span>
          <span style="left:55%">55k</span>
          <span style="left:75%">75k</span>
          <span style="left:90%">90k</span>
        </div>
      </div>
      ${rowsHtml}
    </div>
  `;
}

function renderPowerMatrix(allTeams) {
  const padL = 62;
  const padR = 26;
  const padT = 28;
  const padB = 46;
  const W = 820;
  const H = 430;
  const curVals = allTeams.map((t) => t.power.cur);
  const projVals = allTeams.map((t) => t.power.proj);
  const minCur = Math.min(...curVals);
  const maxCur = Math.max(...curVals);
  const xMin = Math.min(40, Math.floor((minCur - 8) / 5) * 5);
  const xMax = Math.max(82, Math.ceil((maxCur + 6) / 5) * 5);
  const yMin = Math.min(50, Math.floor((Math.min(...projVals) - 6) / 5) * 5);
  const yMax = Math.max(102, Math.ceil((Math.max(...projVals) + 4) / 5) * 5);
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const pxX = (v) => padL + ((v - xMin) / (xMax - xMin)) * plotW;
  const pxY = (v) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

  const xMid = pxX(Math.min(xMax - 6, Math.max(xMin + 6, 58)));
  const yMid = pxY(70);

  const xTicks = [];
  for (let v = Math.ceil((xMin + 2) / 10) * 10; v <= xMax - 2; v += 10) xTicks.push(v);
  const yTicks = [60, 70, 80, 90, 100];
  const diagStart = Math.max(xMin, yMin);
  const diagEnd = Math.min(xMax, yMax);

  const clips = allTeams
    .map((t) => {
      const cx = pxX(t.power.cur).toFixed(1);
      const cy = pxY(t.power.proj).toFixed(1);
      return `<clipPath id="mx-clip-${t.idx}"><circle cx="${cx}" cy="${cy}" r="14" /></clipPath>`;
    })
    .join("");

  const nodes = allTeams
    .map((t) => {
      const p = t.power;
      const cx = pxX(p.cur);
      const cy = pxY(p.proj);
      const lead = byName(t.members[0]);
      const stroke = EL_HEX[lead?.element || "Geo"] || "#d3bc8e";
      const isAct = t.idx === APP.matrixActive;

      let lx = cx;
      let ly = cy - 20;
      let anchor = "middle";
      if (p.labelPos === "right") {
        lx = cx + 19;
        ly = cy + 4;
        anchor = "start";
      } else if (p.labelPos === "left") {
        lx = cx - 19;
        ly = cy + 4;
        anchor = "end";
      } else if (p.labelPos === "bottom") {
        lx = cx;
        ly = cy + 28;
        anchor = "middle";
      }

      return `
        <g class="matrix-node ${isAct ? "is-active" : ""}" data-matrix-pick="${t.idx}">
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="20" fill="transparent" />
          ${isAct ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="19" fill="none" stroke="#f1ece1" stroke-width="1.5" stroke-dasharray="3 2" />` : ""}
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="15" fill="#181520" stroke="${stroke}" stroke-width="${isAct ? 2.5 : 1.7}" />
          ${lead?.icon ? `<image href="${esc(lead.icon)}" x="${(cx - 14).toFixed(1)}" y="${(cy - 14).toFixed(1)}" width="28" height="28" clip-path="url(#mx-clip-${t.idx})" preserveAspectRatio="xMidYMid slice" />` : ""}
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" class="matrix-lbl">${esc(p.short)}</text>
        </g>
      `;
    })
    .join("");

  const act = allTeams[APP.matrixActive] || allTeams[0];
  const actP = act.power;
  const actReady = calcTeamReadiness(act.members);
  const actLead = byName(act.members[0]);

  return `
    <div class="matrix-layout">
      <div class="matrix-canvas-card">
        <svg viewBox="0 0 ${W} ${H}" class="matrix-svg" role="img" aria-label="Bản đồ 2D sức mạnh hiện tại và dự tính">
          <defs>${clips}</defs>

          <!-- Quadrants -->
          <rect x="${padL}" y="${padT}" width="${(xMid - padL).toFixed(1)}" height="${(yMid - padT).toFixed(1)}" fill="rgba(176, 122, 245, 0.06)" />
          <rect x="${xMid.toFixed(1)}" y="${padT}" width="${(W - padR - xMid).toFixed(1)}" height="${(yMid - padT).toFixed(1)}" fill="rgba(108, 212, 165, 0.08)" />
          <rect x="${padL}" y="${yMid.toFixed(1)}" width="${(xMid - padL).toFixed(1)}" height="${(H - padB - yMid).toFixed(1)}" fill="rgba(232, 114, 114, 0.04)" />
          <rect x="${xMid.toFixed(1)}" y="${yMid.toFixed(1)}" width="${(W - padR - xMid).toFixed(1)}" height="${(H - padB - yMid).toFixed(1)}" fill="rgba(211, 188, 142, 0.05)" />

          <!-- Quadrant Titles -->
          <text x="${padL + 10}" y="${padT + 18}" class="q-title q-purple">⚡ TIỀM NĂNG LỚN</text>
          <text x="${W - padR - 10}" y="${padT + 18}" text-anchor="end" class="q-title q-green">★ ƯU TIÊN #1</text>
          <text x="${padL + 10}" y="${H - padB - 10}" class="q-title q-muted">↻ TÌNH HUỐNG</text>
          <text x="${W - padR - 10}" y="${H - padB - 10}" text-anchor="end" class="q-title q-gold">✓ ỔN ĐỊNH</text>

          <!-- Grid lines & ticks -->
          ${xTicks
            .map((xv) => {
              const x = pxX(xv).toFixed(1);
              return `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" class="mx-grid" />
                      <text x="${x}" y="${H - padB + 18}" text-anchor="middle" class="mx-tick">${xv}k</text>`;
            })
            .join("")}
          ${yTicks
            .map((yv) => {
              const y = pxY(yv).toFixed(1);
              return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="mx-grid" />
                      <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" class="mx-tick">${yv}k</text>`;
            })
            .join("")}

          <!-- Threshold dividers -->
          <line x1="${xMid.toFixed(1)}" y1="${padT}" x2="${xMid.toFixed(1)}" y2="${H - padB}" class="mx-divider" />
          <line x1="${padL}" y1="${yMid.toFixed(1)}" x2="${W - padR}" y2="${yMid.toFixed(1)}" class="mx-divider" />

          <!-- Y=X diagonal reference -->
          ${diagEnd > diagStart ? `<line x1="${pxX(diagStart).toFixed(1)}" y1="${pxY(diagStart).toFixed(1)}" x2="${pxX(diagEnd).toFixed(1)}" y2="${pxY(diagEnd).toFixed(1)}" class="mx-diag" />` : ""}

          <!-- Axis labels -->
          <text x="${((padL + W - padR) / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="mx-axis">Hiện tại (k DPS) →</text>
          <text x="16" y="${((padT + H - padB) / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 16 ${((padT + H - padB) / 2).toFixed(1)})" class="mx-axis">Dự tính (k DPS) →</text>

          ${nodes}
        </svg>
      </div>

      <aside class="matrix-inspector" style="--el: var(--el-${esc(actLead?.element || "Geo")}, 211,188,142);">
        ${actLead?.splash ? `<img class="inspector-splash" src="${esc(actLead.splash)}" alt="" referrerpolicy="no-referrer" />` : ""}
        <div class="inspector-inner">
          <div class="inspector-eyebrow">Chi tiết đội</div>
          <h3>${esc(act.title)}</h3>
          <div class="inspector-badges">
            <span class="power-badge status-${esc(act.status)}">${esc(actP.badge)}</span>
            <span class="cost-pill ${costClass(actP.cost)}">${esc(actP.cost)}</span>
          </div>

          ${renderTeamFaces(act.members)}

          <div class="inspector-meter">
            <div class="bullet-track">
              <div class="bullet-proj" style="width:${actP.proj}%"></div>
              <div class="bullet-cur" style="width:${actP.cur}%"></div>
            </div>
            <div class="power-nums">
              <span><strong>${actP.cur}k</strong> → <strong class="proj-val">${actP.proj}k DPS</strong></span>
              <span class="power-gain">+${powerGainPct(actP)}%</span>
            </div>
          </div>

          <div class="inspector-stats">
            <div><span>Tier</span><strong>${esc(actP.curTier)} → ${esc(actP.projTier)}</strong></div>
            <div><span>Build</span><strong>${actReady.pct}% (Lv.${actReady.avgLv})</strong></div>
            <div><span>TDV +20</span><strong>${actReady.maxArts}/${act.members.length * 5}</strong></div>
          </div>

          <div class="inspector-chips">
            ${(actP.chips || []).map((ch) => `<span class="up-chip">${esc(ch)}</span>`).join("")}
          </div>

          <div class="inspector-actions">
            <button type="button" class="power-jump-btn" data-jump-team="${act.idx}">Đội Hình →</button>
            <button type="button" class="vs-mini-btn" data-vs-pick="${act.idx}">So kè 1v1 →</button>
          </div>
        </div>
      </aside>
    </div>
  `;
}

function renderPowerVs(allTeams) {
  const a = allTeams[APP.vsA] || allTeams[0];
  const b = allTeams[APP.vsB] || allTeams[12] || allTeams[1];
  const rA = calcTeamReadiness(a.members);
  const rB = calcTeamReadiness(b.members);
  const gA = powerGainPct(a.power);
  const gB = powerGainPct(b.power);

  const presets = [
    [0, 12, "Neuv+Furina vs Mitya+Diona"],
    [12, 13, "Mitya+Diona vs Mitya+Layla"],
    [1, 2, "Raiden+Furina vs National"],
    [11, 5, "Navia vs Hu Tao"],
  ];

  const metrics = [
    { label: "Hiện tại", vA: a.power.cur, vB: b.power.cur, fmtA: `${a.power.cur}k`, fmtB: `${b.power.cur}k`, max: 100 },
    { label: "Dự tính", vA: a.power.proj, vB: b.power.proj, fmtA: `${a.power.proj}k`, fmtB: `${b.power.proj}k`, max: 100 },
    { label: "Tiềm năng", vA: gA, vB: gB, fmtA: `+${gA}%`, fmtB: `+${gB}%`, max: Math.max(gA, gB, 100) },
    { label: "Hoàn thiện", vA: rA.pct, vB: rB.pct, fmtA: `${rA.pct}%`, fmtB: `${rB.pct}%`, max: 100 },
  ];

  const renderHeaderCard = (team, ready, side) => {
    const lead = byName(team.members[0]);
    const el = lead?.element || "Geo";
    const opts = allTeams
      .map((t) => `<option value="${t.idx}" ${t.idx === team.idx ? "selected" : ""}>${esc(t.title)} (${t.power.cur}k→${t.power.proj}k)</option>`)
      .join("");
    return `
      <div class="vs-card vs-side-${side}" style="--el: var(--el-${esc(el)}, 211,188,142);">
        ${lead?.splash ? `<img class="vs-splash" src="${esc(lead.splash)}" alt="" referrerpolicy="no-referrer" />` : ""}
        <div class="vs-card-inner">
          <select class="vs-select" data-vs-select="${side}" aria-label="Chọn đội ${side.toUpperCase()}">${opts}</select>
          <div class="vs-meta-row">
            <span class="tier-pill ${tierClass(team.power.curTier)}">${esc(team.power.curTier)}</span>
            <span class="swap-arrow">→</span>
            <span class="tier-pill ${tierClass(team.power.projTier)}">${esc(team.power.projTier)}</span>
            <span class="cost-pill ${costClass(team.power.cost)}">${esc(team.power.cost)}</span>
          </div>
          ${renderTeamFaces(team.members)}
          <div class="vs-chips">
            ${(team.power.chips || []).map((ch) => `<span class="up-chip">${esc(ch)}</span>`).join("")}
          </div>
          <div class="vs-sub-info">Build ${ready.pct}% · TDV +20: ${ready.maxArts}/20 · VK 90: ${ready.maxWeapons}/4</div>
        </div>
      </div>
    `;
  };

  const barsHtml = metrics
    .map((m) => {
      const wA = Math.round((m.vA / m.max) * 100);
      const wB = Math.round((m.vB / m.max) * 100);
      const winA = m.vA > m.vB;
      const winB = m.vB > m.vA;
      return `
        <div class="vs-metric-row">
          <div class="vs-val vs-val-a ${winA ? "is-win" : ""}">${esc(m.fmtA)}</div>
          <div class="vs-bar-a"><div class="vs-fill vs-fill-a ${winA ? "is-win" : ""}" style="width:${wA}%"></div></div>
          <div class="vs-metric-lbl">${esc(m.label)}</div>
          <div class="vs-bar-b"><div class="vs-fill vs-fill-b ${winB ? "is-win" : ""}" style="width:${wB}%"></div></div>
          <div class="vs-val vs-val-b ${winB ? "is-win" : ""}">${esc(m.fmtB)}</div>
        </div>
      `;
    })
    .join("");

  const curWinner = a.power.cur >= b.power.cur ? a : b;
  const projWinner = a.power.proj >= b.power.proj ? a : b;

  return `
    <div class="vs-presets">
      <span class="power-sort-lbl">Kèo nhanh:</span>
      ${presets
        .map(([ia, ib, label]) => `<button type="button" class="filter-btn ${APP.vsA === ia && APP.vsB === ib ? "active" : ""}" data-vs-preset="${ia},${ib}">${esc(label)}</button>`)
        .join("")}
    </div>

    <div class="vs-grid">
      ${renderHeaderCard(a, rA, "a")}
      <div class="vs-badge-mid">VS</div>
      ${renderHeaderCard(b, rB, "b")}
    </div>

    <div class="vs-bars-card">
      ${barsHtml}
    </div>

    <div class="onslaught-banner vs-verdict">
      <strong>Chốt kèo:</strong>
      Đánh ngay → <strong>${esc(curWinner.title)}</strong> (${curWinner.power.cur}k)
      · Trần dài hạn → <strong>${esc(projWinner.title)}</strong> (${projWinner.power.proj}k · ${esc(projWinner.power.projTier)}).
    </div>
  `;
}

function renderPowerView() {
  const allTeams = getDynamicTeams();

  const subTabs = [
    ["chart", "Biểu Đồ DPS"],
    ["matrix", "Bản Đồ 2D"],
    ["vs", "So Kè 1v1"],
  ];
  const tagButtons = [
    ["all", `Tất cả (${allTeams.length})`],
    ["st", "Đơn"],
    ["aoe", "AOE"],
    ["upgrade", "Tăng mạnh"],
  ];
  const sortButtons = [
    ["proj", "Dự tính ↓"],
    ["cur", "Hiện tại ↓"],
    ["gain", "Tăng % ↓"],
  ];

  let body = "";
  if (APP.powerTab === "matrix") body = renderPowerMatrix(allTeams);
  else if (APP.powerTab === "vs") body = renderPowerVs(allTeams);
  else body = renderPowerChart(allTeams);

  return `
    ${renderPowerPodium(allTeams)}

    <div class="power-subbar">
      <div class="power-subtabs">
        ${subTabs
          .map(([k, label]) => `<button type="button" class="subtab-btn ${APP.powerTab === k ? "active" : ""}" data-power-tab="${k}">${esc(label)}</button>`)
          .join("")}
      </div>

      ${
        APP.powerTab === "chart"
          ? `<div class="power-chart-tools">
              <div class="filter-group">
                ${tagButtons
                  .map(([k, label]) => `<button type="button" class="filter-btn ${APP.powerTag === k ? "active" : ""}" data-power-tag="${k}">${esc(label)}</button>`)
                  .join("")}
              </div>
              <div class="filter-group">
                <span class="power-sort-lbl">Xếp:</span>
                ${sortButtons
                  .map(([k, label]) => `<button type="button" class="filter-btn ${APP.powerSort === k ? "active" : ""}" data-power-sort="${k}">${esc(label)}</button>`)
                  .join("")}
              </div>
            </div>`
          : `<span class="power-hint">${APP.powerTab === "matrix" ? "Bấm từng icon trên bản đồ" : "Chọn 2 đội để so trực diện"}</span>`
      }
    </div>

    ${body}
  `;
}

function renderWeekView() {
  const todayKey = new Date().getDay();
  return `
    <div class="onslaught-banner">
      <strong>Ảo Cảnh Hiểm Ác (11.11–15.12):</strong>
      10 ngày đầu kỳ: <strong>120 Nhựa = +1 TDV 5★</strong> · Mốc <strong>1,200</strong> nhận <em>Dust of Enlightenment</em>.
    </div>
    <div class="week-list">
      ${FARM_DAYS.map((d) => {
        const isToday = d.key === todayKey;
        const chips = (d.resinChips || []).map((t) => `<span class="week-chip">${esc(t)}</span>`).join("");
        return `
          <div class="week-row ${isToday ? "is-today" : ""}">
            <div class="week-day">
              <strong>${esc(d.title)}</strong>
              ${isToday ? `<small>Hôm nay</small>` : ""}
            </div>
            <div class="week-faces">${renderFaceStrip(d.chars)}</div>
            <div class="week-tasks">
              <div class="week-chips">${chips}</div>
              <small>${esc(d.extra)}</small>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderBenchmarksView() {
  const allEval = Object.keys(CHAR_BENCHMARKS)
    .map((n) => evalCharBenchmark(n))
    .filter(Boolean);

  const countByStatus = (st) => allEval.filter((x) => x.status === st).length;
  const groups = [
    ["all", `Tất cả (${allEval.length})`],
    ["core", "Ưu tiên"],
    ["dps", "DPS"],
    ["support", "Support"],
  ];
  const sorts = [
    ["score_asc", "Thiếu nhất ↑"],
    ["score_desc", "Đạt chuẩn ↓"],
    ["level", "Level ↓"],
  ];

  const list = allEval
    .filter((x) => APP.benchGroup === "all" || x.spec.group === APP.benchGroup)
    .filter((x) => APP.benchStatus === "all" || x.status === APP.benchStatus)
    .sort((a, b) => {
      if (APP.benchSort === "score_desc") return b.score - a.score || b.c.level - a.c.level;
      if (APP.benchSort === "level") return b.c.level - a.c.level || b.score - a.score;
      return a.score - b.score || b.c.level - a.c.level;
    });

  return `
    <div class="bench-summary">
      <button type="button" class="bench-kpi kpi-ok ${APP.benchStatus === "ok" ? "active" : ""}" data-bench-status="ok">
        <span>Đạt chuẩn (≥90%)</span>
        <strong>${countByStatus("ok")}</strong>
      </button>
      <button type="button" class="bench-kpi kpi-warn ${APP.benchStatus === "warn" ? "active" : ""}" data-bench-status="warn">
        <span>Gần đạt (72–89%)</span>
        <strong>${countByStatus("warn")}</strong>
      </button>
      <button type="button" class="bench-kpi kpi-bad ${APP.benchStatus === "bad" ? "active" : ""}" data-bench-status="bad">
        <span>Cần nâng (&lt;72%)</span>
        <strong>${countByStatus("bad")}</strong>
      </button>
    </div>

    <div class="tracker-controls">
      <div class="power-subtabs">
        ${groups.map(([k, label]) => `<button type="button" class="subtab-btn ${APP.benchGroup === k ? "active" : ""}" data-bench-group="${k}">${esc(label)}</button>`).join("")}
      </div>
      <div class="filter-group">
        ${sorts.map(([k, label]) => `<button type="button" class="filter-btn ${APP.benchSort === k ? "active" : ""}" data-bench-sort="${k}">${esc(label)}</button>`).join("")}
      </div>
    </div>

    <div class="bench-list">
      ${list
        .map(
          (b) => `
          <div class="bench-row" data-open-char="${esc(b.name)}">
            <div class="col-char">
              ${b.c.icon ? `<img src="${esc(b.c.icon)}" alt="${esc(b.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
              <div class="char-id">
                <strong>${esc(b.name)}</strong>
                <small>Lv.${esc(b.c.level)} C${esc(b.c.constellation)} · ${esc(b.spec.role)}</small>
              </div>
            </div>
            <div class="bench-score score-${b.status}">${b.score}%</div>
            ${renderBenchMeters(b.items, false)}
            <span class="row-chevron" aria-hidden="true">›</span>
          </div>
        `
        )
        .join("") || `<div class="empty-done">Không có nhân vật nào trong nhóm lọc này.</div>`}
    </div>
  `;
}

function openCharModal(name) {
  if (!name) return;
  APP.modalChar = name;
  document.body.classList.add("modal-open");
  renderModal();
}

function closeCharModal() {
  if (!APP.modalChar) return;
  APP.modalChar = null;
  document.body.classList.remove("modal-open");
  const root = document.getElementById("modal-root");
  if (root) root.innerHTML = "";
}

function renderModal() {
  const root = document.getElementById("modal-root");
  if (!root) return;
  const name = APP.modalChar;
  if (!name) {
    root.innerHTML = "";
    return;
  }

  const c = byName(name);
  const act = findActionForChar(name);
  const guide = CHAR_GUIDES[name] || null;
  if (!c && !act) {
    closeCharModal();
    return;
  }

  const el = c?.element || "Geo";
  const isDone = act ? !!APP.done[act.id] : false;
  const setMeta = act?.setKey ? SET_META[act.setKey] : null;
  const fromC = act?.swapFrom ? byName(act.swapFrom) : null;
  const w = c?.weapon;

  // Stat cards (core + non-zero elemental/physical DMG)
  const coreStats = [
    ["HP tối đa", stat(c, "Giới Hạn HP")],
    ["Tấn công", stat(c, "Tấn Công")],
    ["Phòng ngự", stat(c, "Phòng Ngự")],
    ["Tỷ lệ Bạo kích", stat(c, "Tỷ Lệ Bạo Kích")],
    ["ST Bạo kích", stat(c, "Sát Thương Bạo Kích")],
    ["Hiệu quả Nạp", stat(c, "Hiệu Quả Nạp Nguyên Tố")],
    ["Tinh thông", stat(c, "Tinh Thông Nguyên Tố")],
  ];
  const dmgEntries = Object.entries(c?.stats || {})
    .filter(([k, v]) => k.startsWith("Tăng Sát Thương ") && v?.final && v.final !== "0.0%" && v.final !== "-")
    .map(([k, v]) => [k.replace("Tăng Sát Thương Nguyên Tố ", "ST ").replace("Tăng Sát Thương ", "ST "), v.final]);

  // Related surplus / collect suggestions
  const relatedSurplus = SURPLUS_WEAPONS.filter((s) => s.from === name || s.to === name);
  const relatedCollect = COLLECT_WEAPONS.filter((cw) => (cw.chars || []).includes(name));
  const weaponNotes = [];
  if (act?.swapNote) {
    weaponNotes.push({
      title: fromC ? `Gợi ý đổi từ ${act.swapFrom}: ${fromC.weapon?.name || ""}` : "Ghi chú vũ khí hiện tại",
      desc: act.swapNote,
    });
  }
  relatedSurplus.forEach((s) => {
    const wn = s.customWeapon?.name || (s.from ? byName(s.from)?.weapon?.name : "") || "Vũ khí dư";
    weaponNotes.push({ title: `${wn} — ${s.action}`, desc: s.plan });
  });
  relatedCollect.forEach((cw) => {
    weaponNotes.push({ title: `Thu thập: ${cw.name} (${cw.source})`, desc: cw.why });
  });

  const arts = c?.artifacts || [];
  const artMissingWarn = arts.length < 5 ? ` · Đang thiếu ${5 - arts.length} món` : "";
  const bench = c ? evalCharBenchmark(name) : null;

  root.innerHTML = `
    <div class="char-modal-backdrop" id="char-modal-backdrop">
      <div class="char-modal" role="dialog" aria-modal="true" aria-labelledby="modal-char-name" style="--el: var(--el-${esc(el)}, 211,188,142);">
        <div class="modal-head">
          ${c?.splash ? `<img class="modal-splash" src="${esc(c.splash)}" alt="" referrerpolicy="no-referrer" />` : ""}
          <div class="modal-head-left">
            ${c?.icon ? `<img class="modal-avatar" src="${esc(c.icon)}" alt="${esc(name)}" referrerpolicy="no-referrer" />` : ""}
            <div class="modal-title-wrap">
              <h2 id="modal-char-name">
                ${esc(name)}
                <span class="modal-el-pill">${esc(el)}</span>
              </h2>
              <div class="modal-sub">${c ? `Lv.${esc(c.level)} · C${esc(c.constellation)} · Thiên phú ${esc(c.talent_levels)}` : "Nhân vật mục tiêu"}</div>
            </div>
          </div>
          <div class="modal-head-actions">
            ${act ? `<button class="modal-done-btn ${isDone ? "is-done" : ""}" data-modal-done="${esc(act.id)}">${isDone ? "✓ Đã hoàn thành" : "Đánh dấu đã xong"}</button>` : ""}
            <button class="modal-close" data-modal-close="1" aria-label="Đóng">×</button>
          </div>
        </div>

        <section class="modal-section">
          <h3 class="modal-section-title">Kế hoạch &amp; Dòng chính</h3>
          ${
            act || guide
              ? `
                ${
                  act
                    ? `<div class="modal-fix-summary">
                        <strong>${esc(getActionShortFix(act, c))}</strong>
                        <span class="fix-badge ${act.bucket === "now" ? "" : "warn"}">${act.bucket === "now" ? "● Làm ngay" : act.bucket === "farm" ? "● Cần farm" : "● Snezhnaya"}</span>
                      </div>`
                    : ""
                }
                <div class="modal-mainstats">
                  ${guide ? `<div><strong>Dòng chính:</strong> ${esc(guide.mainStats)}</div><div><strong>Ngưỡng đẹp:</strong> ${esc(guide.targets)}</div>` : `<div>${esc(act.fixSub)}</div>`}
                </div>
                ${
                  guide?.steps?.length
                    ? `<ol class="modal-steps">${guide.steps.map((st) => `<li>${esc(st)}</li>`).join("")}</ol>`
                    : ""
                }
                ${
                  setMeta
                    ? `<div class="modal-set-target">
                        <img src="${esc(setMeta.icon)}" alt="${esc(setMeta.name)}" referrerpolicy="no-referrer" />
                        <div>
                          <strong>${esc(setMeta.name)}</strong>
                          <small>Nơi farm: ${esc(setMeta.where)}</small>
                        </div>
                      </div>`
                    : ""
                }
              `
              : `<strong style="color:var(--ok); font-size:13.5px;">✓ Build hiện tại đã ổn định — không có hạng mục cần sửa gấp.</strong>`
          }
        </section>

        ${
          c
            ? `<section class="modal-section">
                <div class="modal-section-head">
                  <h3 class="modal-section-title">${bench ? `So sánh chỉ số lý tưởng (${esc(formatCrawlDate())})` : `Chỉ số thực tế (${esc(formatCrawlDate())})`}</h3>
                  ${bench ? `<span class="bench-score score-${bench.status}">Đạt ${bench.score}%</span>` : ""}
                </div>
                ${
                  bench
                    ? `${renderBenchMeters(bench.items, true)}
                       ${dmgEntries.length ? `<div class="modal-extra-stats">${dmgEntries.map(([label, val]) => `<span>${esc(label)}: <strong>${esc(val)}</strong></span>`).join("")}</div>` : ""}`
                    : `<div class="modal-stats-grid">
                        ${[...coreStats, ...dmgEntries]
                          .map(([label, val]) => `<div class="modal-stat-item"><span>${esc(label)}</span><strong>${esc(val)}</strong></div>`)
                          .join("")}
                      </div>`
                }
              </section>`
            : ""
        }

        <section class="modal-section">
          <h3 class="modal-section-title">Vũ khí &amp; Hoán đổi</h3>
          ${
            w?.name
              ? `<div class="modal-weapon-box">
                  ${w.icon ? `<img src="${esc(w.icon)}" alt="${esc(w.name)}" referrerpolicy="no-referrer" />` : ""}
                  <div>
                    <strong>${esc(w.name)} (${esc(w.rarity || 4)}★ · Lv.${esc(w.level || 1)} · R${esc(w.refinement || 1)})</strong>
                    <small>${w.base_atk ? `Base ATK ${esc(w.base_atk)}` : ""}${w.substat_name ? ` · ${esc(w.substat_name)} ${esc(w.substat_val)}` : ""}</small>
                  </div>
                </div>`
              : `<div class="modal-sub">Chưa có dữ liệu vũ khí.</div>`
          }
          ${
            weaponNotes.length
              ? `<div class="modal-swap-note">
                  ${weaponNotes.map((n) => `<div><strong>${esc(n.title)}:</strong> <small>${esc(n.desc)}</small></div>`).join("")}
                </div>`
              : ""
          }
        </section>

        ${
          c
            ? `<section class="modal-section">
                <h3 class="modal-section-title">Thánh Di Vật (${arts.length}/5)${artMissingWarn ? `<span style="color:var(--bad);">${esc(artMissingWarn)}</span>` : ""} ${c.artifact_sets ? `· <span style="color:var(--muted); text-transform:none; font-weight:500;">${esc(c.artifact_sets)}</span>` : ""}</h3>
                ${
                  arts.length
                    ? `<div class="modal-relic-grid">
                        ${arts
                          .map((ar) => {
                            const ev = evalArtifact(ar, c);
                            return `
                              <div class="relic-card rc-${ev.cvTier} modal-relic-card">
                                <div class="rc-head">
                                  <div class="rc-ico-wrap">
                                    ${ar.icon ? `<img class="rc-ico" src="${esc(ar.icon)}" alt="${esc(ev.slotShort)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
                                  </div>
                                  <div class="rc-title">
                                    <div class="rc-main-row">
                                      <strong>${esc(shortStatName(ar.main_stat))} ${esc(ar.main_val)}</strong>
                                      <span class="rc-lvl ${ev.level < 20 ? "is-low" : ""}">+${esc(ev.level)}</span>
                                    </div>
                                    <small>${esc(ev.slotShort)} · ${esc(ar.set)}</small>
                                  </div>
                                  <div class="rc-badges">
                                    ${ev.cv > 0 ? `<span class="cv-pill cv-${ev.cvTier}">${ev.cv.toFixed(1)} CV</span>` : ""}
                                    ${ev.is4Liner ? `<span class="four-pill is-4">4 dòng</span>` : ""}
                                  </div>
                                </div>
                                ${renderSubstatMiniGrid(ar.substats)}
                              </div>
                            `;
                          })
                          .join("")}
                      </div>`
                    : `<div class="modal-sub">Chưa lắp mảnh Thánh Di Vật nào.</div>`
                }
              </section>`
            : ""
        }
      </div>
    </div>
  `;

  const backdrop = document.getElementById("char-modal-backdrop");
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCharModal();
    });
  }
  root.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", closeCharModal);
  });
  root.querySelectorAll("[data-modal-done]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-modal-done");
      APP.done[id] = !APP.done[id];
      saveDone();
      render();
      renderModal();
    });
  });
}

function render() {
  let content = "";
  if (APP.view === "tracker") content = renderTrackerView();
  else if (APP.view === "bench") content = renderBenchmarksView();
  else if (APP.view === "artifacts") content = renderArtifactsView();
  else if (APP.view === "stage") content = renderStageView();
  else if (APP.view === "power") content = renderPowerView();
  else content = renderWeekView();

  document.getElementById("app-root").innerHTML = [
    renderTodayStrip(),
    renderViewBar(),
    content,
  ].join("");

  document.querySelectorAll(".view-tab").forEach((b) => {
    b.addEventListener("click", () => {
      APP.view = b.getAttribute("data-view");
      render();
    });
  });

  document.querySelectorAll("[data-view-jump]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.view = b.getAttribute("data-view-jump");
      render();
    });
  });

  document.querySelectorAll(".filter-btn[data-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.filter = b.getAttribute("data-filter");
      render();
    });
  });

  document.querySelectorAll("[data-tracker-tab]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.trackerTab = b.getAttribute("data-tracker-tab");
      render();
    });
  });

  document.querySelectorAll("[data-bench-group]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.benchGroup = b.getAttribute("data-bench-group");
      render();
    });
  });

  document.querySelectorAll("[data-bench-status]").forEach((b) => {
    b.addEventListener("click", () => {
      const st = b.getAttribute("data-bench-status");
      APP.benchStatus = APP.benchStatus === st ? "all" : st;
      render();
    });
  });

  document.querySelectorAll("[data-bench-sort]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.benchSort = b.getAttribute("data-bench-sort");
      render();
    });
  });

  document.querySelectorAll("[data-art-tab]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artTab = b.getAttribute("data-art-tab");
      render();
    });
  });

  document.querySelectorAll("[data-art-swap-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artSwapFilter = b.getAttribute("data-art-swap-filter");
      render();
    });
  });

  document.querySelectorAll("[data-art-audit-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artAuditFilter = b.getAttribute("data-art-audit-filter");
      render();
    });
  });

  document.querySelectorAll("[data-art-vmode]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artVaultMode = b.getAttribute("data-art-vmode");
      APP.artLimit = 36;
      render();
    });
  });

  document.querySelectorAll("[data-art-slot]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artSlot = b.getAttribute("data-art-slot");
      APP.artLimit = 36;
      render();
    });
  });

  document.querySelectorAll("[data-art-set]").forEach((sel) => {
    sel.addEventListener("change", () => {
      APP.artSet = sel.value;
      APP.artLimit = 36;
      render();
    });
  });

  document.querySelectorAll("[data-art-char]").forEach((sel) => {
    sel.addEventListener("change", () => {
      APP.artChar = sel.value;
      APP.artLimit = 36;
      render();
    });
  });

  document.querySelectorAll("[data-art-sort]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artSort = b.getAttribute("data-art-sort");
      APP.artLimit = 36;
      render();
    });
  });

  document.querySelectorAll("[data-art-more]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.artLimit += 36;
      render();
    });
  });

  document.querySelectorAll("[data-power-tab]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.powerTab = b.getAttribute("data-power-tab");
      render();
    });
  });

  document.querySelectorAll("[data-power-tag]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.powerTag = b.getAttribute("data-power-tag");
      render();
    });
  });

  document.querySelectorAll("[data-power-sort]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.powerSort = b.getAttribute("data-power-sort");
      render();
    });
  });

  document.querySelectorAll("[data-matrix-pick]").forEach((el) => {
    el.addEventListener("click", () => {
      APP.matrixActive = Number(el.getAttribute("data-matrix-pick"));
      render();
    });
  });

  document.querySelectorAll("[data-vs-pick]").forEach((b) => {
    b.addEventListener("click", () => {
      const picked = Number(b.getAttribute("data-vs-pick"));
      APP.vsA = picked;
      APP.vsB = picked === 0 ? 12 : 0;
      APP.powerTab = "vs";
      render();
    });
  });

  document.querySelectorAll("[data-vs-preset]").forEach((b) => {
    b.addEventListener("click", () => {
      const [ia, ib] = b.getAttribute("data-vs-preset").split(",").map(Number);
      APP.vsA = ia;
      APP.vsB = ib;
      render();
    });
  });

  document.querySelectorAll("[data-vs-select]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const side = sel.getAttribute("data-vs-select");
      const val = Number(sel.value);
      if (side === "a") APP.vsA = val;
      else APP.vsB = val;
      render();
    });
  });

  document.querySelectorAll("[data-jump-team]").forEach((b) => {
    b.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-char]")) return;
      APP.view = "stage";
      APP.mode = "teams";
      APP.index = Number(b.getAttribute("data-jump-team"));
      render();
    });
  });

  document.querySelectorAll("input[type=checkbox][data-act-id]").forEach((cb) => {
    cb.addEventListener("change", () => {
      APP.done[cb.getAttribute("data-act-id")] = cb.checked;
      saveDone();
      render();
    });
  });

  document.querySelectorAll(".mode-tab").forEach((b) => {
    b.addEventListener("click", () => {
      APP.mode = b.getAttribute("data-mode");
      APP.index = 0;
      render();
    });
  });

  document.querySelectorAll("[data-theater-tier]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.theaterTier = b.getAttribute("data-theater-tier");
      APP.theaterActFilter = "all";
      APP.theaterNode = null;
      APP.index = 0;
      render();
    });
  });

  document.querySelectorAll("[data-th-tab]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.theaterTab = b.getAttribute("data-th-tab") || "flow";
      render();
    });
  });

  document.querySelectorAll("[data-th-node]").forEach((b) => {
    b.addEventListener("click", () => {
      const n = Number(b.getAttribute("data-th-node"));
      APP.theaterNode = Number.isFinite(n) ? n : 0;
      render();
    });
  });

  document.querySelectorAll("[data-th-act-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      APP.theaterActFilter = b.getAttribute("data-th-act-filter") || "all";
      render();
    });
  });

  document.querySelectorAll("[data-th-pick]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const key = cb.getAttribute("data-th-pick");
      if (!key) return;
      if (cb.checked) APP.theaterPicked[key] = true;
      else delete APP.theaterPicked[key];
      saveTheaterPicked();
      render();
    });
  });

  document.querySelectorAll("[data-th-pick-reset]").forEach((b) => {
    b.addEventListener("click", () => {
      const t = b.getAttribute("data-th-pick-reset");
      if (!t) return;
      Object.keys(APP.theaterPicked).forEach((k) => {
        if (k.startsWith(`${t}:`)) delete APP.theaterPicked[k];
      });
      saveTheaterPicked();
      render();
    });
  });

  document.querySelectorAll(".roster-row").forEach((b) => {
    b.addEventListener("click", () => {
      APP.index = Number(b.getAttribute("data-idx"));
      render();
    });
  });

  document.querySelectorAll("[data-open-char]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest('input[type="checkbox"]')) return;
      e.stopPropagation();
      openCharModal(el.getAttribute("data-open-char"));
    });
  });
}

function hydrateHeader() {
  const acc = APP.data?.account;
  if (!acc) return;
  const bg = document.getElementById("hero-bg");
  const logo = document.getElementById("hero-logo");
  const titleEl = document.getElementById("player-title");
  const eyeEl = document.getElementById("account-eyebrow");
  const abEl = document.getElementById("metric-abyss");
  const onEl = document.getElementById("metric-onslaught");
  const thEl = document.getElementById("metric-theater");

  if (acc.banner && bg) bg.style.backgroundImage = `url('${acc.banner}')`;
  if (acc.logo && logo) logo.src = acc.logo;
  if (titleEl) titleEl.textContent = acc.nickname;
  if (eyeEl) eyeEl.textContent = `ASIA · UID ${acc.uid} · AR ${acc.adventure_rank} · Crawl ${formatCrawlDate(true)}`;

  const ab = APP.data?.spiral_abyss?.[0];
  if (abEl && ab) abEl.textContent = `${ab.max_floor} · ${ab.total_star}★`;

  const st = APP.data?.stygian_onslaught;
  if (onEl && st) onEl.textContent = `${st.difficulty} · ${st.best_time_sec}s`;

  const th = APP.data?.imaginarium_theater;
  if (thEl) {
    const { elig } = evalTheaterStatus();
    const round = th?.max_round_id ?? 3;
    thEl.textContent = `Màn ${round} · ${elig.length}+3`;
  }
}

async function init() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && APP.modalChar) closeCharModal();
  });
  try {
    const res = await fetch(DATA_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    APP.data = await res.json();
    hydrateHeader();
    render();
  } catch (err) {
    document.getElementById("app-root").innerHTML = `<div class="loading">Không tải được dữ liệu: ${esc(err.message)}</div>`;
  }
}

init();
