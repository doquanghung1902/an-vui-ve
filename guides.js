// Dữ liệu mùa vụ Việt Nam, gợi ý Corticoid/Mỡ máu, nhóm chất nền tảng & thực đơn 7 ngày

window.SEASONS = {
  spring: {
    id: 'spring',
    name: 'Mùa Xuân',
    months: [2, 3, 4],
    monthLabel: 'Tháng 2 – 4',
    summary: 'Thời tiết mát ẩm (Bắc) hoặc nắng nhẹ đầu mùa khô (Nam). Lý tưởng cho rau xanh non, dâu tây Đà Lạt, cá hồi, cá thu và trà xanh xuân.',
    climateTip: 'Ưu tiên món hấp, canh thanh mát, trà xanh ấm không đường và tăng cường rau lá đậm để hỗ trợ miễn dịch.'
  },
  summer: {
    id: 'summer',
    name: 'Mùa Hè',
    months: [5, 6, 7],
    monthLabel: 'Tháng 5 – 7',
    summary: 'Nắng nóng cao điểm toàn quốc. Ưu tiên bơ Tây Nguyên, thanh long đỏ, ổi, đu đủ, cá béo nhẹ bụng và đồ uống không đường giàu chất chống oxy hóa.',
    climateTip: 'Tránh nước ngọt giải khát khi dùng corticoid; đổi sang trà xanh ướp lạnh không đường hoặc nước lọc lát gừng/chanh.'
  },
  autumn: {
    id: 'autumn',
    name: 'Mùa Thu',
    months: [8, 9, 10],
    monthLabel: 'Tháng 8 – 10',
    summary: 'Khí hậu dịu mát, mùa rộ của bưởi, ổi, táo, lê, cá thu béo ngậy và khoai lang. Thời điểm vàng bổ sung chất xơ hòa tan và omega-3.',
    climateTip: 'Kiểm tra tương tác thuốc nếu ăn bưởi khi đang dùng thuốc điều trị đặc hiệu; có thể thay bằng ổi, táo hoặc lê.'
  },
  winter: {
    id: 'winter',
    name: 'Mùa Đông',
    months: [11, 12, 1],
    monthLabel: 'Tháng 11 – 1',
    summary: 'Trời lạnh se (Bắc) và dịu mát (Nam). Mùa đỉnh cao của bông cải xanh, cải xoăn, dâu tây, táo, lê, cam, cá thu và các gia vị ấm như gừng, nghệ, tiêu đen.',
    climateTip: 'Tận dụng gia vị ấm tự nhiên (gừng, tỏi, nghệ, tiêu đen) giúp ngon miệng hơn mà không cần thêm nhiều muối hoặc nước chấm mặn.'
  }
};

window.CATEGORIES = [
  { id: 'all', label: 'Tất cả (15)' },
  { id: 'protein', label: 'Cá béo & Thịt nạc' },
  { id: 'greens', label: 'Rau xanh đậm' },
  { id: 'berries', label: 'Quả mọng & Trà xanh' },
  { id: 'daily-fruit', label: 'Trái cây hằng ngày & Theo mùa' },
  { id: 'fats-spices', label: 'Chất béo tốt & Gia vị' },
  { id: 'carbs', label: 'Tinh bột điều chỉnh' },
  { id: 'dairy', label: 'Sữa không đường (D & Canxi)' }
];

window.HEALTH_PILLARS = [
  {
    id: 'fats',
    badge: 'Chất béo tốt',
    title: 'Dầu ô liu, Cá béo & Quả bơ',
    accent: 'emerald',
    points: [
      'Dầu ô liu siêu nguyên chất (Extra Virgin): giàu polyphenol & axit oleic, ưu tiên rưới lên rau/cá sau khi nấu hoặc áp chảo lửa nhỏ.',
      'Cá béo (cá hồi, cá thu, cá nục, cá trích): nguồn EPA/DHA tự nhiên giúp hạ chỉ số viêm khớp và da.',
      'Quả bơ chín: giàu chất béo không bão hòa đơn, vitamin E & kali — nhớ giảm bớt tinh bột khi ăn kèm bơ.'
    ]
  },
  {
    id: 'spices',
    badge: 'Gia vị tự nhiên',
    title: 'Gừng, Tỏi, Tiêu đen, Nghệ & Thảo mộc',
    accent: 'amber',
    points: [
      'Gừng & nghệ tươi: hoạt chất gingerol và curcumin hỗ trợ giảm viêm tự nhiên, ấm bụng.',
      'Tiêu đen: chứa piperine giúp tăng hấp thu curcumin từ nghệ lên nhiều lần (dùng lượng vừa phải).',
      'Tỏi & thảo mộc (thì là, hương thảo, sả, húng quế): tăng hương thơm đậm đà để cắt giảm muối, nước mắm và hạt nêm.'
    ]
  },
  {
    id: 'carbs',
    badge: 'Điều chỉnh tinh bột',
    title: 'Tinh bột chậm, kiểm soát khẩu phần',
    accent: 'stone',
    points: [
      'Đổi dần cơm trắng/bánh mì trắng sang gạo lứt trộn gạo tẻ, khoai lang luộc hoặc yến mạch nguyên cán.',
      'Quy tắc đĩa ăn gọn: 1/2 rau xanh đậm & trái cây ít đường, 1/4 cá/đạm nạc, 1/4 tinh bột chậm.',
      'Đặc biệt quan trọng khi dùng corticoid để tránh tăng vọt đường huyết sau ăn và tích mỡ nội tạng.'
    ]
  }
];

window.WARNINGS_COMPARE = [
  {
    group: 'Đường & đồ ngọt (Lưu ý Corticoid)',
    avoid: 'Trà sữa, nước ngọt đóng chai, bánh kẹo, chè đặc, mật ong/đường tinh luyện liều cao, nước ép đóng hộp.',
    why: 'Corticoid vốn làm tăng đường huyết, tăng cảm giác thèm ăn và giữ nước. Nạp thêm đường nhanh dễ gây tiền tiểu đường, phù mặt và tăng viêm.',
    better: 'Trà xanh không đường, sữa không đường, ổi/táo/lê ăn nguyên miếng (chỉ 1–2 phần/ngày).'
  },
  {
    group: 'Chất béo xấu gây mỡ máu & hại nội tạng',
    avoid: 'Da động vật, mỡ heo/bò nhiều, nội tạng (gan, lòng, óc, tim), đồ chiên ngập dầu dùng đi dùng lại, kem béo thực vật.',
    why: 'Giàu chất béo bão hòa, trans fat và cholesterol xấu — làm tăng LDL-C, triglyceride, gan nhiễm mỡ và nguy cơ tim mạch.',
    better: 'Cá hồi, cá thu hấp/áp chảo nhẹ, ức gà bỏ da, dầu ô liu rưới nguội, quả bơ chín lượng vừa.'
  },
  {
    group: 'Thực phẩm siêu chế biến & nhiều muối',
    avoid: 'Xúc xích, thịt nguội, lạp xưởng, mì gói, đồ hộp nhiều muối, dưa cà muối mặn, nước chấm mặn.',
    why: 'Tăng giữ nước, phù nề, tăng huyết áp và tạo thêm gánh nặng cho sức khỏe thận.',
    better: 'Tự nấu nhạt tại nhà, nêm bằng gừng, tỏi, sả, chanh, thảo mộc và tiêu đen.'
  },
  {
    group: 'Rượu bia & chất kích thích',
    avoid: 'Rượu mạnh, bia, cocktail nhiều đường, cà phê sữa đặc/nhiều kem.',
    why: 'Gây hại gan, rối loạn mỡ máu, kích ứng dạ dày khi đang dùng corticoid/thuốc kháng viêm và làm rối loạn giấc ngủ.',
    better: 'Nước lọc ấm, trà xanh nhạt không đường (tránh uống sát giờ ngủ hoặc ngay lúc uống viên sắt).'
  }
];

window.DAIRY_CALCIUM_GUIDE = [
  {
    name: 'Sữa tươi không đường tăng cường Vitamin D & Canxi',
    amount: '180–220 ml/ngày (chọn loại ít béo nếu mỡ máu cao)',
    note: 'Hỗ trợ bảo vệ mật độ xương — đặc biệt thiết yếu khi dùng corticoid dài ngày. Đọc nhãn “Không đường” và “Bổ sung Vitamin D3 & Canxi”.'
  },
  {
    name: 'Sữa chua không đường / Sữa chua Hy Lạp ít béo',
    amount: '1 hũ (100g)/ngày',
    note: 'Cung cấp canxi dễ hấp thu cùng lợi khuẩn đường ruột (tốt cho trục ruột – miễn dịch). Ăn kèm vài lát táo, lê hoặc dâu tây.'
  },
  {
    name: 'Sữa hạt không đường có bổ sung Canxi & Vitamin D',
    amount: '1 ly (200 ml)/ngày (hạnh nhân, óc chó hoặc đậu nành không đường)',
    note: 'Lựa chọn tuyệt vời nếu không dung nạp lactose hoặc cần hạ mỡ máu. Luôn chọn loại có nhãn “Fortified with Calcium & Vitamin D”.'
  }
];

window.MEAL_PLAN = [
  {
    day: 'Thứ 2',
    breakfast: 'Yến mạch nấu với sữa tươi không đường (bổ sung Vitamin D & Canxi) + 1/2 quả táo cắt hạt lựu + ít bột quế',
    lunch: '1/2 chén cơm gạo lứt trộn + cá thu hấp gừng sả + bông cải xanh luộc rưới dầu ô liu',
    dinner: 'Salad rau xanh đậm với ức gà áp chảo tỏi tiêu đen + 1/4 quả bơ chín + 1 củ khoai lang nhỏ'
  },
  {
    day: 'Thứ 3',
    breakfast: 'Khoai lang luộc + 1 quả trứng luộc + 1 ly trà xanh ấm không đường (uống sau ăn 30 phút)',
    lunch: 'Cơm gạo lứt trộn + cá hồi áp chảo chanh thì là + cải xanh luộc',
    dinner: 'Canh rau ngót nấu thịt gà băm nhạt + đậu phụ trắng hấp hành gừng + 1/2 quả ổi sau bữa'
  },
  {
    day: 'Thứ 4',
    breakfast: 'Sữa chua không đường + dâu tây Đà Lạt & việt quất + 1 thìa yến mạch rang',
    lunch: 'Cơm gạo lứt trộn + ức gà cuộn nấm nướng thảo mộc + cải bó xôi xào tỏi ít dầu ô liu',
    dinner: 'Cá thu kho nghệ gừng nhạt (ít muối) + rau luộc thập cẩm + 1/2 quả lê'
  },
  {
    day: 'Thứ 5',
    breakfast: '1 lát bánh mì nguyên cám + 1/4 quả bơ nghiền tiêu đen + 1 ly sữa hạt không đường bổ sung canxi',
    lunch: 'Cơm gạo lứt trộn + cá nục/cá trích hấp tiêu xanh + canh mồng tơi loãng',
    dinner: 'Súp bông cải xanh nấu ức gà xay + dầu ô liu rưới nguội'
  },
  {
    day: 'Thứ 6',
    breakfast: 'Cháo yến mạch mặn với ức gà xé, gừng sợi và hành lá',
    lunch: 'Cơm gạo lứt trộn + cá hồi nướng giấy bạc nghệ tỏi + salad cải xoăn dầu ô liu',
    dinner: 'Đậu hũ sốt cà chua tươi không đường + rau dền luộc + vài miếng thanh long đỏ'
  },
  {
    day: 'Thứ 7',
    breakfast: 'Sữa tươi không đường (Vitamin D & Canxi) + 1/2 củ khoai lang + 1 quả ổi nhỏ',
    lunch: 'Ức gà áp chảo hương thảo + bông cải xanh hấp + 1/2 chén cơm gạo lứt',
    dinner: 'Canh chua cá thu nấu nhạt (dùng cà chua & thơm ít ngọt) + rau thơm'
  },
  {
    day: 'Chủ nhật',
    breakfast: 'Phở/bún gạo lứt ít sợi nước trong với ức gà, nhiều hành gừng (hạn chế nước béo)',
    lunch: 'Cơm gạo lứt trộn + cá hồi hấp kiểu Việt (gừng, thì là) + cải xanh luộc chấm nước tương giảm muối',
    dinner: 'Sữa chua Hy Lạp không đường + vài lát táo lê + trà xanh nhạt chiều'
  }
];
