// Nhóm 1: Cá béo, Thịt nạc, Chất béo tốt & Gia vị tự nhiên (5 thực phẩm × 10 công thức = 50 công thức)

window.FOODS_CORE = [
  {
    id: 'ca-hoi',
    name: 'Cá hồi',
    subtitle: 'Siêu nguồn Omega-3 EPA/DHA kháng viêm khớp & da',
    category: 'protein',
    dailyGroup: 'protein',
    image: 'images/ca-hoi.jpg',
    seasons: ['winter', 'spring', 'summer', 'autumn'],
    peakSeasons: ['winter', 'spring'],
    seasonLabel: 'Quanh năm (tươi ngon nhất Đông – Xuân)',
    tags: ['Omega-3 cao', 'Chất béo tốt', 'Corticoid thân thiện'],
    corticoidSafe: 'Rất phù hợp: giàu đạm sạch, không chứa đường, hỗ trợ giảm viêm nền.',
    lipidNote: 'Tốt cho mỡ máu: EPA/DHA giúp giảm triglyceride và bảo vệ tim mạch.',
    pairing: 'Dầu ô liu, thì là, gừng, tỏi, chanh vàng, tiêu đen.',
    summary: 'Cá hồi là một trong những nguồn axit béo Omega-3 dễ hấp thu nhất giúp điều hòa phản ứng viêm. Nên chế biến hấp, áp chảo lửa nhỏ hoặc nướng giấy bạc thay vì chiên ngập dầu.',
    shoppingTip: 'Chọn phi lê cá hồi tươi có vân mỡ trắng đều, thịt đàn hồi, không có mùi tanh nồng. Dùng 2–3 bữa/tuần xen kẽ cá thu.',
    recipes: [
      {
        title: 'Cá hồi áp chảo dầu ô liu chanh thì là',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['150g phi lê cá hồi', '1 thìa cà phê dầu ô liu Extra Virgin', '1 nhánh thì là tươi', '1/2 quả chanh vàng', '1 tép tỏi băm', 'Tiêu đen xay, ít muối nhạt'],
        steps: 'Thấm khô cá hồi, ướp nhẹ tiêu đen và chút muối. Áp chảo lửa vừa với dầu ô liu 3 phút mỗi mặt (úp mặt da xuống trước). Tắt bếp, cho tỏi phi nhẹ, nước cốt chanh và thì là cắt nhỏ lên trên.',
        benefit: 'Giữ trọn Omega-3 và bổ sung polyphenol từ dầu ô liu, thì là giúp dịu vị mà không cần sốt mặn.'
      },
      {
        title: 'Cá hồi hấp gừng hành kiểu Việt',
        time: '18 phút',
        type: 'Món chính',
        ingredients: ['180g cá hồi', '1 nhánh gừng thái sợi', '2 gốc hành lá', '1 thìa cà phê dầu ô liu', 'Tiêu đen, 1 thìa cà phê nước tương giảm muối'],
        steps: 'Lót gừng sợi dưới đĩa, đặt cá hồi lên trên và rắc thêm gừng, tiêu. Hấp cách thủy 8–10 phút đến khi cá chín mềm. Rưới chút dầu ô liu, nước tương giảm muối và hành lá chẻ.',
        benefit: 'Cách nấu ít nhiệt nhất, không sinh chất béo chuyển hóa và cực nhẹ bụng cho người dùng corticoid.'
      },
      {
        title: 'Cá hồi nướng giấy bạc nghệ tỏi thảo mộc',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['160g cá hồi', '1/2 thìa cà phê bột nghệ hoặc nghệ tươi giã', '1 tép tỏi băm', 'Nhánh hương thảo (rosemary)', '1 thìa cà phê dầu ô liu', 'Chút tiêu đen'],
        steps: 'Trộn nghệ, tỏi, tiêu đen và dầu ô liu rồi phết đều lên cá hồi. Đặt nhánh hương thảo lên trên, gói kín giấy bạc. Nướng 180°C trong 15–18 phút.',
        benefit: 'Bộ đôi nghệ + tiêu đen tăng khả năng hấp thu curcumin kháng viêm mạnh mẽ.'
      },
      {
        title: 'Canh chua cá hồi thanh mát ít đường',
        time: '20 phút',
        type: 'Canh / Súp',
        ingredients: ['150g cá hồi cắt khối', '2 quả cà chua chín', '1/4 quả dứa chín tới (ít ngọt)', 'Me tươi hoặc chanh', 'Hành, thì là, ngò gai, gừng'],
        steps: 'Xào sơ cà chua với chút dầu ô liu và hành tím rồi thêm nước nấu sôi. Cho dứa và nước cốt me nhạt (không nêm đường), thả cá hồi nấu lửa nhỏ 5 phút. Tắt bếp, rắc thì là, gừng sợi và tiêu đen.',
        benefit: 'Tạo vị chua ngọt tự nhiên từ cà chua & dứa, không dùng đường tinh luyện.'
      },
      {
        title: 'Cháo yến mạch cá hồi gừng ấm',
        time: '20 phút',
        type: 'Bữa sáng',
        ingredients: ['40g yến mạch nguyên cán', '80g cá hồi băm nhỏ', '1 thìa cà phê gừng băm', 'Hành lá, thì là, tiêu đen', '1 thìa cà phê dầu ô liu'],
        steps: 'Nấu chín yến mạch với nước lọc trong 8 phút. Cho cá hồi đã ướp gừng tiêu vào đảo nhẹ đến khi chín tới. Tắt bếp, rưới dầu ô liu và rắc hành, thì là.',
        benefit: 'Tinh bột chậm từ yến mạch kết hợp Omega-3 giúp ổn định đường huyết buổi sáng.'
      },
      {
        title: 'Salad cá hồi áp chảo bơ & rau xanh đậm',
        time: '15 phút',
        type: 'Salad',
        ingredients: ['120g cá hồi chín xé miếng', '1/4 quả bơ chín', '1 bát lớn cải xoăn & xà lách', '1 thìa canh dầu ô liu', 'Nước cốt chanh, tiêu đen, tỏi băm'],
        steps: 'Đánh đều dầu ô liu, chanh, tỏi băm và tiêu đen làm sốt. Xếp rau xanh đậm, bơ cắt lát và cá hồi lên đĩa rồi rưới sốt ngay trước khi ăn.',
        benefit: 'Kết hợp 3 nguồn chất béo tốt (cá béo + bơ + dầu ô liu), rất ít tinh bột.'
      },
      {
        title: 'Cá hồi cuộn nấm kim châm hấp sả',
        time: '20 phút',
        type: 'Món chính',
        ingredients: ['150g cá hồi thái lát mỏng', '100g nấm kim châm', '1 cây sả đập dập', 'Vài lát gừng, tiêu đen', 'Dầu ô liu'],
        steps: 'Cuộn gọn nấm kim châm trong lát cá hồi. Đặt lên đĩa lót sả đập dập và gừng lát, rắc tiêu đen. Hấp 8 phút, rưới chút dầu ô liu trước khi dùng.',
        benefit: 'Giàu chất xơ hòa tan từ nấm, ít calo và hỗ trợ kiểm soát mỡ máu.'
      },
      {
        title: 'Cá hồi kho nghệ tiêu đen nhạt vị',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['180g cá hồi cắt khúc', '1 củ nghệ tươi giã dập', '1 nhánh gừng', 'Tiêu đen nguyên hạt đập dập', '1 thìa cà phê nước mắm nhạt (không đường/nước màu)'],
        steps: 'Ướp cá hồi với nghệ, gừng, tiêu đen và chút nước mắm nhạt 10 phút. Rim lửa nhỏ với ít nước lọc khoảng 12–15 phút cho cá thấm vị, tránh kho mặn.',
        benefit: 'Thay thế món kho đường/nước hàng truyền thống bằng sắc vàng & hương ấm tự nhiên từ nghệ.'
      },
      {
        title: 'Cơm gạo lứt trộn cá hồi băm thì là',
        time: '20 phút',
        type: 'Món chính',
        ingredients: ['1/2 chén cơm gạo lứt nóng', '100g cá hồi băm áp chảo', 'Bông cải xanh hấp băm nhỏ', '1 thìa cà phê dầu ô liu', 'Thì là, tỏi băm, tiêu đen'],
        steps: 'Áp chảo tỏi với dầu ô liu, xào nhanh cá hồi băm đến khi chín thơm. Trộn đều với cơm gạo lứt, bông cải xanh hấp, thì là cắt nhỏ và tiêu đen.',
        benefit: 'Bữa trưa gọn nhẹ chuẩn tỷ lệ 1/2 rau – 1/4 đạm – 1/4 tinh bột chậm.'
      },
      {
        title: 'Cá hồi sốt cam tươi gừng (không đường)',
        time: '20 phút',
        type: 'Món chính',
        ingredients: ['150g cá hồi', '50ml nước cam tươi vắt', '1 thìa cà phê gừng băm', '1/2 tép tỏi', '1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Áp chảo cá hồi chín vàng nhẹ. Lấy cá ra đĩa, cho tỏi, gừng và nước cam tươi vào chảo đun lửa nhỏ 2 phút cho hơi sệt tự nhiên, rưới lên cá kèm tiêu đen.',
        benefit: 'Hương cam gừng tự nhiên giúp món ăn hấp dẫn mà hoàn toàn không cần đường.'
      }
    ]
  },
  {
    id: 'ca-thu',
    name: 'Cá thu',
    subtitle: 'Vua Omega-3 chuẩn chợ Việt, dồi dào & dễ nấu',
    category: 'protein',
    dailyGroup: 'protein',
    image: 'images/ca-thu.jpg',
    seasons: ['autumn', 'winter', 'spring', 'summer'],
    peakSeasons: ['autumn', 'winter'],
    seasonLabel: 'Quanh năm (béo ngon nhất Thu – Đông)',
    tags: ['Omega-3 cao', 'Chuẩn chợ Việt', 'Vitamin D'],
    corticoidSafe: 'Rất phù hợp: không đường, bổ sung thêm Vitamin D tự nhiên tốt cho xương.',
    lipidNote: 'Chứa nhiều axit béo không bão hòa có lợi cho tim và mạch máu.',
    pairing: 'Nghệ tươi, gừng, sả, cà chua, tiêu xanh/tiêu đen, thì là.',
    summary: 'Cá thu (và các họ hàng giá rẻ hơn như cá nục, cá trích, cá mòi) cung cấp hàm lượng Omega-3 tương đương cá hồi nhưng dễ mua ở mọi chợ Việt.',
    shoppingTip: 'Chọn khúc cá thu tươi, mắt cá trong, thịt chắc không bở. Hạn chế cá thu một nắng quá mặn nếu đang dùng corticoid.',
    recipes: [
      {
        title: 'Cá thu hấp gừng nghệ thì là',
        time: '20 phút',
        type: 'Món chính',
        ingredients: ['200g cá thu tươi', '1 nhánh gừng thái sợi', '1/2 củ nghệ tươi', '1 nắm thì là & hành lá', '1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Chà nhẹ nghệ tươi giã nhỏ lên cá thu để khử tanh và tăng kháng viêm. Hấp cách thủy 12 phút cùng gừng sợi. Khi chín rắc thì là, hành lá, tiêu đen và rưới dầu ô liu.',
        benefit: 'Bảo toàn Vitamin D và Omega-3, không chứa dầu chiên rán.'
      },
      {
        title: 'Cá thu kho nghệ gừng nhạt kiểu Bắc',
        time: '30 phút',
        type: 'Món chính',
        ingredients: ['200g cá thu', '1 củ nghệ tươi', '1 nhánh gừng', '2 tép tỏi', '1 thìa cà phê nước mắm nhạt, tiêu đen (không đường)'],
        steps: 'Ướp cá thu với nghệ, gừng, tỏi và tiêu đen. Xếp vào nồi đất, thêm nước ấm xâm xấp và chút nước mắm nhạt rồi kho lửa nhỏ 20 phút.',
        benefit: 'Món cơm Việt quen thuộc được biến tấu giảm muối, bỏ đường và nước hàng.'
      },
      {
        title: 'Cá thu áp chảo sốt cà chua tươi không đường',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['180g cá thu', '3 quả cà chua chín đỏ', '2 củ hành tím', '1 tép tỏi', '1 thìa cà phê dầu ô liu, hành lá, tiêu đen'],
        steps: 'Áp chảo cá thu trên chảo chống dính với ít dầu ô liu đến khi chín xém vàng nhẹ. Phi hành tỏi, dằm cà chua nấu sốt nhạt tự nhiên rồi thả cá vào rim 5 phút.',
        benefit: 'Lycopene từ cà chua chín kết hợp dầu ô liu giúp tăng hấp thu chống oxy hóa.'
      },
      {
        title: 'Canh cá thu nấu ngót với cần tây & thì là',
        time: '20 phút',
        type: 'Canh / Súp',
        ingredients: ['180g cá thu cắt lát', '2 quả cà chua', '2 nhánh cần tây', 'Thì là, hành lá, gừng lát', 'Tiêu đen, chút muối nhạt'],
        steps: 'Đun sôi nước với gừng và cà chua bổ múi cau. Thả cá thu nấu 7 phút, hớt bọt sạch rồi cho cần tây và thì là vào tắt bếp.',
        benefit: 'Cần tây và thì là giúp thanh nhẹ, hỗ trợ kiểm soát huyết áp khi dùng corticoid.'
      },
      {
        title: 'Cá thu nướng lá chuối sả ớt nhạt',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['200g cá thu', '2 cây sả băm', '1 củ nghệ nhỏ', '1 tép tỏi', 'Lá chuối sạch, tiêu đen, dầu ô liu'],
        steps: 'Trộn sả, nghệ, tỏi, tiêu đen với dầu ô liu rồi phết lên cá thu. Gói kín trong lá chuối, áp chảo khô hoặc nướng nồi chiên không dầu 180°C khoảng 15 phút.',
        benefit: 'Hương lá chuối & sả thơm lừng giúp ăn ngon miệng dù nêm cực nhạt.'
      },
      {
        title: 'Cá thu rim tiêu xanh & gừng tươi',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['180g cá thu', '2 nhánh tiêu xanh tươi', '1 nhánh gừng sợi', '1 tép tỏi', '1 thìa cà phê nước tương giảm muối'],
        steps: 'Áp chảo nhẹ cá thu cho săn mặt. Thêm chút nước lọc, tiêu xanh đập dập, gừng sợi và nước tương giảm muối, rim lửa nhỏ 10 phút.',
        benefit: 'Hương tiêu xanh tươi kích thích vị giác và hỗ trợ tiêu hóa.'
      },
      {
        title: 'Bún gạo lứt cá thu rau cải xanh',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['60g bún gạo lứt khô', '120g cá thu hấp tách xương', '100g cải xanh non', 'Cà chua, gừng, hành, thì là'],
        steps: 'Nấu nước dùng từ xương cá/đầu cá với gừng và cà chua cho ngọt tự nhiên. Trụng bún gạo lứt và cải xanh, xếp cá thu hấp lên rồi chan nước dùng trong nóng.',
        benefit: 'Giảm gánh nặng tinh bột tinh chế so với bún trắng thông thường.'
      },
      {
        title: 'Chả cá thu hấp thì là hạt tiêu (không chiên)',
        time: '25 phút',
        type: 'Món chính',
        ingredients: ['180g phi lê cá thu xay', '1 nắm thì là băm', '2 củ hành tím', '1 thìa cà phê dầu ô liu', 'Tiêu đen, ít gừng băm'],
        steps: 'Quết đều cá thu xay với hành tím, thì là, gừng, tiêu và dầu ô liu. Viên thành miếng dẹt rồi hấp 12–15 phút thay vì chiên ngập dầu.',
        benefit: 'Giữ độ dai ngọt tự nhiên, không ngấm dầu mỡ xấu hại mỡ máu.'
      },
      {
        title: 'Salad cá thu nướng xé phay & bưởi/táo',
        time: '15 phút',
        type: 'Salad',
        ingredients: ['120g cá thu nướng/hấp xé nhỏ', '1/2 quả táo xanh cắt sợi', 'Rau diếp, rau thơm', '1 thìa cà phê dầu ô liu', 'Nước cốt chanh, tiêu đen'],
        steps: 'Trộn nhẹ rau diếp, rau thơm, táo cắt sợi và cá thu. Rưới hỗn hợp dầu ô liu + chanh + tiêu đen trước khi thưởng thức.',
        benefit: 'Bữa tối nhẹ nhàng giúp không tích mỡ bụng hay nặng nội tạng.'
      },
      {
        title: 'Súp cá thu bí đỏ gừng ấm',
        time: '25 phút',
        type: 'Canh / Súp',
        ingredients: ['120g cá thu tách xương', '150g bí đỏ', '1 lát gừng', 'Hành lá, thì là, dầu ô liu'],
        steps: 'Nấu mềm bí đỏ với gừng rồi dằm nhuyễn vừa ăn. Cho cá thu băm nhỏ vào nấu chín 5 phút. Tắt bếp, rưới dầu ô liu và thì là.',
        benefit: 'Bí đỏ cung cấp beta-carotene và vị ngọt thanh tự nhiên không cần đường.'
      }
    ]
  },
  {
    id: 'uc-ga',
    name: 'Ức gà thả vườn',
    subtitle: 'Đạm nạc ít mỡ bão hòa, thay thế thịt đỏ & nội tạng',
    category: 'protein',
    dailyGroup: 'protein',
    image: 'images/uc-ga.jpg',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakSeasons: ['spring', 'summer', 'autumn', 'winter'],
    seasonLabel: 'Quanh năm (chọn gà sạch bỏ da)',
    tags: ['Ít mỡ bão hòa', 'Đạm sạch', 'Tốt cho mỡ máu'],
    corticoidSafe: 'Giúp duy trì khối cơ vốn dễ bị mất khi dùng corticoid kéo dài.',
    lipidNote: 'Loại bỏ hoàn toàn da gà giúp giữ mức cholesterol và mỡ bão hòa cực thấp.',
    pairing: 'Tỏi, tiêu đen, nghệ, gừng, hương thảo, sả, dầu ô liu.',
    summary: 'Thay vì thịt heo ba chỉ, thịt bò nhiều mỡ hay nội tạng gây tăng mỡ máu, ức gà bỏ da là lựa chọn đạm sạch rất dễ biến tấu trong bữa cơm Việt.',
    shoppingTip: 'Cắt miếng vừa ăn và ướp dầu ô liu cùng thảo mộc để thịt mềm ẩm, không bị khô xơ.',
    recipes: [
      {
        title: 'Ức gà áp chảo dầu ô liu tỏi & hương thảo',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['160g ức gà bỏ da thái dẹt', '2 tép tỏi đập dập', '1 nhánh hương thảo', '1 thìa cà phê dầu ô liu', 'Tiêu đen xay'],
        steps: 'Ướp gà với tiêu đen và 1/2 dầu ô liu. Áp chảo lửa vừa 3–4 phút mỗi mặt cùng tỏi và hương thảo đến khi chín mọng.',
        benefit: 'Hương thảo và tỏi giàu hợp chất chống oxy hóa, thay thế gia vị công nghiệp.'
      },
      {
        title: 'Ức gà luộc gừng sả xé phay rau thơm',
        time: '20 phút',
        type: 'Salad',
        ingredients: ['180g ức gà', '1 cây sả, 1 nhánh gừng', 'Hành tây ngâm chanh loãng', 'Rau răm, rau thơm, tiêu đen, chanh'],
        steps: 'Luộc chín ức gà cùng gừng sả rồi để nguội xé sợi. Trộn cùng hành tây, rau thơm, tiêu đen, nước cốt chanh và vài giọt dầu ô liu.',
        benefit: 'Món gỏi thanh mát, cắt hoàn toàn đường pha nước trộn gỏi thông thường.'
      },
      {
        title: 'Ức gà hấp nấm hương & gừng tươi',
        time: '20 phút',
        type: 'Món chính',
        ingredients: ['160g ức gà thái lát', '6 tai nấm hương tươi', '1 nhánh gừng thái sợi', '1 tép tỏi, tiêu đen', 'Dầu ô liu'],
        steps: 'Trộn nhẹ gà với nấm hương, gừng, tiêu và chút dầu ô liu. Hấp cách thủy 12 phút cho thịt chín mềm thấm hương nấm.',
        benefit: 'Nấm hương giúp tăng hương vị ngọt umami tự nhiên và hỗ trợ miễn dịch.'
      },
      {
        title: 'Ức gà xào bông cải xanh tỏi tiêu đen',
        time: '15 phút',
        type: 'Món chính',
        ingredients: ['150g ức gà thái miếng', '150g bông cải xanh', '2 tép tỏi băm', '1 thìa cà phê dầu ô liu', 'Tiêu đen, nước tương giảm muối'],
        steps: 'Trụng sơ bông cải xanh 2 phút. Phi thơm tỏi với dầu ô liu lửa nhỏ, đảo chín gà rồi cho bông cải và tiêu đen vào đảo nhanh 1 phút.',
        benefit: 'Bữa ăn hoàn chỉnh giàu đạm nạc + chất xơ + sulforaphane.'
      },
      {
        title: 'Ức gà nướng nghệ nhạt vị & sả băm',
        time: '22 phút',
        type: 'Món chính',
        ingredients: ['180g ức gà', '1 thìa cà phê nghệ tươi giã', '1 cây sả băm', '1 tép tỏi', '1 thìa cà phê dầu ô liu, tiêu đen'],
        steps: 'Ướp gà 15 phút với hỗn hợp nghệ, sả, tỏi, tiêu đen và dầu ô liu. Nướng nồi chiên không dầu 175°C khoảng 14 phút.',
        benefit: 'Thay thế món gà chiên giòn ngập dầu bằng món nướng vàng óng tự nhiên.'
      },
      {
        title: 'Canh rau ngót nấu ức gà băm thanh đạm',
        time: '15 phút',
        type: 'Canh / Súp',
        ingredients: ['100g ức gà băm', '1 bó rau ngót tuốt lá', '1 củ hành tím', 'Gừng, tiêu đen'],
        steps: 'Xào sơ ức gà băm với hành tím không dầu (hoặc 1/2 thìa dầu ô liu). Đổ nước nấu sôi, vò nhẹ rau ngót cho vào nấu 4 phút, rắc tiêu đen.',
        benefit: 'Canh mềm mát, giàu canxi thực vật và đạm dễ tiêu.'
      },
      {
        title: 'Súp ức gà xé bí xanh & gừng ấm',
        time: '20 phút',
        type: 'Canh / Súp',
        ingredients: ['120g ức gà chín xé', '200g bí xanh', 'Gừng sợi, hành lá', 'Tiêu đen xay'],
        steps: 'Nấu mềm bí xanh với nước luộc gà đã vớt bỏ váng mỡ. Cho gà xé và gừng sợi vào đun sôi lăn tăn rồi tắt bếp.',
        benefit: 'Hàm lượng natri & calo thấp, rất hợp cho bữa tối tránh tích nước.'
      },
      {
        title: 'Ức gà cuộn cải bó xôi hấp thảo mộc',
        time: '22 phút',
        type: 'Món chính',
        ingredients: ['160g ức gà lạng mỏng', '1 nắm cải bó xôi', '1 tép tỏi băm', 'Tiêu đen, dầu ô liu, chanh'],
        steps: 'Chần sơ cải bó xôi, cuộn gọn bên trong miếng ức gà đã ướp tỏi tiêu. Cố định bằng tăm và hấp 12–14 phút, rưới chút dầu ô liu khi cắt lát.',
        benefit: 'Đẹp mắt, bổ sung thêm sắt và folate từ rau xanh đậm.'
      },
      {
        title: 'Cháo gạo lứt ức gà xé hành gừng',
        time: '25 phút',
        type: 'Bữa sáng',
        ingredients: ['50g gạo lứt nấu nhừ', '80g ức gà xé', 'Gừng sợi, hành lá, ngò rí', 'Tiêu đen, dầu ô liu'],
        steps: 'Nấu mềm cháo gạo lứt với nước luộc gà lọc mỡ. Thêm gà xé và gừng sợi khuấy đều, múc ra tô rắc hành ngò và 1/2 thìa dầu ô liu.',
        benefit: 'Bữa sáng ấm bụng, giải cảm nhẹ và no lâu hơn cháo trắng.'
      },
      {
        title: 'Ức gà trộn quả bơ & táo xanh kiểu salad',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['120g ức gà luộc/nướng thái hạt lựu', '1/4 quả bơ chín', '1/2 quả táo xanh', 'Cần tây băm, tiêu đen, sữa chua không đường'],
        steps: 'Dùng 1–2 thìa sữa chua không đường pha chanh và tiêu đen làm sốt béo nhẹ thay mayonnaise. Trộn đều cùng gà, bơ, táo và cần tây.',
        benefit: 'Cắt giảm chất béo bão hòa từ sốt mayonnaise công nghiệp.'
      }
    ]
  },
  {
    id: 'qua-bo',
    name: 'Quả bơ',
    subtitle: 'Chất béo không bão hòa đơn dịu nhẹ cho tim & khớp',
    category: 'fats-spices',
    dailyGroup: 'greens',
    image: 'https://images.unsplash.com/photo-1601039641847-7857b994d704?auto=format&fit=crop&w=900&q=80',
    seasons: ['summer', 'autumn', 'spring', 'winter'],
    peakSeasons: ['summer', 'autumn'],
    seasonLabel: 'Rộ nhất Hè – Thu (Tây Nguyên)',
    tags: ['Chất béo tốt', 'Vitamin E', 'Không đường'],
    corticoidSafe: 'Gần như không đường, giàu chất xơ giúp giảm thèm ngọt khi dùng corticoid.',
    lipidNote: 'Giúp hạ LDL-C xấu và tăng HDL-C tốt khi dùng thay bơ động vật/kem béo.',
    pairing: 'Dầu ô liu, chanh, tiêu đen, tỏi, bánh mì nguyên cám, cá hồi, ức gà.',
    summary: 'Bơ là loại trái cây đặc biệt giàu chất béo tốt (axit oleic giống dầu ô liu), vitamin E và chất xơ. Lưu ý dùng khẩu phần vừa phải (1/4 đến 1/2 quả/lần) và không thêm sữa đặc có đường!',
    shoppingTip: 'Chọn bơ sáp già vỏ sẫm nhẹ, cầm nặng tay. Bảo quản nơi thoáng mát cho chín tự nhiên.',
    recipes: [
      {
        title: 'Bơ dằm dầu ô liu chanh & tiêu đen trên bánh nguyên cám',
        time: '5 phút',
        type: 'Bữa sáng',
        ingredients: ['1/4 quả bơ chín', '1 lát bánh mì nguyên cám nướng giòn', '1/2 thìa cà phê dầu ô liu', 'Vài giọt chanh, tiêu đen xay'],
        steps: 'Dằm nhuyễn bơ với nước cốt chanh và tiêu đen. Phết lên bánh mì nguyên cám nướng và rưới dầu ô liu.',
        benefit: 'Thay thế bơ thực vật hoặc sữa đặc đường bằng chất béo chuẩn Địa Trung Hải.'
      },
      {
        title: 'Sinh tố bơ sữa chua không đường (không sữa đặc)',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1/4 quả bơ chín', '1 hũ sữa chua không đường', '100ml sữa tươi không đường (bổ sung D & Canxi)', 'Đá viên, vài lá bạc hà'],
        steps: 'Xay mịn bơ, sữa chua không đường, sữa tươi không đường và đá. Thưởng thức ngay, hoàn toàn không thêm đường hay sữa đặc.',
        benefit: 'Giữ trọn vitamin D, canxi và chất béo tốt mà không làm tăng đường huyết.'
      },
      {
        title: 'Salad bơ, cá hồi & dưa leo thảo mộc',
        time: '12 phút',
        type: 'Salad',
        ingredients: ['1/3 quả bơ chín', '100g cá hồi áp chảo', '1/2 quả dưa leo', 'Thì là, chanh, dầu ô liu, tiêu đen'],
        steps: 'Cắt miếng vừa ăn bơ, cá hồi và dưa leo. Rưới hỗn hợp dầu ô liu, nước cốt chanh, thì là và tiêu đen.',
        benefit: 'Cung cấp dồi dào Omega-3 và vitamin E tốt cho làn da nhạy cảm.'
      },
      {
        title: 'Trứng luộc kẹp bơ nghiền & hành tỏi phi nhẹ',
        time: '10 phút',
        type: 'Bữa sáng',
        ingredients: ['1 quả trứng luộc lòng đào/chín', '1/4 quả bơ', '1/2 tép tỏi băm nhỏ', 'Tiêu đen, rau ngò rí'],
        steps: 'Cắt đôi trứng luộc, nghiền bơ với tiêu đen và chút tỏi. Xếp bơ lên mặt trứng và trang trí ngò rí.',
        benefit: 'No lâu suốt buổi sáng nhờ đạm sạch + chất béo lành mạnh.'
      },
      {
        title: 'Sốt guacamole kiểu Việt (bơ, cà chua, ngò, chanh)',
        time: '8 phút',
        type: 'Sốt / Ướp',
        ingredients: ['1/2 quả bơ chín', '1/2 quả cà chua bỏ hạt thái lựu', 'Hành tím, ngò rí', 'Nước cốt chanh, tiêu đen, chút muối nhạt'],
        steps: 'Dằm thô bơ, trộn nhẹ với cà chua, hành tím, ngò rí, chanh và tiêu đen. Dùng ăn kèm ức gà nướng hoặc rau củ hấp.',
        benefit: 'Sốt chấm tươi hoàn toàn không chứa chất béo chuyển hóa hay đường.'
      },
      {
        title: 'Bơ trộn táo xanh, ổi & sữa chua không đường',
        time: '7 phút',
        type: 'Bữa phụ',
        ingredients: ['1/4 quả bơ', '1/2 quả táo xanh', '1/2 quả ổi bỏ hạt', '2 thìa sữa chua không đường', 'Bạc hà'],
        steps: 'Cắt hạt lựu bơ, táo và ổi. Trộn nhẹ cùng sữa chua không đường và vài lá bạc hà xé nhỏ.',
        benefit: 'Vitamin C từ ổi và táo kết hợp chất béo tốt từ bơ giúp tăng hấp thu dưỡng chất.'
      },
      {
        title: 'Cơm gạo lứt cá thu áp chảo & bơ cắt lát',
        time: '18 phút',
        type: 'Món chính',
        ingredients: ['1/2 chén cơm gạo lứt', '120g cá thu áp chảo', '1/4 quả bơ chín', 'Rau cải xanh hấp, tiêu đen'],
        steps: 'Bày cơm gạo lứt, cá thu, bơ lát và cải xanh vào tô. Rắc tiêu đen và thêm vài giọt chanh trước khi ăn.',
        benefit: 'Cân bằng hoàn hảo nhóm chất béo tốt, đạm biển và tinh bột chậm.'
      },
      {
        title: 'Súp lạnh bơ dưa leo & bạc hà dịu nhiệt',
        time: '10 phút',
        type: 'Canh / Súp',
        ingredients: ['1/3 quả bơ', '1 quả dưa leo bỏ hạt', '1/2 hũ sữa chua không đường', 'Nước cốt chanh, lá bạc hà, tiêu đen'],
        steps: 'Xay nhuyễn tất cả nguyên liệu với chút nước lạnh cho đến khi sánh mịn. Ăn mát vào những ngày hè nắng nóng.',
        benefit: 'Làm dịu cơ thể mùa nóng mà không cần đường đá giải khát.'
      },
      {
        title: 'Bơ nhồi ức gà xé sữa chua cần tây',
        time: '12 phút',
        type: 'Bữa phụ',
        ingredients: ['1/2 quả bơ bỏ hạt (giữ vỏ)', '70g ức gà luộc xé nhỏ', '1 nhánh cần tây thái nhỏ', '1 thìa sữa chua không đường, tiêu đen'],
        steps: 'Trộn ức gà, cần tây, sữa chua không đường và tiêu đen rồi múc đầy vào lòng quả bơ.',
        benefit: 'Giàu đạm và chất béo tốt, cực kỳ tiện lợi cho bữa chiều không tinh bột.'
      },
      {
        title: 'Sinh tố xanh bơ – cải bó xôi – lê (không đường)',
        time: '5 phút',
        type: 'Đồ uống',
        ingredients: ['1/4 quả bơ', '1 nắm cải bó xôi rửa sạch', '1/2 quả lê ngọt tự nhiên', '150ml nước lọc lạnh hoặc sữa hạt không đường'],
        steps: 'Xay nhuyễn cải bó xôi với nước trước, sau đó thêm bơ và lê xay mịn.',
        benefit: 'Kết hợp rau xanh đậm + chất béo bơ giúp cơ thể hấp thu tốt vitamin tan trong dầu.'
      }
    ]
  },
  {
    id: 'dau-oliu-gia-vi',
    name: 'Dầu ô liu & Gia vị tự nhiên',
    subtitle: 'Gừng, tỏi, tiêu đen, nghệ & thảo mộc kháng viêm',
    category: 'fats-spices',
    dailyGroup: 'greens',
    image: 'https://images.unsplash.com/photo-1765118527220-da9c7a560b13?auto=format&fit=crop&w=900&q=80',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakSeasons: ['winter', 'autumn'],
    seasonLabel: 'Quanh năm (gia vị ấm nổi bật mùa lạnh)',
    tags: ['Dầu ô liu', 'Gừng tỏi nghệ', 'Thay muối & đường'],
    corticoidSafe: 'Tạo hương vị đậm đà tự nhiên để cắt giảm muối, hạt nêm và đường.',
    lipidNote: 'Axit oleic trong dầu ô liu Extra Virgin giúp cải thiện mỡ máu xấu.',
    pairing: 'Dùng để trộn salad, ướp cá hồi, cá thu, ức gà, rưới rau hấp/luộc.',
    summary: 'Bí quyết giữ chế độ ăn chống viêm bền vững nằm ở cách nêm nếm: dùng dầu ô liu siêu nguyên chất (rưới sau khi nấu hoặc áp chảo lửa nhỏ) cùng gừng, tỏi, tiêu đen, nghệ và thảo mộc tươi.',
    shoppingTip: 'Mua dầu ô liu Extra Virgin đựng trong chai thủy tinh sẫm màu, bảo quản nơi mát tránh nắng để không mất polyphenol.',
    recipes: [
      {
        title: 'Sốt trộn salad dầu ô liu chanh tỏi tiêu đen',
        time: '3 phút',
        type: 'Sốt / Ướp',
        ingredients: ['2 thìa canh dầu ô liu Extra Virgin', '1 thìa canh nước cốt chanh', '1/2 tép tỏi băm nhuyễn', '1/4 thìa cà phê tiêu đen xay'],
        steps: 'Cho tất cả vào lọ thủy tinh nhỏ, đậy nắp lắc mạnh 15 giây đến khi nhũ hóa mịn. Dùng rưới rau xanh đậm, bông cải hoặc salad cá.',
        benefit: 'Thay thế hoàn toàn sốt dầu giấm/mayonnaise đóng chai nhiều đường và muối.'
      },
      {
        title: 'Dầu ô liu ngâm tỏi & thảo mộc hương thảo (dùng nhanh)',
        time: '10 phút',
        type: 'Sốt / Ướp',
        ingredients: ['50ml dầu ô liu', '2 tép tỏi đập dập', '2 nhánh hương thảo hoặc húng quế khô', 'Vài hạt tiêu đen'],
        steps: 'Làm ấm nhẹ dầu ô liu với tỏi và thảo mộc (không để sôi khói) trong 5 phút rồi tắt bếp để nguội, dùng trong 2–3 ngày (bảo quản lạnh) để rưới rau hấp/bánh nguyên cám.',
        benefit: 'Hương thơm dịu giúp món rau luộc nhạt trở nên ngon miệng hơn.'
      },
      {
        title: 'Trà gừng nghệ tiêu đen ấm bụng (không đường)',
        time: '10 phút',
        type: 'Đồ uống',
        ingredients: ['3 lát gừng tươi', '2 lát nghệ tươi (hoặc 1/3 thìa bột nghệ)', '1 nhúm nhỏ tiêu đen xay', '250ml nước nóng', 'Vài giọt chanh tươi'],
        steps: 'Hãm gừng, nghệ và tiêu đen với nước nóng trong 7–8 phút. Vắt vài giọt chanh khi nước nguội bớt ấm.',
        benefit: 'Piperine trong tiêu đen giúp tăng hấp thu curcumin từ nghệ, ấm khớp ngày lạnh.'
      },
      {
        title: 'Sốt ướp cá & gà gừng tỏi sả nghệ',
        time: '5 phút',
        type: 'Sốt / Ướp',
        ingredients: ['1 củ nghệ nhỏ', '1 nhánh gừng', '2 tép tỏi', '1 cây sả băm', '1 thìa canh dầu ô liu, tiêu đen'],
        steps: 'Giã nhuyễn nghệ, gừng, tỏi và sả rồi trộn cùng dầu ô liu và tiêu đen. Dùng ướp cá thu, cá hồi hoặc ức gà 15 phút trước khi hấp/nướng.',
        benefit: 'Tạo màu đẹp và mùi thơm nức mà không cần nước màu, đường hay bột nêm.'
      },
      {
        title: 'Sốt chấm xanh thảo mộc kiểu Việt (giảm muối)',
        time: '5 phút',
        type: 'Sốt / Ướp',
        ingredients: ['1 nắm rau mùi/thì là', '1 nhánh hành lá', '1/2 tép tỏi', '1 thìa canh dầu ô liu', 'Nước cốt chanh, tiêu đen'],
        steps: 'Băm thật nhuyễn thảo mộc, hành và tỏi. Trộn cùng dầu ô liu, nước cốt chanh và tiêu đen để chấm cá hấp hoặc rau củ luộc.',
        benefit: 'Cắt giảm đáng kể lượng nước mắm/muối tiêu ăn kèm mỗi bữa.'
      },
      {
        title: 'Sữa nghệ vàng không đường (Golden Milk nhẹ)',
        time: '8 phút',
        type: 'Đồ uống',
        ingredients: ['200ml sữa tươi hoặc sữa hạt không đường (bổ sung D & Canxi)', '1/3 thìa bột nghệ', '2 lát gừng nhỏ', '1 nhúm tiêu đen & bột quế'],
        steps: 'Đun ấm nhẹ (không sôi bùng) sữa cùng nghệ, gừng, tiêu đen và quế khoảng 5 phút. Lọc bỏ xác gừng rồi uống ấm buổi tối.',
        benefit: 'Bổ sung canxi/vitamin D kèm hoạt chất kháng viêm dịu nhẹ, không đường.'
      },
      {
        title: 'Hỗn hợp rau củ luộc rưới dầu ô liu & tỏi phi nhẹ',
        time: '12 phút',
        type: 'Món chính',
        ingredients: ['250g rau củ theo mùa (bông cải, cà rốt, đậu que)', '1 thìa canh dầu ô liu', '2 tép tỏi thái lát', 'Tiêu đen xay'],
        steps: 'Luộc hoặc hấp rau củ chín giòn, vớt ra đĩa. Đun lửa rất nhỏ dầu ô liu với tỏi lát vừa thơm rồi rưới lên rau cùng tiêu đen.',
        benefit: 'Chất béo tốt giúp hấp thu vitamin A, D, E, K trong rau củ hiệu quả hơn.'
      },
      {
        title: 'Sốt cà chua tươi húng quế dầu ô liu (không đường)',
        time: '15 phút',
        type: 'Sốt / Ướp',
        ingredients: ['3 quả cà chua chín', '1 thìa canh dầu ô liu', '2 tép tỏi băm', '1 nắm lá húng quế tươi', 'Tiêu đen'],
        steps: 'Xào thơm tỏi với dầu ô liu lửa nhỏ, thêm cà chua băm nấu sệt 10 phút. Tắt bếp cho húng quế cắt nhỏ và tiêu đen vào. Dùng cho đậu phụ, cá hoặc ức gà.',
        benefit: 'Hương húng quế tươi làm dịu vị chua của cà chua mà không cần nêm đường.'
      },
      {
        title: 'Nước ngâm chân/uống ấm sả gừng chanh thanh nhẹ',
        time: '10 phút',
        type: 'Đồ uống',
        ingredients: ['1 cây sả đập dập', '4 lát gừng tươi', '300ml nước sôi', '1 lát chanh tươi'],
        steps: 'Đun sôi sả và gừng trong nước lọc khoảng 5 phút rồi ủ ấm, khi uống cho lát chanh vào (không đường).',
        benefit: 'Thức uống không calo giúp giảm cảm giác thèm nước ngọt hằng ngày.'
      },
      {
        title: 'Bột gia vị thảo mộc & tiêu đen rắc cơm/cá',
        time: '5 phút',
        type: 'Sốt / Ướp',
        ingredients: ['1 thìa cà phê tiêu đen rang xay', '1 thìa cà phê lá oregano hoặc thì là khô', '1/2 thìa cà phê bột tỏi', '1/2 thìa cà phê bột nghệ'],
        steps: 'Trộn đều tất cả gia vị khô, đựng trong hũ kín để rắc trực tiếp lên khoai lang luộc, trứng luộc, ức gà hoặc cá hấp.',
        benefit: 'Gia vị rắc bàn ăn giúp món nhạt vẫn hấp dẫn, hạn chế thói quen chan nước mắm.'
      }
    ]
  }
];
