// Nhóm 3: Trái cây theo mùa Việt, Trà xanh, Tinh bột điều chỉnh & Sữa không đường D/Canxi (4 thực phẩm × 10 công thức = 40 công thức)

window.FOODS_WELLNESS = [
  {
    id: 'buoi-thanh-long',
    name: 'Trái cây theo mùa (Bưởi, Cam, Thanh long, Đu đủ)',
    subtitle: 'Đa dạng polyphenol & vitamin C bản địa quanh năm',
    category: 'daily-fruit',
    dailyGroup: 'fruit',
    image: 'https://images.unsplash.com/photo-1487376480913-24046456a727?auto=format&fit=crop&w=900&q=80',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakSeasons: ['autumn', 'winter', 'summer'],
    seasonLabel: 'Bưởi/Cam (Thu–Đông) · Thanh long/Đu đủ (Hạ–Thu)',
    tags: ['Theo mùa VN', 'Đa dạng vitamin', 'Ít đường'],
    corticoidSafe: 'Ăn nguyên múi/miếng (1 phần/lần), không ép nước ngọt hay thêm đường sữa.',
    lipidNote: 'Chất xơ & chất chống oxy hóa từ thanh long đỏ, bưởi tốt cho mạch máu.',
    pairing: 'Sữa chua không đường, dầu ô liu, rau thơm, cá hấp, hạt chia.',
    summary: 'Bên cạnh ổi, táo, lê ăn hằng ngày, bạn có thể luân phiên trái cây theo mùa Việt Nam như bưởi, cam, thanh long đỏ, đu đủ chín vừa. Nếu đang dùng thuốc điều trị hằng ngày, nên xem lại hướng dẫn khi ăn nhiều bưởi.',
    shoppingTip: 'Chọn trái vừa chín tới, ăn nguyên miếng thay vì làm sinh tố sữa đặc hoặc nước ép.',
    recipes: [
      {
        title: 'Bưởi tách múi trộn rau thơm & tiêu đen (kiểu gỏi nhạt)',
        time: '10 phút',
        type: 'Salad',
        ingredients: ['3–4 múi bưởi tách rời', 'Rau răm, húng lủi', '1 thìa cà phê dầu ô liu', 'Vài giọt chanh, tiêu đen'],
        steps: 'Trộn nhẹ múi bưởi với rau thơm, dầu ô liu và tiêu đen để thưởng thức tươi mát.',
        benefit: 'Cắt giảm muối tôm và đường thường dùng trong gỏi bưởi.'
      },
      {
        title: 'Thanh long đỏ trộn sữa chua không đường & hạt chia',
        time: '4 phút',
        type: 'Bữa phụ',
        ingredients: ['1/3 quả thanh long đỏ cắt khối', '1 hũ sữa chua không đường', '1 thìa cà phê hạt chia'],
        steps: 'Cho thanh long đỏ lên sữa chua không đường, rắc hạt chia và thưởng thức mát.',
        benefit: 'Betalain trong thanh long đỏ chống oxy hóa mạnh và hỗ trợ tiêu hóa.'
      },
      {
        title: 'Đu đủ chín vừa cắt khối ăn cùng chanh tươi',
        time: '3 phút',
        type: 'Bữa phụ',
        ingredients: ['120g đu đủ chín vừa', 'Vài giọt nước cốt chanh tươi'],
        steps: 'Vắt vài giọt chanh lên miếng đu đủ chín để tăng vị thanh mát, ăn sau bữa chính.',
        benefit: 'Enzym papain hỗ trợ tiêu hóa đạm nhẹ nhàng.'
      },
      {
        title: 'Salad cam tươi, cải xoăn & cá hồi áp chảo',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['1/2 quả cam tách múi', '1 nắm cải xoăn/xà lách', '100g cá hồi áp chảo', 'Dầu ô liu, tiêu đen'],
        steps: 'Xếp rau, cam và cá hồi lên đĩa, rưới dầu ô liu và chút tiêu đen.',
        benefit: 'Vitamin C từ cam tăng hấp thu dưỡng chất từ rau xanh đậm.'
      },
      {
        title: 'Gỏi bưởi (hoặc cam) cá thu nướng xé nhạt',
        time: '15 phút',
        type: 'Salad',
        ingredients: ['3 múi bưởi/cam', '100g cá thu nướng/hấp xé nhỏ', 'Hành tím, rau thơm', 'Chanh, dầu ô liu'],
        steps: 'Trộn nhẹ nguyên liệu với chút dầu ô liu và nước cốt chanh, không thêm đường mắm mặn.',
        benefit: 'Bữa trưa mùa thu tươi mát giàu Omega-3.'
      },
      {
        title: 'Sinh tố thanh long đỏ & sữa hạt không đường',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1/3 quả thanh long đỏ', '150ml sữa hạt không đường (bổ sung D & Canxi)', 'Đá viên'],
        steps: 'Xay mịn tất cả nguyên liệu, không thêm đường hay sữa đặc.',
        benefit: 'Màu sắc rực rỡ tự nhiên, giải nhiệt ngày nắng.'
      },
      {
        title: 'Salad đu đủ chín vừa, bơ & ức gà',
        time: '10 phút',
        type: 'Salad',
        ingredients: ['100g đu đủ chín vừa', '1/4 quả bơ', '100g ức gà luộc xé', 'Rau bạc hà, chanh, tiêu đen'],
        steps: 'Cắt miếng vừa ăn và trộn đều với nước cốt chanh, tiêu đen.',
        benefit: 'Đủ đạm, chất béo tốt và chất xơ cho bữa tối nhẹ.'
      },
      {
        title: 'Nước lọc ngâm cam tươi & sả gừng (mùa đông)',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['2 lát cam tươi có vỏ sạch', '1 cây sả đập dập', '2 lát gừng', '400ml nước ấm'],
        steps: 'Hãm sả gừng với nước nóng trước, đợi nguội bớt mới cho lát cam vào uống ấm.',
        benefit: 'Hương tinh dầu tự nhiên giúp thư giãn và hạn chế thèm đồ ngọt.'
      },
      {
        title: 'Đu đủ dằm sữa chua không đường & hạnh nhân',
        time: '4 phút',
        type: 'Bữa phụ',
        ingredients: ['100g đu đủ chín vừa', '1 hũ sữa chua không đường', '5 hạt hạnh nhân lát'],
        steps: 'Bày đu đủ và sữa chua vào bát, rắc hạnh nhân lát lên mặt.',
        benefit: 'Hỗ trợ nhuận tràng và bổ sung canxi dễ tiêu.'
      },
      {
        title: 'Trà xanh cam lát không đường (uống mát)',
        time: '6 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh nguội nhạt', '2 lát cam tươi', '2 lá bạc hà'],
        steps: 'Thả cam và bạc hà vào ly trà xanh mát, uống sau bữa ăn ít nhất 30 phút.',
        benefit: 'Thức uống giàu polyphenol thay thế trà đào/trà tắc nhiều đường.'
      }
    ]
  },
  {
    id: 'tra-xanh',
    name: 'Trà xanh nguyên lá',
    subtitle: 'Giàu EGCG chống viêm & thay thế đồ uống có đường',
    category: 'berries',
    dailyGroup: 'greens',
    image: 'https://images.unsplash.com/photo-1622480916113-9000ac49b79d?auto=format&fit=crop&w=900&q=80',
    seasons: ['spring', 'autumn', 'winter', 'summer'],
    peakSeasons: ['spring', 'autumn'],
    seasonLabel: 'Quanh năm (trà xuân & thu thơm dịu nhất)',
    tags: ['Trà xanh', 'EGCG', '0g đường'],
    corticoidSafe: '0 đường, 0 calo — thay thế hoàn hảo trà sữa và nước ngọt đóng chai.',
    lipidNote: 'Hợp chất catechin (EGCG) hỗ trợ chuyển hóa lipid và chống oxy hóa mạch máu.',
    pairing: 'Gừng tươi, chanh, lá bạc hà, ổi/táo lát, cá hồi (làm nước ướp).',
    summary: 'Trà xanh giàu EGCG giúp điều hòa viêm và chống stress oxy hóa. Lưu ý: pha nhạt, KHÔNG đường, uống sau bữa ăn 30–60 phút (tránh cản trở hấp thu sắt) và tránh uống sát giờ ngủ hoặc lúc đói khi đang dùng corticoid.',
    shoppingTip: 'Ưu tiên lá trà xanh tươi hoặc trà xanh khô nguyên cánh (Thái Nguyên, Shan Tuyết). Tránh trà xanh đóng chai có đường.',
    recipes: [
      {
        title: 'Trà xanh tươi hãm ấm kiểu Việt (không đường)',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['1 nắm nhỏ lá trà xanh tươi rửa sạch', '300ml nước nóng 80°C'],
        steps: 'Vò nhẹ lá trà, tráng nhanh 1 lần nước nóng rồi hãm với nước 80°C trong 5 phút. Uống ấm, không đường.',
        benefit: 'Hãm 80°C giữ vị ngọt hậu và hạn chế đắng chát, tối ưu polyphenol.'
      },
      {
        title: 'Trà xanh gừng ấm không đường (buổi sáng sau ăn)',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['1 thìa trà xanh khô', '2 lát gừng tươi', '250ml nước 80°C'],
        steps: 'Cho gừng và trà xanh vào ấm, hãm 3–4 phút rồi rót ra chén uống ấm sau ăn sáng 30 phút.',
        benefit: 'Gừng làm ấm bụng, cân bằng tính mát của trà xanh.'
      },
      {
        title: 'Trà xanh chanh tươi ướp lạnh (thay trà tắc đường)',
        time: '10 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh pha nhạt để nguội', '1/4 quả chanh tươi', '2 lá bạc hà, đá viên'],
        steps: 'Vắt chanh vào trà xanh đã nguội, thêm lá bạc hà và đá. Vitamin C giúp tăng hấp thu EGCG.',
        benefit: 'Thức uống giải nhiệt mùa hè cực tốt cho kiểm soát cân nặng.'
      },
      {
        title: 'Trà xanh ủ lạnh (Cold Brew) thanh dịu qua đêm',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1 thìa trà xanh nguyên lá', '500ml nước lọc mát'],
        steps: 'Ngâm lá trà trong nước lọc ở ngăn mát 6–8 tiếng rồi lọc bỏ bã. Vị cực êm, ít chát và ít caffeine hơn.',
        benefit: 'Nhẹ dịu cho dạ dày nhạy cảm.'
      },
      {
        title: 'Sữa xanh Matcha không đường (bổ sung Vitamin D & Canxi)',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1/2 thìa cà phê bột matcha nguyên chất', '200ml sữa tươi/sữa hạt không đường (D & Canxi)', '30ml nước ấm'],
        steps: 'Đánh tan matcha với nước ấm rồi rót vào ly sữa không đường nóng hoặc đá. Tuyệt đối không thêm đường.',
        benefit: 'Bổ sung EGCG cùng canxi và vitamin D cho xương.'
      },
      {
        title: 'Cơm gạo lứt chan trà xanh kiểu Nhật (Ochazuke Việt)',
        time: '10 phút',
        type: 'Món chính',
        ingredients: ['1/2 chén cơm gạo lứt nóng', '80g cá hồi hấp xé nhỏ', '150ml trà xanh ấm nhạt', 'Hành lá, gừng sợi, vừng rang'],
        steps: 'Xếp cá hồi, gừng sợi và hành lên cơm gạo lứt nóng rồi chan nhẹ trà xanh ấm và rắc vừng rang.',
        benefit: 'Món ăn cực nhẹ bụng, rất thích hợp khi mệt hoặc ít thèm ăn.'
      },
      {
        title: 'Cá hồi hấp nước trà xanh & gừng sả',
        time: '18 phút',
        type: 'Món chính',
        ingredients: ['150g phi lê cá hồi', '100ml nước trà xanh pha sẵn', 'Gừng, sả, thì là, tiêu đen'],
        steps: 'Dùng nước trà xanh cho vào nồi hấp cùng gừng sả để khử tanh cá hồi hoàn toàn và tạo hương thơm thanh tao.',
        benefit: 'Hương trà xanh làm dậy vị béo tự nhiên của cá hồi.'
      },
      {
        title: 'Trà xanh bạc hà & dưa leo giải nhiệt',
        time: '6 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh nguội', '3 lát dưa leo mỏng', '3 lá bạc hà'],
        steps: 'Ngâm dưa leo và bạc hà trong trà xanh 10 phút rồi uống mát.',
        benefit: 'Bù nước và làm dịu cơ thể ngày nắng nóng.'
      },
      {
        title: 'Ức gà luộc sơ lá trà xanh & gừng',
        time: '18 phút',
        type: 'Món chính',
        ingredients: ['160g ức gà bỏ da', '1 nắm lá trà xanh tươi', '3 lát gừng', 'Tiêu đen'],
        steps: 'Thả lá trà xanh và gừng vào nồi nước luộc gà lửa nhỏ 12 phút để thịt thơm nhẹ và săn mọng.',
        benefit: 'Giảm mùi thịt tự nhiên mà không cần nhiều gia vị mặn.'
      },
      {
        title: 'Trà xanh quế & vỏ cam/táo ấm chiều',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['200ml trà xanh ấm nhạt', '2 lát táo', '1 mẩu nhỏ thanh quế'],
        steps: 'Hãm trà xanh cùng táo và quế khoảng 4 phút để có ly trà thơm ngọt tự nhiên.',
        benefit: 'Thư giãn buổi chiều không cần bánh kẹo ngọt đi kèm.'
      }
    ]
  },
  {
    id: 'tinh-bot-cham',
    name: 'Tinh bột điều chỉnh (Gạo lứt, Khoai lang, Yến mạch)',
    subtitle: 'GI thấp giúp ổn định đường huyết & kiểm soát mỡ nội tạng',
    category: 'carbs',
    dailyGroup: 'protein',
    image: 'https://images.unsplash.com/photo-1502472231352-10142bacaba2?auto=format&fit=crop&w=900&q=80',
    seasons: ['autumn', 'winter', 'spring', 'summer'],
    peakSeasons: ['autumn', 'winter'],
    seasonLabel: 'Quanh năm (khoai lang ngon nhất Thu – Đông)',
    tags: ['Tinh bột chậm', 'Giảm đường huyết', 'Chất xơ'],
    corticoidSafe: 'Bí quyết quan trọng nhất khi dùng corticoid: giảm lượng cơm trắng, đổi sang tinh bột chậm.',
    lipidNote: 'Beta-glucan trong yến mạch và chất xơ gạo lứt giúp hạ triglyceride và LDL-C.',
    pairing: 'Dầu ô liu, tiêu đen, cá thu, cá hồi, ức gà, sữa không đường.',
    summary: 'Không cần cắt tuyệt đối tinh bột, chỉ cần điều chỉnh đúng loại (gạo lứt trộn, khoai lang, yến mạch) và đúng lượng (1/4 đĩa ăn ~ 1/2 chén cơm hoặc 1 củ khoai nhỏ mỗi bữa).',
    shoppingTip: 'Nếu mới bắt đầu ăn gạo lứt, hãy trộn tỷ lệ 1 gạo lứt : 2 gạo tẻ rồi tăng dần để dạ dày quen.',
    recipes: [
      {
        title: 'Cơm gạo lứt trộn gạo tẻ dẻo mềm',
        time: '35 phút',
        type: 'Món chính',
        ingredients: ['1/3 chén gạo lứt ngâm 2 giờ', '2/3 chén gạo tẻ', 'Nước nấu vừa'],
        steps: 'Ngâm gạo lứt trước 2 giờ cho mềm rồi trộn chung với gạo tẻ nấu nồi cơm điện bình thường. Chia khẩu phần 1/2–2/3 chén mỗi bữa.',
        benefit: 'Dễ ăn hơn gạo lứt nguyên chất mà vẫn hạ đáng kể chỉ số đường huyết bữa cơm.'
      },
      {
        title: 'Khoai lang luộc/hấp rắc tiêu đen & dầu ô liu',
        time: '20 phút',
        type: 'Bữa sáng',
        ingredients: ['1 củ khoai lang nhỏ (120g)', '1/2 thìa cà phê dầu ô liu', 'Chút tiêu đen hoặc bột quế'],
        steps: 'Hấp chín khoai lang (ngon và ít mất chất hơn luộc ngập nước). Ăn kèm trứng luộc hoặc rưới chút dầu ô liu, tiêu đen.',
        benefit: 'Bữa sáng no lâu, không gây tụt hay tăng vọt đường huyết.'
      },
      {
        title: 'Cháo yến mạch mặn cá thu gừng sợi',
        time: '15 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch nguyên cán', '80g cá thu hấp tách xương', 'Gừng sợi, hành lá, thì là, tiêu đen'],
        steps: 'Nấu mềm yến mạch với nước trong 7 phút, thêm cá thu và gừng sợi đảo nhẹ rồi rắc hành, thì là.',
        benefit: 'Món ăn sáng ấm bụng, cực nhanh mà đủ đạm – Omega-3 – tinh bột chậm.'
      },
      {
        title: 'Yến mạch nấu sữa không đường mix táo quế',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch', '150ml sữa tươi không đường (D & Canxi)', '1/2 quả táo cắt nhỏ', 'Bột quế'],
        steps: 'Đun nhỏ lửa yến mạch với sữa và táo trong 6 phút đến khi sánh mịn, rắc quế.',
        benefit: 'Giàu beta-glucan hạ mỡ máu và canxi bảo vệ xương.'
      },
      {
        title: 'Cơm gạo lứt cuộn rong biển cá hồi & bơ',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['1/2 chén cơm gạo lứt', '80g cá hồi chín', '1/4 quả bơ', 'Dưa leo, 1 lá rong biển nhạt'],
        steps: 'Trải rong biển, dàn mỏng cơm gạo lứt, xếp cá hồi, bơ, dưa leo rồi cuộn chắc tay cắt khoanh.',
        benefit: 'Gọn nhẹ, ít tinh bột hơn cơm cuộn thông thường.'
      },
      {
        title: 'Khoai lang nướng thảo mộc hương thảo & tỏi',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['150g khoai lang cắt thanh', '1 thìa cà phê dầu ô liu', 'Hương thảo, bột tỏi, tiêu đen'],
        steps: 'Xóc khoai lang với dầu ô liu và thảo mộc. Nướng nồi chiên không dầu 180°C khoảng 15 phút.',
        benefit: 'Thay thế khoai tây chiên giòn ngập dầu.'
      },
      {
        title: 'Salad khoai lang tím, cải xoăn & ức gà',
        time: '15 phút',
        type: 'Salad',
        ingredients: ['100g khoai lang tím hấp cắt khối', '1 nắm cải xoăn', '100g ức gà áp chảo', 'Dầu ô liu, chanh, tiêu đen'],
        steps: 'Trộn nhẹ rau, khoai lang tím và ức gà với sốt dầu ô liu chanh tiêu đen.',
        benefit: 'Khoai lang tím bổ sung thêm anthocyanin giống quả mọng.'
      },
      {
        title: 'Bánh kếp (pancake) yến mạch – chuối/táo không đường',
        time: '12 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch xay mịn', '1 quả trứng', '1/2 quả táo nghiền (hoặc 1/2 quả chuối chín vừa)', 'Ít bột quế'],
        steps: 'Trộn đều thành hỗn hợp sánh, tráng lửa nhỏ trên chảo chống dính không dầu 2 phút mỗi mặt.',
        benefit: 'Thay thế bánh mì ngọt nhiều bơ đường buổi sáng.'
      },
      {
        title: 'Súp khoai lang gừng ấm & đậu hũ non',
        time: '20 phút',
        type: 'Canh / Súp',
        ingredients: ['120g khoai lang vàng', '100g đậu hũ non', '2 lát gừng', '1/2 thìa dầu ô liu, tiêu đen'],
        steps: 'Hấp mềm khoai lang rồi xay mịn với nước nóng và gừng. Đun sôi nhẹ cùng đậu hũ non, rắc tiêu đen.',
        benefit: 'Bữa tối ấm áp, nhẹ nhàng và cực ít dầu mỡ.'
      },
      {
        title: 'Cơm gạo lứt chiên (áp chảo khô) bông cải & trứng',
        time: '12 phút',
        type: 'Món chính',
        ingredients: ['1/2 chén cơm gạo lứt nguội', '1 quả trứng', '100g bông cải xanh băm', '1 thìa cà phê dầu ô liu, tỏi, tiêu đen'],
        steps: 'Áp chảo tỏi với dầu ô liu lửa vừa, cho cơm và bông cải đảo săn, gạt sang bên đánh chín trứng rồi trộn đều rắc tiêu.',
        benefit: 'Biến tấu món cơm rang quen thuộc thành phiên bản ít dầu, nhiều chất xơ.'
      }
    ]
  },
  {
    id: 'sua-khong-duong',
    name: 'Sữa không đường (Vitamin D & Canxi)',
    subtitle: 'Bảo vệ xương khớp, đặc biệt thiết yếu khi dùng corticoid',
    category: 'dairy',
    dailyGroup: 'protein',
    image: 'https://images.unsplash.com/photo-1637792357005-c3ba175df533?auto=format&fit=crop&w=900&q=80',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakSeasons: ['spring', 'summer', 'autumn', 'winter'],
    seasonLabel: 'Quanh năm (nên dùng 1–2 khẩu phần/ngày)',
    tags: ['Vitamin D & Canxi', '0g đường bổ sung', 'Phòng loãng xương'],
    corticoidSafe: 'Rất quan trọng: corticoid làm giảm hấp thu canxi và tăng nguy cơ loãng xương; luôn chọn loại KHÔNG ĐƯỜNG.',
    lipidNote: 'Ưu tiên sữa tươi ít béo/tách béo hoặc sữa hạt không đường nếu mỡ máu cao.',
    pairing: 'Yến mạch, táo, lê, ổi, dâu tây, việt quất, bột nghệ, bột quế.',
    summary: 'Nhóm sữa không đường (sữa tươi tăng cường Vitamin D & Canxi, sữa chua không đường, sữa hạt hạnh nhân/óc chó/đậu nành bổ sung Canxi & D) giúp nuôi xương chắc khỏe và bổ sung lợi khuẩn mà không làm tăng đường huyết.',
    shoppingTip: 'Đọc kỹ nhãn dinh dưỡng: "Không đường" (Unsweetened / 0g added sugar) và có dòng "Bổ sung Canxi & Vitamin D3". Nếu bị rối loạn mỡ máu, chọn loại ít béo (Low fat).',
    recipes: [
      {
        title: 'Sữa tươi không đường ấm bột quế (trước/giữa buổi)',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['200ml sữa tươi không đường ít béo (D & Canxi)', '1 nhúm nhỏ bột quế'],
        steps: 'Hâm ấm sữa khoảng 60°C (không đun sôi trào), rắc chút bột quế khuấy đều.',
        benefit: 'Cung cấp Canxi & Vitamin D trực tiếp, hỗ trợ ngủ ngon.'
      },
      {
        title: 'Sữa nghệ vàng không đường (Golden Milk)',
        time: '7 phút',
        type: 'Đồ uống',
        ingredients: ['200ml sữa tươi/sữa hạt không đường (D & Canxi)', '1/3 thìa cà phê bột nghệ', '1 lát gừng, 1 nhúm tiêu đen'],
        steps: 'Đun ấm nhẹ sữa cùng nghệ, gừng và tiêu đen 5 phút, lọc uống ấm.',
        benefit: 'Vừa kháng viêm nhẹ nhàng vừa chăm sóc mật độ xương.'
      },
      {
        title: 'Bát sữa chua không đường dâu tây – việt quất – yến mạch',
        time: '4 phút',
        type: 'Bữa sáng',
        ingredients: ['1 hũ sữa chua không đường', '4 quả dâu tây', '1 nắm việt quất', '1 thìa yến mạch rang'],
        steps: 'Xếp trái cây và yến mạch lên bát sữa chua không đường, thưởng thức mát.',
        benefit: 'Bổ sung canxi + lợi khuẩn cho trục ruột – miễn dịch.'
      },
      {
        title: 'Yến mạch nấu sữa không đường & táo lê',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch', '150ml sữa tươi không đường (D & Canxi)', '1/2 quả táo hoặc lê cắt nhỏ', 'Bột quế'],
        steps: 'Nấu yến mạch với sữa trong 6 phút, thêm táo/lê nấu mềm tự nhiên rồi tắt bếp.',
        benefit: 'Nạp năng lượng buổi sáng bền vững, hoàn toàn không đường tinh luyện.'
      },
      {
        title: 'Sốt salad sữa chua Hy Lạp chanh tỏi thì là',
        time: '3 phút',
        type: 'Sốt / Ướp',
        ingredients: ['3 thìa sữa chua Hy Lạp không đường', '1/2 tép tỏi băm', 'Thì là băm, chanh, tiêu đen'],
        steps: 'Khuấy đều các nguyên liệu làm sốt béo nhẹ chấm bông cải xanh, cá hồi hoặc trộn salad.',
        benefit: 'Thay thế mayonnaise nhiều chất béo bão hòa và đường.'
      },
      {
        title: 'Sinh tố sữa hạt không đường – bơ – cải bó xôi',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['180ml sữa hạnh nhân/đậu nành không đường (D & Canxi)', '1/4 quả bơ chín', '1 nắm nhỏ cải bó xôi'],
        steps: 'Xay mịn tất cả nguyên liệu, không thêm đường.',
        benefit: 'Lý tưởng cho người không dung nạp lactose hoặc cần kiểm soát mỡ máu.'
      },
      {
        title: 'Pudding hạt chia sữa không đường (bổ sung D & Canxi)',
        time: '5 phút',
        type: 'Bữa phụ',
        ingredients: ['2 thìa canh hạt chia', '160ml sữa không đường (D & Canxi)', '1/2 quả ổi hoặc dâu tây cắt nhỏ'],
        steps: 'Ngâm hạt chia với sữa để tủ lạnh 2 giờ cho đặc sánh, phủ trái cây ít đường lên trên.',
        benefit: 'Gấp đôi hàm lượng canxi (từ sữa + hạt chia) và giàu Omega-3.'
      },
      {
        title: 'Matcha latte lạnh từ sữa không đường',
        time: '4 phút',
        type: 'Đồ uống',
        ingredients: ['1/2 thìa bột matcha nguyên chất', '200ml sữa tươi/sữa hạt không đường (D & Canxi)', '30ml nước ấm, đá'],
        steps: 'Khuấy tan matcha trong nước ấm rồi đổ lên ly sữa đá không đường.',
        benefit: 'Thay thế hoàn toàn matcha đá xay nhiều đường ngoài hàng.'
      },
      {
        title: 'Súp bí đỏ hoặc bông cải nấu sữa không đường',
        time: '18 phút',
        type: 'Canh / Súp',
        ingredients: ['200g bông cải xanh hoặc bí đỏ', '100ml sữa tươi không đường ít béo', 'Gừng, tiêu đen'],
        steps: 'Nấu mềm rau củ rồi xay nhuyễn, cho sữa không đường vào khuấy ấm nhẹ 2 phút trước khi dùng.',
        benefit: 'Món súp kem mềm mịn không dùng bơ động vật hay whipping cream.'
      },
      {
        title: 'Ướp ức gà mềm mọng với sữa chua không đường & nghệ',
        time: '20 phút',
        type: 'Sốt / Ướp',
        ingredients: ['160g ức gà bỏ da', '2 thìa sữa chua không đường', '1/2 thìa bột nghệ, tỏi băm, tiêu đen'],
        steps: 'Ướp ức gà với sữa chua, nghệ, tỏi và tiêu 20 phút rồi áp chảo hoặc nướng nồi chiên không dầu 175°C trong 12 phút.',
        benefit: 'Enzym tự nhiên trong sữa chua làm mềm thịt gà ức cực ngon mà không cần dầu.'
      }
    ]
  }
];
