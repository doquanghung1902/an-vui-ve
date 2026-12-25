// Nhóm 2: Rau xanh đậm, Quả mọng & Trái cây hằng ngày (6 thực phẩm × 10 công thức = 60 công thức)

window.FOODS_PRODUCE = [
  {
    id: 'bong-cai-xanh',
    name: 'Bông cải xanh (Súp lơ xanh)',
    subtitle: 'Giàu sulforaphane & chất xơ chống viêm hàng đầu',
    category: 'greens',
    dailyGroup: 'greens',
    image: 'images/bong-cai-xanh.jpg',
    seasons: ['winter', 'spring', 'autumn', 'summer'],
    peakSeasons: ['winter', 'spring'],
    seasonLabel: 'Rộ nhất Đông – Xuân (có quanh năm từ Đà Lạt)',
    tags: ['Rau xanh đậm', 'Sulforaphane', 'Ít đường'],
    corticoidSafe: 'Gần như không đường, giàu vitamin C và K tự nhiên, cực ít calo.',
    lipidNote: 'Chất xơ hòa tan giúp hỗ trợ đào thải cholesterol thừa qua đường ruột.',
    pairing: 'Dầu ô liu, tỏi, tiêu đen, chanh, cá hồi, ức gà.',
    summary: 'Bông cải xanh thuộc họ cải chứa sulforaphane — hợp chất hỗ trợ giảm stress oxy hóa nổi tiếng. Nên hấp nhanh 3–5 phút thay vì luộc kỹ quá nhừ để giữ trọn hoạt chất.',
    shoppingTip: 'Chọn bông xanh đậm, khít chắc, không ngả vàng. Rửa dưới vòi nước sạch trước khi hấp nhẹ.',
    recipes: [
      {
        title: 'Bông cải xanh hấp dầu ô liu tỏi chanh',
        time: '10 phút',
        type: 'Món chính',
        ingredients: ['200g bông cải xanh', '1 thìa cà phê dầu ô liu', '1 tép tỏi băm', 'Vài giọt nước cốt chanh, tiêu đen'],
        steps: 'Tách bông cải miếng vừa ăn, hấp 4 phút cho chín xanh giòn. Bày ra đĩa, rưới dầu ô liu, tỏi băm nhẹ, nước cốt chanh và tiêu đen.',
        benefit: 'Cách giữ tối đa sulforaphane và vitamin C trong bông cải.'
      },
      {
        title: 'Súp kem bông cải xanh không kem béo',
        time: '20 phút',
        type: 'Canh / Súp',
        ingredients: ['250g bông cải xanh', '1/2 củ hành tây', '100ml sữa tươi không đường (D & Canxi)', '1 tép tỏi, 1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Xào thơm hành tỏi với dầu ô liu lửa nhỏ, cho bông cải và nước lọc nấu mềm 8 phút. Xay mịn rồi hòa sữa không đường đun ấm nhẹ, rắc tiêu đen.',
        benefit: 'Tạo độ sánh béo tự nhiên bằng sữa không đường thay kem tươi heavy cream.'
      },
      {
        title: 'Bông cải xanh xào ức gà tỏi gừng',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['150g bông cải xanh', '120g ức gà thái lát', 'Gừng, tỏi băm', '1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Trụng sơ bông cải 2 phút. Xào nhanh ức gà với gừng tỏi và dầu ô liu, thêm bông cải vào đảo 1 phút, rắc tiêu đen.',
        benefit: 'Bữa trưa cân bằng đạm nạc và rau xanh đậm, hỗ trợ no lâu.'
      },
      {
        title: 'Bông cải xanh áp chảo thảo mộc & hạt vừng',
        time: '12 phút',
        type: 'Món chính',
        ingredients: ['200g bông cải xanh cắt dẹt', '1 thìa cà phê dầu ô liu', '1/2 thìa vừng rang', 'Lá hương thảo/tiêu đen'],
        steps: 'Áp chảo bông cải với dầu ô liu trên chảo nóng vừa 3 phút mỗi mặt cho thơm nhẹ. Tắt bếp rắc vừng rang và tiêu đen.',
        benefit: 'Vừng rang bổ sung thêm canxi thực vật và hương bùi tự nhiên.'
      },
      {
        title: 'Salad bông cải xanh trứng luộc & bơ',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['150g bông cải xanh hấp để nguội', '1 quả trứng luộc', '1/4 quả bơ chín', 'Dầu ô liu, chanh, tiêu đen'],
        steps: 'Cắt miếng vừa ăn bông cải, trứng và bơ. Trộn nhẹ với sốt dầu ô liu + chanh + tiêu đen.',
        benefit: 'Đủ đạm, chất béo tốt và chất xơ cho bữa tối không cơm.'
      },
      {
        title: 'Trứng hấp/chưng bông cải xanh nấm tươi',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['2 quả trứng', '100g bông cải xanh băm nhỏ', '50g nấm rơm thái lát', 'Hành lá, tiêu đen'],
        steps: 'Đánh tan trứng với chút nước lọc và hành lá, trộn bông cải xanh và nấm rồi hấp cách thủy 10–12 phút.',
        benefit: 'Không cần dầu chiên như trứng rán thông thường.'
      },
      {
        title: 'Bông cải xanh nướng nồi chiên tỏi nghệ',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['200g bông cải xanh', '1 thìa cà phê dầu ô liu', '1/3 thìa bột nghệ', '1/2 thìa bột tỏi, tiêu đen'],
        steps: 'Xóc đều bông cải với dầu ô liu, nghệ, bột tỏi và tiêu đen. Nướng nồi chiên không dầu 175°C khoảng 8–10 phút.',
        benefit: 'Món ăn vặt mặn lành mạnh thay khoai tây chiên.'
      },
      {
        title: 'Cơm gạo lứt trộn bông cải xanh băm & cá hồi',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['1/2 chén cơm gạo lứt', '120g bông cải xanh hấp băm nhỏ', '100g cá hồi chín xé', 'Dầu ô liu, thì là, tiêu đen'],
        steps: 'Trộn bông cải băm vào cơm gạo lứt nóng để giảm tỷ lệ tinh bột. Bày cá hồi xé lên trên, rưới dầu ô liu và thì là.',
        benefit: 'Mẹo tuyệt vời giúp giảm 1/2 lượng cơm mà vẫn đầy tô no bụng.'
      },
      {
        title: 'Canh bông cải xanh nấu tôm tươi gừng sợi',
        time: '15 phút',
        type: 'Canh / Súp',
        ingredients: ['150g bông cải xanh', '100g tôm tươi bóc vỏ', 'Vài sợi gừng', 'Hành lá, tiêu đen'],
        steps: 'Đun sôi nước với gừng, cho tôm vào nấu ngọt rồi thả bông cải xanh nấu thêm 3 phút. Nêm rất nhạt, rắc tiêu đen.',
        benefit: 'Canh ngọt thanh tự nhiên, không cần hạt nêm đậm muối.'
      },
      {
        title: 'Súp bông cải xanh đậu hũ non thanh đạm',
        time: '15 phút',
        type: 'Canh / Súp',
        ingredients: ['150g bông cải xanh', '100g đậu hũ non', 'Gừng, hành lá, tiêu đen', '1/2 thìa cà phê dầu ô liu'],
        steps: 'Hầm nhanh bông cải xanh cho mềm vừa, cho đậu hũ non cắt khối vào đun sôi nhẹ 2 phút. Rưới chút dầu ô liu và tiêu đen.',
        benefit: 'Dễ tiêu hóa, giàu đạm thực vật và cực kỳ nhẹ bụng.'
      }
    ]
  },
  {
    id: 'rau-xanh-dam',
    name: 'Rau xanh đậm',
    subtitle: 'Cải xoăn, cải bó xôi, cải xanh & rau ngót giàu chất chống oxy hóa',
    category: 'greens',
    dailyGroup: 'greens',
    image: 'images/rau-xanh-dam.jpg',
    seasons: ['winter', 'spring', 'summer', 'autumn'],
    peakSeasons: ['winter', 'spring'],
    seasonLabel: 'Quanh năm (cải xoăn, bó xôi rộ Đông – Xuân)',
    tags: ['Rau xanh đậm', 'Chất xơ', 'Polyphenol'],
    corticoidSafe: 'Giàu vitamin, khoáng chất, hầu như không đường giúp cân bằng khẩu phần.',
    lipidNote: 'Hỗ trợ ổn định đường huyết và hạ hấp thu chất béo xấu sau bữa ăn.',
    pairing: 'Dầu ô liu, tỏi, gừng, tiêu đen, cá thu, ức gà, đậu phụ.',
    summary: 'Luân phiên đa dạng các loại rau lá đậm màu ở chợ Việt (rau ngót, mồng tơi, cải xanh, rau dền) và rau lá giàu polyphenol (cải xoăn kale, cải bó xôi) giúp nuôi hệ vi sinh đường ruột.',
    shoppingTip: 'Rửa kỹ dưới vòi nước sạch, luân phiên đa dạng các loại rau theo mùa để cân bằng vi chất.',
    recipes: [
      {
        title: 'Cải xanh luộc gừng nóng rưới dầu ô liu',
        time: '8 phút',
        type: 'Món chính',
        ingredients: ['250g cải xanh', '3 lát gừng đập dập', '1 thìa cà phê dầu ô liu', 'Tiêu đen'],
        steps: 'Đun sôi nước với gừng, luộc cải xanh 2–3 phút giữ màu xanh mướt. Vớt ra rưới dầu ô liu và tiêu đen thay vì chấm nước mắm mặn.',
        benefit: 'Giảm lượng muối nạp vào mà vẫn thơm ấm vị gừng.'
      },
      {
        title: 'Cải bó xôi xào tỏi lửa nhỏ dầu ô liu',
        time: '8 phút',
        type: 'Món chính',
        ingredients: ['200g cải bó xôi', '2 tép tỏi băm', '1 thìa cà phê dầu ô liu', 'Tiêu đen'],
        steps: 'Đảo thơm tỏi trong dầu ô liu lửa nhỏ rồi cho cải bó xôi vào đảo nhanh 1–2 phút đến khi vừa xẹp, rắc tiêu đen.',
        benefit: 'Kết hợp sắt thực vật với chất béo tốt giúp tiêu hóa êm ái.'
      },
      {
        title: 'Canh rau ngót nấu đậu hũ trắng nhạt',
        time: '15 phút',
        type: 'Canh / Súp',
        ingredients: ['1 bó rau ngót', '100g đậu hũ trắng', '1 củ hành tím', 'Gừng, tiêu đen'],
        steps: 'Tuốt sạch và vò nhẹ rau ngót. Nấu nước sôi với hành tím, thả rau ngót nấu 4 phút rồi cho đậu hũ cắt miếng vào đun thêm 2 phút.',
        benefit: 'Món canh dân dã chợ Việt giàu đạm thực vật và canxi tự nhiên.'
      },
      {
        title: 'Salad cải xoăn (kale) massage dầu ô liu táo xanh',
        time: '10 phút',
        type: 'Salad',
        ingredients: ['100g cải xoăn bỏ cọng cứng', '1/2 quả táo xanh thái lát', '1 thìa canh dầu ô liu', 'Nước cốt chanh, tiêu đen'],
        steps: 'Trộn cải xoăn với dầu ô liu và chanh rồi bóp nhẹ tay 1 phút cho lá mềm mướt. Thêm táo xanh cắt lát và tiêu đen.',
        benefit: 'Kỹ thuật massage giúp cải xoăn mềm dễ ăn mà không cần sốt ngọt.'
      },
      {
        title: 'Canh mồng tơi rau dền thanh nhiệt (không dầu mỡ)',
        time: '12 phút',
        type: 'Canh / Súp',
        ingredients: ['150g rau dền', '100g mồng tơi', '1/2 củ hành tím', 'Vài con tôm khô nhạt hoặc tôm tươi'],
        steps: 'Nấu nước dùng từ tôm tươi băm nhạt, cho rau dền và mồng tơi vào đun sôi 3 phút rồi tắt bếp.',
        benefit: 'Giàu chất nhầy tự nhiên tốt cho niêm mạc dạ dày khi uống corticoid.'
      },
      {
        title: 'Rau cải xoăn nướng giòn (Kale Chips) tiêu đen',
        time: '15 phút',
        type: 'Bữa phụ',
        ingredients: ['100g lá cải xoăn khô ráo', '1 thìa cà phê dầu ô liu', '1/2 thìa cà phê bột tỏi, tiêu đen'],
        steps: 'Thoa đều dầu ô liu và gia vị lên lá cải xoăn. Nướng 150°C trong 10–12 phút cho giòn rụm (tránh cháy).',
        benefit: 'Thay thế snack khoai tây chiên nhiều muối và dầu xấu.'
      },
      {
        title: 'Sinh tố xanh cải bó xôi – ổi – chanh (không đường)',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1 nắm cải bó xôi non', '1/2 quả ổi bỏ hạt', '1/4 quả dưa leo', '200ml nước lọc, vài giọt chanh'],
        steps: 'Xay nhuyễn tất cả cùng nước mát và chanh, uống ngay sau khi xay (không lọc bỏ hết chất xơ).',
        benefit: 'Thức uống giàu vitamin C & chất chống oxy hóa cực ít đường.'
      },
      {
        title: 'Trứng cuộn cải bó xôi & thảo mộc',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['2 quả trứng', '60g cải bó xôi thái nhỏ', '1 thìa cà phê dầu ô liu', 'Tiêu đen, hành lá'],
        steps: 'Trộn trứng với cải bó xôi, hành lá và tiêu. Đổ vào chảo chống dính có chút dầu ô liu, cuộn gọn lửa nhỏ đến khi chín.',
        benefit: 'Bữa sáng nhanh gọn giàu đạm và vitamin mà không cần tinh bột tinh chế.'
      },
      {
        title: 'Canh cải xanh nấu cá thu/gà xé gừng ấm',
        time: '15 phút',
        type: 'Canh / Súp',
        ingredients: ['150g cải xanh', '100g cá thu hấp hoặc ức gà xé', '1 nhánh gừng sợi', 'Tiêu đen'],
        steps: 'Nấu sôi nước với gừng, cho cá thu/gà xé và cải xanh thái khúc vào nấu 3 phút. Rắc tiêu đen, dùng nóng.',
        benefit: 'Món canh lý tưởng cho ngày trời trở lạnh.'
      },
      {
        title: 'Cải thìa hấp tỏi gừng & dầu ô liu',
        time: '10 phút',
        type: 'Món chính',
        ingredients: ['250g cải thìa tách bẹ', '2 tép tỏi băm', 'Gừng sợi', '1 thìa cà phê dầu ô liu, chút nước tương giảm muối'],
        steps: 'Hấp cải thìa 4 phút cho chín mềm giòn. Rưới tỏi gừng phi nhẹ trong dầu ô liu và vài giọt nước tương giảm muối.',
        benefit: 'Giữ nguyên màu xanh và hạn chế tối đa natri.'
      }
    ]
  },
  {
    id: 'dau-tay-viet-quat',
    name: 'Quả mọng (Dâu tây & Việt quất)',
    subtitle: 'Giàu anthocyanin chống oxy hóa mạnh & ít đường',
    category: 'berries',
    dailyGroup: 'fruit',
    image: 'images/dau-tay-viet-quat.jpg',
    seasons: ['winter', 'spring', 'summer', 'autumn'],
    peakSeasons: ['winter', 'spring'],
    seasonLabel: 'Dâu tây Đà Lạt rộ nhất Đông – Xuân',
    tags: ['Quả mọng', 'Anthocyanin', 'Ít đường'],
    corticoidSafe: 'Chỉ số đường huyết (GI) thấp, phù hợp thay thế bánh kẹo ngọt.',
    lipidNote: 'Anthocyanin hỗ trợ bảo vệ thành mạch và giảm oxy hóa cholesterol LDL.',
    pairing: 'Sữa chua không đường, yến mạch, hạt hạnh nhân, trà xanh.',
    summary: 'Các loại quả mọng (dâu tây, việt quất, dâu tằm mùa hè) đứng đầu về chất chống oxy hóa polyphenol/anthocyanin, vừa đẹp mắt vừa hỗ trợ giảm viêm nền.',
    shoppingTip: 'Ở Việt Nam ưu tiên dâu tây Đà Lạt tươi đúng mùa (tháng 11 – 4) hoặc việt quất đông lạnh không thêm đường (kiểm tra bảng thành phần 0g đường bổ sung).',
    recipes: [
      {
        title: 'Sữa chua không đường mix dâu tây & việt quất',
        time: '3 phút',
        type: 'Bữa phụ',
        ingredients: ['1 hũ sữa chua không đường', '4–5 quả dâu tây cắt lát', '1 nắm nhỏ việt quất', '1 thìa hạt chia hoặc hạnh nhân lát'],
        steps: 'Múc sữa chua ra bát, xếp dâu tây và việt quất lên trên rồi rắc hạt. Dùng ngay, không thêm đường.',
        benefit: 'Bổ sung lợi khuẩn, canxi và anthocyanin trong một bát nhỏ.'
      },
      {
        title: 'Yến mạch ngâm qua đêm với việt quất & sữa không đường',
        time: '5 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch cán dẹt', '120ml sữa tươi không đường (bổ sung D & Canxi)', '1 nắm việt quất', '1 nhúm bột quế'],
        steps: 'Trộn yến mạch với sữa và bột quế trong hũ thủy tinh, cho việt quất lên trên, đậy kín để tủ lạnh qua đêm.',
        benefit: 'Chất xơ beta-glucan từ yến mạch giúp kiểm soát đường huyết & mỡ máu.'
      },
      {
        title: 'Salad cải xoăn, dâu tây & quả bơ dầu ô liu',
        time: '10 phút',
        type: 'Salad',
        ingredients: ['80g cải xoăn hoặc xà lách', '4 quả dâu tây cắt lát', '1/4 quả bơ chín', '1 thìa cà phê dầu ô liu, chanh, tiêu đen'],
        steps: 'Trộn rau xanh với dầu ô liu và chanh, xếp dâu tây và bơ lên trên rồi rắc chút tiêu đen.',
        benefit: 'Vị chua dịu của dâu tây cân bằng hoàn hảo với độ béo của bơ.'
      },
      {
        title: 'Trà xanh ướp lạnh dâu tây & bạc hà (không đường)',
        time: '10 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh pha nhạt để nguội', '3 quả dâu tây nghiền nhẹ', 'Vài lá bạc hà tươi', 'Đá viên'],
        steps: 'Thả dâu tây nghiền nhẹ và lá bạc hà vào ly trà xanh nguội, thêm đá và thưởng thức.',
        benefit: 'Kết hợp EGCG từ trà xanh và anthocyanin từ dâu tây, thay nước ngọt mùa hè.'
      },
      {
        title: 'Cháo yến mạch ấm dâu tây & hạt óc chó',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch', '150ml nước/sữa không đường', '4 quả dâu tây cắt hạt lựu', '2 nhân óc chó băm'],
        steps: 'Nấu chín yến mạch 6 phút, tắt bếp mới thêm dâu tây và óc chó để giữ trọn vitamin C.',
        benefit: 'Hạt óc chó bổ sung thêm Omega-3 thực vật (ALA).'
      },
      {
        title: 'Sinh tố quả mọng & sữa hạt không đường',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1 nắm việt quất', '4 quả dâu tây', '180ml sữa hạnh nhân không đường (có bổ sung Canxi & D)', 'Đá viên'],
        steps: 'Xay mịn tất cả nguyên liệu. Không thêm đường hay siro.',
        benefit: 'Thức uống buổi chiều giải tỏa cơn thèm ngọt khi uống corticoid.'
      },
      {
        title: 'Nước sốt dâu tây chanh không đường rưới ức gà',
        time: '8 phút',
        type: 'Sốt / Ướp',
        ingredients: ['5 quả dâu tây chín', '1 thìa cà phê dầu ô liu', 'Vài giọt chanh tươi', 'Tiêu đen, lá húng tây'],
        steps: 'Dằm nhuyễn dâu tây, đun nhỏ lửa 3 phút với dầu ô liu và chanh rồi tắt bếp rắc tiêu đen. Rưới nhẹ lên ức gà áp chảo.',
        benefit: 'Tạo vị chua ngọt tự nhiên đầy sáng tạo cho món đạm nạc.'
      },
      {
        title: 'Pudding hạt chia sữa không đường & việt quất',
        time: '5 phút',
        type: 'Bữa phụ',
        ingredients: ['2 thìa canh hạt chia', '150ml sữa tươi không đường (D & Canxi)', '1 nắm việt quất tươi/đông lạnh'],
        steps: 'Khuấy đều hạt chia với sữa, chờ 10 phút khuấy lại để không vón rồi để mát 2 giờ. Phủ việt quất lên trên khi ăn.',
        benefit: 'Giàu Omega-3 thực vật, canxi và chất xơ tạo gel ổn định đường huyết.'
      },
      {
        title: 'Kem sữa chua quả mọng tự nhiên không đường',
        time: '5 phút',
        type: 'Bữa phụ',
        ingredients: ['1 hũ sữa chua Hy Lạp không đường', '1 nắm dâu tây + việt quất cấp đông', 'Vài lá bạc hà'],
        steps: 'Xay nhanh quả mọng đông lạnh cùng sữa chua đặc là có ngay ly kem mát lạnh dẻo mịn không đường.',
        benefit: 'Thay thế kem công nghiệp chứa đầy đường và chất béo bão hòa.'
      },
      {
        title: 'Nước lọc ngâm (detox nhẹ) dâu tây & gừng lát',
        time: '10 phút',
        type: 'Đồ uống',
        ingredients: ['3 quả dâu tây thái lát', '2 lát gừng mỏng', '500ml nước lọc mát'],
        steps: 'Ngâm dâu tây và gừng trong nước lọc khoảng 30 phút ở ngăn mát để uống rải rác trong ngày.',
        benefit: 'Khuyến khích uống đủ nước mà không nạp calo rỗng.'
      }
    ]
  },
  {
    id: 'oi',
    name: 'Ổi (Trái cây hằng ngày)',
    subtitle: 'Ít đường, giàu Vitamin C & chất xơ chuẩn Việt',
    category: 'daily-fruit',
    dailyGroup: 'fruit',
    image: 'images/oi.jpg',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakSeasons: ['autumn', 'winter', 'summer'],
    seasonLabel: 'Quanh năm (giòn ngọt nhất Thu – Đông)',
    tags: ['Trái cây hằng ngày', 'Vitamin C cực cao', 'Ít đường'],
    corticoidSafe: 'Chỉ số GI rất thấp, là trái cây ăn hằng ngày hàng đầu cho người dùng corticoid.',
    lipidNote: 'Chất xơ pectin dồi dào hỗ trợ kiểm soát cholesterol máu.',
    pairing: 'Ăn nguyên miếng (bỏ hạt cứng nếu bụng nhạy cảm), sữa chua không đường, táo.',
    summary: 'Ổi có hàm lượng Vitamin C gấp nhiều lần cam nhưng lượng đường lại rất thấp. Nên ăn nguyên miếng (có thể gọt bớt vỏ nếu sợ cứng) thay vì ép lấy nước hoặc chấm muối ớt mặn ngọt!',
    shoppingTip: 'Chọn ổi vừa chín tới, giòn thơm tự nhiên (ổi lê, ổi nữ hoàng, ổi ruột hồng). Không chấm muối tôm/muối ớt đường.',
    recipes: [
      {
        title: 'Ổi tươi cắt miếng ăn trực tiếp (không chấm muối đường)',
        time: '2 phút',
        type: 'Bữa phụ',
        ingredients: ['1 quả ổi nhỏ (120g)', 'Vài hạt tiêu đen rang nhẹ (tùy thích nếu muốn thơm)'],
        steps: 'Rửa sạch, bỏ lõi hạt cứng, cắt miếng vừa ăn. Thưởng thức vị giòn ngọt tự nhiên sau bữa ăn chính 30–60 phút.',
        benefit: 'Tối ưu chất xơ và tránh tăng muối từ muối chấm đóng gói.'
      },
      {
        title: 'Salad ổi giòn, dưa leo & rau thơm chanh tươi',
        time: '7 phút',
        type: 'Salad',
        ingredients: ['1 quả ổi bỏ hạt thái lát', '1/2 quả dưa leo', 'Rau mùi/húng lủi', 'Nước cốt chanh, vài giọt dầu ô liu, tiêu đen'],
        steps: 'Trộn đều ổi, dưa leo, rau thơm với nước cốt chanh, dầu ô liu và chút tiêu đen.',
        benefit: 'Món gỏi giải ngấy hoàn toàn không chứa đường hay nước mắm mặn.'
      },
      {
        title: 'Sữa chua không đường topping ổi hạt lựu & táo',
        time: '4 phút',
        type: 'Bữa phụ',
        ingredients: ['1 hũ sữa chua không đường', '1/2 quả ổi bỏ hạt cắt hạt lựu', '1/4 quả táo cắt nhỏ', 'Ít bột quế'],
        steps: 'Trộn ổi và táo vào bát sữa chua không đường, rắc nhẹ bột quế tạo hương thơm tự nhiên.',
        benefit: 'Canxi + lợi khuẩn + Vitamin C tăng sức đề kháng da và khớp.'
      },
      {
        title: 'Ổi trộn ức gà xé cần tây kiểu gỏi nhạt',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['1 quả ổi bỏ hạt cắt sợi', '100g ức gà luộc xé', '1 nhánh cần tây', 'Húng lủi, chanh, tiêu đen'],
        steps: 'Trộn nhẹ tất cả nguyên liệu với nước cốt chanh và tiêu đen. Ăn như bữa trưa/tối nhẹ.',
        benefit: 'Giàu đạm sạch và chất xơ giúp no lâu mà cực ít tinh bột.'
      },
      {
        title: 'Sinh tố ổi ruột hồng sữa chua không đường',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1/2 quả ổi ruột hồng bỏ hạt', '1/2 hũ sữa chua không đường', '120ml nước lọc lạnh', 'Vài lá bạc hà'],
        steps: 'Xay mịn ổi đã bỏ hạt cùng sữa chua và nước mát, uống nguyên chất không lọc bã, không đường.',
        benefit: 'Ổi ruột hồng bổ sung thêm lycopene chống oxy hóa.'
      },
      {
        title: 'Gỏi ổi cá thu nướng xé phay thanh nhẹ',
        time: '15 phút',
        type: 'Salad',
        ingredients: ['1 quả ổi giòn cắt lát mỏng', '100g cá thu nướng/hấp xé nhỏ', 'Rau thì là/rau thơm', 'Chanh, gừng băm nhẹ, dầu ô liu'],
        steps: 'Pha chanh, gừng băm và 1 thìa cà phê dầu ô liu làm sốt. Trộn đều ổi, cá thu và rau thơm.',
        benefit: 'Kết hợp Vitamin C giúp cơ thể chuyển hóa dưỡng chất tối ưu.'
      },
      {
        title: 'Ổi nướng ấm rắc bột quế & gừng (mùa lạnh)',
        time: '12 phút',
        type: 'Bữa phụ',
        ingredients: ['1 quả ổi vừa chín cắt miếng', '1 nhúm bột quế', '1 nhúm rất nhỏ bột gừng'],
        steps: 'Rắc nhẹ bột quế và gừng lên mặt miếng ổi, áp chảo khô hoặc nướng nồi chiên 160°C trong 6–8 phút.',
        benefit: 'Cách ăn ổi ấm bụng rất dễ chịu trong mùa đông miền Bắc.'
      },
      {
        title: 'Nước trà xanh ổi tươi hãm lạnh không đường',
        time: '10 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh nhạt nguội', '4 lát ổi ruột hồng mỏng', '2 lá bạc hà'],
        steps: 'Ngâm ổi trong trà xanh mát 15 phút để tạo hương thơm trái cây thoang thoảng không calo.',
        benefit: 'Giúp giảm thèm trà sữa/nước trái cây đóng hộp.'
      },
      {
        title: 'Salad ổi – bơ – rau xanh đậm dầu ô liu',
        time: '8 phút',
        type: 'Salad',
        ingredients: ['1/2 quả ổi bỏ hạt cắt lát', '1/4 quả bơ chín', '1 bát rau xà lách & cải bó xôi', 'Dầu ô liu, chanh, tiêu đen'],
        steps: 'Bày rau, bơ và ổi lên đĩa rồi rưới sốt dầu ô liu chanh tiêu đen.',
        benefit: 'Sự hòa quyện giữa vị giòn thanh, béo lành mạnh và xanh mát.'
      },
      {
        title: 'Cháo yến mạch sữa không đường & ổi tươi cắt nhỏ',
        time: '5 phút',
        type: 'Bữa sáng',
        ingredients: ['35g yến mạch nấu chín với sữa không đường', '1/2 quả ổi cắt hạt lựu nhỏ', '5 hạt hạnh nhân đập dập'],
        steps: 'Cho ổi cắt nhỏ và hạnh nhân lên mặt bát yến mạch ấm vừa nấu xong (không thêm đường).',
        benefit: 'Bữa sáng cân bằng chất xơ hòa tan và không hòa tan.'
      }
    ]
  },
  {
    id: 'tao',
    name: 'Táo (Trái cây hằng ngày)',
    subtitle: 'Giàu pectin & quercetin hỗ trợ kháng viêm, hạ mỡ máu',
    category: 'daily-fruit',
    dailyGroup: 'fruit',
    image: 'https://images.unsplash.com/photo-1552255349-450c59a5ec8e?auto=format&fit=crop&w=900&q=80',
    seasons: ['autumn', 'winter', 'spring', 'summer'],
    peakSeasons: ['autumn', 'winter'],
    seasonLabel: 'Quanh năm (giòn ngọt nhất Thu – Đông)',
    tags: ['Trái cây hằng ngày', 'Quercetin', 'Hạ mỡ máu'],
    corticoidSafe: 'Lượng đường tự nhiên vừa phải, giàu chất xơ giúp đường huyết tăng chậm.',
    lipidNote: 'Pectin trong vỏ táo hỗ trợ giảm LDL-C và cải thiện sức khỏe tim mạch.',
    pairing: 'Bột quế, sữa chua không đường, yến mạch, dầu ô liu, ức gà, cải xoăn.',
    summary: 'Táo là một trong những trái cây dễ ăn hằng ngày nhất. Vỏ táo chứa nhiều quercetin (chất chống oxy hóa giảm viêm) và chất xơ hòa tan pectin. Nên rửa kỹ, ăn cả vỏ (1/2–1 quả/ngày) thay vì uống nước ép.',
    shoppingTip: 'Chọn táo tươi chắc tay, không dập. Nếu có bệnh nền đường huyết cao, ưu tiên táo xanh hoặc táo ít ngọt và ăn kèm sữa chua không đường/hạt.',
    recipes: [
      {
        title: 'Táo cắt lát ăn kèm bột quế & hạnh nhân',
        time: '3 phút',
        type: 'Bữa phụ',
        ingredients: ['1/2–1 quả táo rửa sạch để vỏ', '1 nhúm bột quế', '5–6 hạt hạnh nhân rang không muối'],
        steps: 'Cắt múi cau táo, rắc nhẹ bột quế và ăn xen kẽ hạt hạnh nhân.',
        benefit: 'Bột quế và chất béo từ hạt giúp làm phẳng đường cong đường huyết sau ăn.'
      },
      {
        title: 'Yến mạch nấu táo quế sữa không đường',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch cán dẹt', '150ml sữa tươi không đường (bổ sung D & Canxi)', '1/2 quả táo cắt hạt lựu', '1 nhúm bột quế'],
        steps: 'Nấu yến mạch với sữa và táo trong 6–7 phút đến khi táo mềm tiết ngọt tự nhiên, rắc quế khi tắt bếp.',
        benefit: 'Ngọt thơm tự nhiên từ táo chín mà hoàn toàn không cần đường.'
      },
      {
        title: 'Salad táo xanh, cải xoăn & cá thu áp chảo',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['1/2 quả táo cắt sợi', '1 nắm cải xoăn/xà lách', '100g cá thu chín xé', 'Dầu ô liu, chanh, tiêu đen'],
        steps: 'Trộn rau xanh với dầu ô liu và chanh, xếp táo và cá thu lên trên, rắc tiêu đen.',
        benefit: 'Bổ sung quercetin, chất xơ và Omega-3 cùng lúc.'
      },
      {
        title: 'Táo nướng ấm gừng quế (không đường)',
        time: '18 phút',
        type: 'Bữa phụ',
        ingredients: ['1 quả táo bỏ lõi cắt đôi', '1 nhúm bột quế', '1 nhúm nhỏ bột gừng', 'Vài lát hạnh nhân'],
        steps: 'Rắc quế, gừng và hạnh nhân lên mặt táo. Nướng 175°C khoảng 12–15 phút đến khi táo mềm thơm.',
        benefit: 'Món tráng miệng lành mạnh thay thế bánh ngọt nướng.'
      },
      {
        title: 'Sữa chua Hy Lạp không đường táo hạt chia',
        time: '4 phút',
        type: 'Bữa phụ',
        ingredients: ['1 hũ sữa chua Hy Lạp không đường', '1/2 quả táo cắt hạt lựu', '1 thìa cà phê hạt chia'],
        steps: 'Trộn đều các nguyên liệu, để nghỉ 5 phút cho hạt chia nở nhẹ rồi thưởng thức.',
        benefit: 'Bữa xế giàu canxi, đạm và chất xơ.'
      },
      {
        title: 'Salad táo, bơ & ức gà sữa chua không đường',
        time: '10 phút',
        type: 'Salad',
        ingredients: ['1/2 quả táo xanh', '1/4 quả bơ', '100g ức gà luộc xé', '2 thìa sữa chua không đường, tiêu đen'],
        steps: 'Dùng sữa chua không đường pha tiêu đen làm sốt trộn đều táo, bơ và ức gà.',
        benefit: 'Giòn thơm, ít béo bão hòa, chuẩn kiểm soát mỡ máu.'
      },
      {
        title: 'Táo áp chảo nhẹ cùng ức gà thảo mộc',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['120g ức gà áp chảo', '1/2 quả táo cắt lát dày', '1 nhánh hương thảo', '1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Sau khi áp chảo gà, cho táo vào chảo áp nhanh 1 phút mỗi mặt cùng hương thảo rồi bày ăn chung với gà.',
        benefit: 'Vị chua ngọt nhẹ của táo giúp món ức gà bớt khô mà không cần sốt ngọt.'
      },
      {
        title: 'Trà xanh táo tươi & gừng lát ấm',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh ấm nhạt', '3 lát táo mỏng', '2 lát gừng tươi'],
        steps: 'Hãm táo và gừng trong nước trà xanh ấm khoảng 5 phút rồi uống (không đường).',
        benefit: 'Thức uống ấm thanh nhẹ rất hợp mùa Thu – Đông.'
      },
      {
        title: 'Canh súp bí đỏ táo xanh xay mịn (nhẹ vị)',
        time: '20 phút',
        type: 'Canh / Súp',
        ingredients: ['150g bí đỏ', '1/2 quả táo gọt vỏ', '1 lát gừng', '1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Nấu mềm bí đỏ và táo với gừng, xay nhuyễn rồi rưới dầu ô liu và tiêu đen khi dùng.',
        benefit: 'Vị ngọt dịu tự nhiên từ rau củ, không dùng kem béo.'
      },
      {
        title: 'Nước ngâm táo quế thanh mát thay nước ngọt',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['4 lát táo mỏng', '1 thanh quế nhỏ', '500ml nước lọc mát'],
        steps: 'Thả táo và quế vào bình nước lọc để ngăn mát 1 giờ rồi uống trong ngày.',
        benefit: 'Hương quế tự nhiên giúp giảm cảm giác thèm đồ ngọt.'
      }
    ]
  },
  {
    id: 'le',
    name: 'Lê (Trái cây hằng ngày)',
    subtitle: 'Thanh mát, giàu chất xơ hòa tan & dịu đường tiêu hóa',
    category: 'daily-fruit',
    dailyGroup: 'fruit',
    image: 'https://images.unsplash.com/photo-1544112501-59b505e32f24?auto=format&fit=crop&w=900&q=80',
    seasons: ['autumn', 'winter', 'spring', 'summer'],
    peakSeasons: ['autumn', 'winter'],
    seasonLabel: 'Rộ nhất Thu – Đông (có quanh năm)',
    tags: ['Trái cây hằng ngày', 'Thanh mát', 'Chất xơ cao'],
    corticoidSafe: 'Nhiều nước, giải nhiệt tự nhiên và GI thấp đến trung bình khi ăn cả vỏ.',
    lipidNote: 'Chất xơ dồi dào hỗ trợ tiêu hóa khỏe và giảm cholesterol máu.',
    pairing: 'Gừng tươi, bột quế, sữa chua không đường, cải xoăn, trà xanh.',
    summary: 'Lê có lượng nước cao, vị ngọt dịu thanh mát, chứa nhiều chất xơ hòa tan và chất chống oxy hóa nhẹ. Rất thích hợp ăn hằng ngày xen kẽ ổi và táo (tổng trái cây 1–2 phần/ngày).',
    shoppingTip: 'Chọn quả lê chắc tay, vỏ nhẵn không dập. Ăn trực tiếp nguyên miếng hoặc chưng ấm với gừng khi thời tiết hanh khô.',
    recipes: [
      {
        title: 'Lê tươi cắt lát ăn trực tiếp (giữ vỏ sạch)',
        time: '2 phút',
        type: 'Bữa phụ',
        ingredients: ['1/2–1 quả lê nhỏ rửa sạch'],
        steps: 'Cắt múi cau, bỏ lõi hạt rồi ăn trực tiếp sau bữa ăn chính.',
        benefit: 'Giữ trọn chất xơ và nước tự nhiên giúp dịu cơ thể.'
      },
      {
        title: 'Lê hấp gừng ấm họng (không đường phèn)',
        time: '18 phút',
        type: 'Bữa phụ',
        ingredients: ['1 quả lê nhỏ', '3 lát gừng tươi', '1 nhúm nhỏ bột quế'],
        steps: 'Cắt bỏ phần cuống và nạo lõi hạt lê, nhét gừng thái sợi vào giữa rồi hấp cách thủy 15 phút. Ăn ấm cả phần cái lẫn nước tiết ra.',
        benefit: 'Biến tấu lành mạnh bỏ hoàn toàn đường phèn — an toàn cho người dùng corticoid.'
      },
      {
        title: 'Salad lê, rau xanh đậm & quả bơ dầu ô liu',
        time: '8 phút',
        type: 'Salad',
        ingredients: ['1/2 quả lê cắt lát mỏng', '1 bát cải bó xôi/xà lách', '1/4 quả bơ', 'Dầu ô liu, chanh, tiêu đen'],
        steps: 'Xếp rau xanh, bơ và lê lên đĩa rồi rưới sốt dầu ô liu + chanh + tiêu đen.',
        benefit: 'Vị lê giòn ngọt thanh nâng tầm món rau xanh đậm.'
      },
      {
        title: 'Sữa chua không đường trộn lê & yến mạch rang',
        time: '5 phút',
        type: 'Bữa sáng',
        ingredients: ['1 hũ sữa chua không đường', '1/2 quả lê cắt hạt lựu', '2 thìa yến mạch rang giòn', 'Ít bột quế'],
        steps: 'Trộn lê và yến mạch vào sữa chua không đường, rắc nhẹ quế rồi dùng ngay.',
        benefit: 'Cân bằng canxi, lợi khuẩn và chất xơ buổi sáng.'
      },
      {
        title: 'Sinh tố lê – cải bó xôi – hạt chia không đường',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1/2 quả lê bỏ lõi', '1 nắm cải bó xôi non', '1 thìa cà phê hạt chia', '180ml nước lọc mát'],
        steps: 'Xay mịn lê, cải bó xôi với nước lọc rồi khuấy hạt chia vào uống mát.',
        benefit: 'Vị lê làm dịu hoàn toàn vị hăng của rau xanh đậm mà không cần thêm đường.'
      },
      {
        title: 'Cháo yến mạch ấm lê & gừng sợi',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch', '150ml sữa hạt không đường (bổ sung D & Canxi)', '1/2 quả lê cắt hạt lựu', '2 sợi gừng'],
        steps: 'Nấu yến mạch với sữa và gừng trong 6 phút, thêm lê vào nấu thêm 2 phút rồi tắt bếp.',
        benefit: 'Ấm bụng, thanh nhẹ và tốt cho tiêu hóa ngày lạnh.'
      },
      {
        title: 'Trà xanh lê tươi & lá bạc hà không đường',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh nhạt nguội', '4 lát lê mỏng', '2 lá bạc hà'],
        steps: 'Ngâm lê và bạc hà trong ly trà xanh mát 10–15 phút rồi thưởng thức.',
        benefit: 'Thức uống thanh nhiệt mùa hè không đường tinh luyện.'
      },
      {
        title: 'Salad lê – ức gà xé – cần tây chanh tiêu',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['1/2 quả lê cắt sợi', '100g ức gà luộc xé', '1 nhánh cần tây', '1 thìa sữa chua không đường, chanh, tiêu đen'],
        steps: 'Trộn đều các nguyên liệu cùng sốt sữa chua chanh tiêu đen.',
        benefit: 'Bữa tối gọn nhẹ ít tinh bột, no lâu.'
      },
      {
        title: 'Lê hầm nhẹ thảo mộc ăn kèm cá hồi áp chảo',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['1/2 quả lê cắt lát', '120g cá hồi áp chảo', '1 nhánh hương thảo', '1 thìa cà phê dầu ô liu'],
        steps: 'Áp chảo sơ lát lê với hương thảo khoảng 1 phút mỗi mặt, ăn kèm cá hồi và rau xanh.',
        benefit: 'Tạo chiều sâu hương vị mà không cần nước sốt đóng chai.'
      },
      {
        title: 'Sữa hạt không đường xay lê ấm (mùa đông)',
        time: '6 phút',
        type: 'Đồ uống',
        ingredients: ['200ml sữa hạnh nhân hoặc đậu nành không đường (D & Canxi)', '1/2 quả lê hấp chín', '1 nhúm bột quế'],
        steps: 'Xay mịn lê đã hấp chín cùng sữa hạt ấm và bột quế.',
        benefit: 'Bổ sung canxi và vitamin D dịu ngọt tự nhiên trước bữa phụ chiều.'
      }
    ]
  }
];
