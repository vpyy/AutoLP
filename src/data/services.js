/**
 * Data file for all 8 service tabs.
 * Edit descriptions, products, prices and images here.
 * Do NOT hard-code this content in components.
 */

export const SERVICE_TABS = [
  {
    id: 'phim-cach-nhiet',
    slug: 'phim-cach-nhiet',
    label: 'Phim Cách Nhiệt',
    labelEn: 'Window Film',
    description: 'Giải pháp bảo vệ nội thất và giảm nhiệt độ trong xe hiệu quả với các dòng phim hàng đầu thế giới.',
    bannerImage: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1400&q=80',
    intro: `Phim cách nhiệt là một trong những hạng mục được khách hàng tin tưởng đầu tư sớm nhất khi nhận xe mới — và lý do hoàn toàn hợp lý. Với điều kiện thời tiết nắng nóng tại Việt Nam, nhiệt độ trong xe có thể lên đến 60–70°C nếu không có phim bảo vệ, gây hại trực tiếp cho da ghế, taplo và hệ thống điện tử nội thất.

Tại SaiGon AutoArt, chúng tôi chỉ sử dụng phim chính hãng có tem nhãn và chứng từ xuất xứ rõ ràng — khách hàng hoàn toàn có thể kiểm tra trước khi thi công. Thợ dán phim của chúng tôi được đào tạo bài bản, thi công trong không gian sạch, không bụi để đảm bảo không có bọt khí hay bụi kẹt dưới phim sau khi hoàn thiện.

Chúng tôi tư vấn thẳng thắn theo nhu cầu thực tế của từng khách — không đẩy sản phẩm đắt hơn khi sản phẩm phổ thông đã đủ đáp ứng. Toàn bộ chi phí được thống nhất trước khi bắt đầu, không phát sinh.`,
    benefits: [
      'Giảm đến 60% nhiệt lượng vào xe, nội thất mát hơn rõ rệt',
      'Chặn 99% tia UV gây phai màu da ghế và taplo',
      'Hạn chế chói lóa khi lái xe buổi sáng và chiều tối',
      'Bảo vệ hệ thống điện tử và nội thất khỏi nhiệt độ cao',
      'Phim chính hãng có tem, kiểm chứng được trước khi dán',
      'Thi công trong buồng sạch, không bụi, không bọt khí',
    ],
    target: 'Phù hợp cho tất cả các dòng xe, đặc biệt xe mới nhận hoặc xe chạy nhiều ban ngày. Nên dán sớm để bảo vệ nội thất từ đầu.',
    products: [
      {
        id: 'vkool-film',
        brand: 'V-KOOL',
        name: 'V-KOOL Premium Series',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        description: 'Phim V-KOOL sản xuất tại Mỹ với công nghệ magnetron sputtering — độ trong suốt cao, không gây mờ tầm nhìn ban đêm, cản nhiệt vượt trội. Dòng phim được nhiều hãng xe cao cấp khuyến nghị.',
        highlight: 'Thương hiệu hàng đầu thế giới',
      },
      {
        id: '3m-film',
        brand: '3M',
        name: '3M Automotive Film',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
        description: 'Phim 3M chính hãng với công nghệ nano ceramic tiên tiến — đa dạng mức độ cản nhiệt và tối sắc. Bảo hành chính hãng, có thể tra cứu serial online để xác thực xuất xứ.',
        highlight: 'Bảo hành chính hãng toàn quốc',
      },
      {
        id: 'other-film',
        brand: 'Các dòng khác',
        name: 'Solar Gard / LLumar',
        image: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        description: 'Solar Gard và LLumar là hai thương hiệu phim quốc tế được phân phối chính hãng tại Việt Nam. Chất lượng ổn định, giá cạnh tranh — lựa chọn tốt cho ngân sách trung bình.',
        highlight: 'Phù hợp nhiều ngân sách',
      },
    ],
    priceNote: 'Giá phụ thuộc vào dòng xe, loại phim và vị trí dán. Liên hệ để được báo giá chính xác — không phát sinh chi phí ngoài báo giá ban đầu.',
    brands: [
      {
        id: 'vkool',
        name: 'V-KOOL',
        description: 'Thương hiệu hàng đầu',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        imageAlt: 'V-KOOL phim cách nhiệt – ảnh minh họa',
      },
      {
        id: '3m',
        name: '3M',
        description: 'Bảo hành chính hãng',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
        imageAlt: '3M phim cách nhiệt – ảnh minh họa',
      },
      {
        id: 'solar-gard-llumar',
        name: 'Solar Gard / LLumar',
        description: 'Giá cạnh tranh',
        image: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        imageAlt: 'Solar Gard LLumar phim cách nhiệt – ảnh minh họa',
      },
    ],
    prices: [
      { item: 'V-KOOL VK40 – Kính lái', description: 'Phim cách nhiệt kính trước, tầm nhìn rõ, cản nhiệt cao', price: 'Liên hệ', brand: 'V-KOOL' },
      { item: 'V-KOOL VK40 – 4 kính hông', description: 'Dán 4 kính sườn, giảm nóng và chói hai bên', price: 'Liên hệ', brand: 'V-KOOL' },
      { item: 'V-KOOL VK40 – Full xe', description: 'Trọn gói kính lái + kính hông + kính hậu', price: 'Liên hệ', brand: 'V-KOOL' },
      { item: '3M Ceramic IR – Kính lái', description: 'Phim ceramic kính trước, cản tia UV và hồng ngoại', price: 'Liên hệ', brand: '3M' },
      { item: '3M Ceramic IR – Full xe', description: 'Trọn gói phim ceramic toàn bộ kính xe', price: 'Liên hệ', brand: '3M' },
      { item: 'Gói cơ bản (Solar Gard / LLumar)', description: 'Phương án tiết kiệm cho nhu cầu cản nhiệt cơ bản', price: 'Liên hệ', brand: 'Solar Gard / LLumar' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    ],
  },

  {
    id: 'ppf',
    slug: 'ppf',
    label: 'Dán PPF',
    labelEn: 'Paint Protection Film',
    description: 'Bảo vệ sơn xe toàn diện với màng PPF self-healing cao cấp — chống xước, chống đá bắn, giữ màu sơn gốc lâu dài.',
    bannerImage: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=1400&q=80',
    intro: `PPF (Paint Protection Film) là lớp màng bảo vệ trong suốt dán lên bề mặt sơn xe, bảo vệ khỏi xước xát, đá bắn, nhựa cây, phân chim và tia UV. Với công nghệ self-healing (tự phục hồi), các vết xước mờ tự biến mất khi gặp nhiệt — sơn xe luôn trong tình trạng như mới.

Dán PPF là khoản đầu tư bảo vệ tài sản thực sự — đặc biệt với xe mới, xe nhập hoặc xe có màu sơn khó sơn lại (đen bóng, trắng ngọc trai, xanh lá...). Chi phí dán PPF luôn thấp hơn nhiều so với chi phí sơn lại một mảng hoặc toàn xe khi sơn gốc bị hư.

Tại SaiGon AutoArt, PPF được thi công bằng phần mềm cắt CNC theo từng dòng xe — đảm bảo khớp chính xác từng góc cạnh, không cần cắt trực tiếp trên xe. Toàn bộ quá trình thi công được thực hiện trong không gian sạch, có kiểm tra chất lượng từng mảng trước khi hoàn thiện.`,
    benefits: [
      'Bảo vệ sơn gốc tối đa, giữ nguyên giá trị xe khi bán lại',
      'Tự phục hồi vết xước mờ khi gặp nhiệt (self-healing)',
      'Chống đá bắn, trầy xước từ đường và bãi đỗ xe',
      'Chống nhựa cây, phân chim, hóa chất nhẹ',
      'Cắt CNC theo từng dòng xe — không cắt dao trực tiếp trên sơn',
      'Thi công trong không gian sạch, kiểm tra từng mảng trước bàn giao',
    ],
    target: 'Phù hợp nhất cho xe mới, xe nhập khẩu, xe màu khó sơn lại. Nên dán trong vòng 1–3 tháng đầu khi sơn xe còn hoàn hảo.',
    products: [
      {
        id: 'vkool-ppf',
        brand: 'V-KOOL PPF',
        name: 'V-KOOL Self-Healing PPF',
        image: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=600&q=75',
        description: 'PPF V-KOOL với lớp top coat self-healing tiên tiến — trong suốt tuyệt đối, không ố vàng theo thời gian. Độ dày 8 mil, bảo hành 10 năm chống bong tróc, vàng và mờ đục.',
        highlight: 'Bảo hành 10 năm',
      },
      {
        id: '3m-ppf',
        brand: '3M PPF',
        name: '3M Scotchgard Pro Series',
        image: 'https://images.unsplash.com/photo-1617469955236-c6b5eb5de5e1?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1617469955236-c6b5eb5de5e1?w=600&q=75',
        description: 'Dòng PPF cao cấp nhất từ 3M — độ dày 8 mil, khả năng bảo vệ vượt trội, lớp adhesive không để lại vết khi tháo đúng quy trình. Tiêu chuẩn được nhiều hãng xe luxury khuyến nghị.',
        highlight: 'Tiêu chuẩn xe cao cấp',
      },
      {
        id: 'protec-ppf',
        brand: 'Protec',
        name: 'Protec PPF Series',
        image: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        description: 'Giải pháp PPF chất lượng tốt với mức giá hợp lý hơn — phù hợp cho xe phổ thông cần bảo vệ những vị trí xung yếu như nắp ca-pô, cản trước và chắn bùn.',
        highlight: 'Giá trị tối ưu',
      },
    ],
    priceNote: 'Giá PPF tính theo diện tích và vị trí dán. Có thể dán từng phần hoặc toàn xe theo ngân sách. Báo giá chi tiết sau khi kiểm tra xe thực tế — không phát sinh thêm.',
    brands: [
      {
        id: 'vkool-ppf',
        name: 'V-KOOL PPF',
        description: 'Bảo hành 10 năm',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        imageAlt: 'V-KOOL PPF – ảnh minh họa',
      },
      {
        id: '3m-ppf',
        name: '3M Scotchgard',
        description: 'Tiêu chuẩn xe cao cấp',
        image: 'https://images.unsplash.com/photo-1617469955236-c6b5eb5de5e1?w=600&q=75',
        imageAlt: '3M Scotchgard PPF – ảnh minh họa',
      },
      {
        id: 'protec-ppf',
        name: 'Protec',
        description: 'Giá trị tối ưu',
        image: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        imageAlt: 'Protec PPF – ảnh minh họa',
      },
    ],
    prices: [
      { item: 'PPF – Nắp ca-pô', description: 'Dán PPF bảo vệ bề mặt nắp ca-pô', price: 'Liên hệ', brand: 'V-KOOL PPF' },
      { item: 'PPF – Nắp ca-pô + 2 chắn bùn trước', description: 'Bảo vệ vùng mặt trước thường bị đá bắn', price: 'Liên hệ', brand: 'V-KOOL PPF' },
      { item: 'PPF – Full mũi xe (cản + nắp + chắn bùn)', description: 'Cản trước, nắp ca-pô và 2 chắn bùn trước', price: 'Liên hệ', brand: '3M Scotchgard' },
      { item: 'PPF – Full xe toàn thân', description: 'Dán PPF toàn bộ thân xe, bảo vệ sơn tối đa', price: 'Liên hệ', brand: '3M Scotchgard' },
      { item: 'PPF – Full xe + phủ Ceramic Coating', description: 'PPF toàn xe kèm lớp phủ Ceramic bóng bền', price: 'Liên hệ', brand: 'Protec' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=800&q=80',
      'https://images.unsplash.com/photo-1617469955236-c6b5eb5de5e1?w=800&q=80',
    ],
  },

  {
    id: 'wrap',
    slug: 'wrap',
    label: 'Wrap Đổi Màu',
    labelEn: 'Color Change Wrap',
    description: 'Thay đổi diện mạo xe hoàn toàn với decal đổi màu cao cấp — đa dạng bề mặt, giữ nguyên sơn gốc, có thể hoàn nguyên.',
    bannerImage: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1400&q=80',
    intro: `Wrap đổi màu cho phép thay đổi hoàn toàn diện mạo xe mà không cần sơn lại — sơn gốc được giữ nguyên 100% bên dưới. Đây là giải pháp được nhiều chủ xe lựa chọn khi muốn cá nhân hóa xe, thay đổi phong cách hoặc đơn giản là chán màu cũ mà không muốn mất đi màu sơn gốc.

Chất lượng wrap phụ thuộc rất lớn vào tay nghề thợ thi công — một bộ wrap đẹp cần đường cắt sạch, không bong mép, không nhăn tại các góc cạnh phức tạp. Thợ wrap tại SaiGon AutoArt được đào tạo chuyên sâu và thực hành trên nhiều dòng xe khác nhau trước khi nhận xe khách.

Trước khi thi công, chúng tôi làm sạch toàn bộ bề mặt xe, kiểm tra kỹ các mảng sơn và tư vấn khách về màu sắc, bề mặt phù hợp với ánh sáng thực tế — không chỉ dựa vào mẫu catalog. Bạn được xem và chạm vào mẫu vật liệu thật trước khi quyết định.`,
    benefits: [
      'Thay đổi màu xe mà không xóa hay ảnh hưởng sơn gốc',
      'Hơn 500 màu sắc và bề mặt: matte, satin, gloss, chrome, camo',
      'Có thể hoàn nguyên về màu gốc khi cần',
      'Bảo vệ thêm lớp sơn bên dưới khỏi xước nhỏ hàng ngày',
      'Thợ thi công chuyên biệt, kinh nghiệm nhiều dòng xe',
      'Xem mẫu vật liệu thật trước khi quyết định — không mua mèo trong bao',
    ],
    target: 'Phù hợp cho chủ xe muốn thay đổi màu sắc, cá nhân hóa phong cách hoặc bảo vệ sơn gốc. Đặc biệt phổ biến với xe thể thao và xe SUV.',
    products: [
      {
        id: 'eckwrap',
        brand: 'Eckwrap',
        name: 'Eckwrap Premium Vinyl',
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=75',
        description: 'Decal cao cấp với lớp keo air-release — thi công sạch, không bong bóng, bền màu theo thời gian. Bộ sưu tập màu đa dạng, cập nhật liên tục theo xu hướng mới nhất.',
        highlight: 'Hơn 500 màu sắc',
      },
      {
        id: 'other-wrap',
        brand: 'Avery / Oracal / 3M Wrap',
        name: 'Avery Dennison & Oracal',
        image: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        description: 'Avery Dennison Supreme Wrapping Film và Oracal 970 — hai thương hiệu được các shop wrap chuyên nghiệp trên toàn thế giới tin dùng. Chính hãng, có tem xác thực, bảo hành rõ ràng.',
        highlight: 'Chính hãng quốc tế',
      },
    ],
    priceNote: 'Giá wrap tính theo dòng xe và loại vật liệu. Liên hệ để xem bảng màu thực tế và nhận báo giá — không phát sinh chi phí ngoài cam kết.',
    brands: [
      {
        id: 'eckwrap',
        name: 'Eckwrap',
        description: 'Hơn 500 màu sắc',
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=75',
        imageAlt: 'Eckwrap vinyl wrap – ảnh minh họa',
      },
      {
        id: 'avery-oracal',
        name: 'Avery & Oracal',
        description: 'Chính hãng quốc tế',
        image: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        imageAlt: 'Avery Dennison Oracal wrap – ảnh minh họa',
      },
    ],
    prices: [
      { item: 'Wrap đổi màu – Xe 4 chỗ (Matte/Satin)', description: 'Decal đổi màu bề mặt nhám/bóng mờ cho xe 4 chỗ', price: 'Liên hệ', brand: 'Eckwrap' },
      { item: 'Wrap đổi màu – Xe 7 chỗ / SUV', description: 'Decal đổi màu theo dòng xe 7 chỗ, SUV', price: 'Liên hệ', brand: 'Eckwrap' },
      { item: 'Wrap Chrome / Specialty', description: 'Bề mặt chrome, bóng gương hoặc hiệu ứng đặc biệt', price: 'Liên hệ', brand: 'Avery & Oracal' },
      { item: 'Wrap accent / một phần xe', description: 'Wrap điểm nhấn một phần thân xe, không cần full xe', price: 'Liên hệ', brand: 'Avery & Oracal' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
      'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=800&q=80',
    ],
  },

  {
    id: 'am-thanh',
    slug: 'am-thanh',
    label: 'Âm Thanh Ô Tô',
    labelEn: 'Car Audio',
    description: 'Nâng cấp hệ thống âm thanh xe với loa, subwoofer và ampli từ các thương hiệu hi-fi hàng đầu — thi công chuẩn, không ảnh hưởng điện gốc.',
    bannerImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80',
    intro: `Âm thanh ô tô là hạng mục đòi hỏi kỹ thuật cao và kinh nghiệm thực tế — một bộ loa tốt lắp đặt sai cách sẽ cho ra âm thanh tệ hơn loa gốc. Tại SaiGon AutoArt, chúng tôi không chỉ bán và lắp sản phẩm — chúng tôi tư vấn hệ thống phù hợp với không gian nội thất thực tế của từng xe, sở thích âm nhạc và ngân sách của từng khách hàng.

Toàn bộ công đoạn đấu nối điện đều sử dụng dây đúng tiết diện, cầu chì bảo vệ đúng vị trí và không cắt bỏ hay can thiệp không cần thiết vào hệ thống điện gốc của xe. Sau khi lắp đặt, kỹ thuật viên căn chỉnh (tune) hệ thống để âm thanh cân bằng và phù hợp với không gian cụ thể của xe — không phải lắp xong là xong.

Chúng tôi sử dụng thiết bị đo âm thanh thực tế để kiểm tra sau khi hoàn thiện, đảm bảo kết quả đúng với kỳ vọng trước khi bàn giao xe.`,
    benefits: [
      'Tư vấn hệ thống thực tế — không đẩy sản phẩm đắt hơn nhu cầu',
      'Đấu nối điện an toàn, không ảnh hưởng hệ thống điện gốc',
      'Căn chỉnh (tune) hệ thống sau lắp đặt, không lắp là xong',
      'Kiểm tra bằng thiết bị đo âm thanh trước bàn giao',
      'Đa dạng thương hiệu từ phổ thông đến hi-fi cao cấp',
      'Bảo hành sản phẩm và công lắp đặt rõ ràng',
    ],
    target: 'Phù hợp cho người yêu âm nhạc, xe có hệ thống âm thanh gốc yếu, hoặc muốn nâng cấp trải nghiệm giải trí trên xe.',
    products: [
      {
        id: 'speakers',
        brand: 'Loa',
        name: 'Loa Component / Coaxial',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
        description: 'Loa component và coaxial từ JL Audio, Focal, Alpine, Hertz, Morel — đa dạng mức giá, tư vấn chọn theo không gian xe và phong cách âm nhạc thực tế của khách.',
        highlight: 'Đa dạng thương hiệu',
      },
      {
        id: 'subwoofer',
        brand: 'Subwoofer & Ampli',
        name: 'Sub, Ampli & DSP',
        image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        description: 'Subwoofer và ampli JL Audio, Rockford Fosgate, Helix — bass mạnh mẽ, không ù. DSP (bộ xử lý tín hiệu số) giúp căn chỉnh âm thanh chính xác trong không gian cabin.',
        highlight: 'Bass chất, căn chỉnh chuẩn',
      },
    ],
    priceNote: 'Giá phụ thuộc vào thương hiệu, cấu hình hệ thống và công lắp đặt. Liên hệ để được tư vấn hệ thống phù hợp trước khi báo giá.',
    prices: [
      { item: 'Nâng cấp loa cơ bản (thay loa 4 cánh cửa)', price: 'Liên hệ' },
      { item: 'Hệ thống loa component hi-fi', price: 'Liên hệ' },
      { item: 'Thêm subwoofer + ampli', price: 'Liên hệ' },
      { item: 'Hệ thống hi-fi đầy đủ (loa + sub + ampli + DSP)', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
  },

  {
    id: 'noi-that',
    slug: 'noi-that',
    label: 'Nội Thất & Cách Âm',
    labelEn: 'Interior',
    description: 'Nâng cấp không gian cabin với sàn Limousine, ghế da cao cấp và đổi màu toàn bộ nội thất — thi công thủ công tỉ mỉ theo từng xe.',
    bannerImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80',
    intro: `Nội thất là không gian bạn tiếp xúc trực tiếp mỗi ngày — và chất lượng thi công nội thất thể hiện rõ nhất qua những chi tiết nhỏ: đường chỉ may thẳng hay lệch, da bọc có căng đều hay nhăn tại góc, thảm sàn có khớp chuẩn hay bị nhô lên ở mép.

Tại SaiGon AutoArt, mỗi hạng mục nội thất đều được thực hiện thủ công bởi thợ có kinh nghiệm — không dùng súng bắn keo ẩu, không bỏ qua công đoạn căn chỉnh. Trước khi bọc ghế da, chúng tôi kiểm tra kỹ hệ thống sưởi, massage và điều chỉnh điện của ghế để đảm bảo giữ nguyên toàn bộ tính năng gốc sau khi bọc xong.

Bạn được chọn mẫu da, màu chỉ và kiểu dáng đường may trực tiếp từ bảng mẫu — không mua theo catalog rồi nhận kết quả khác với kỳ vọng. Chúng tôi chụp ảnh tiến độ và gửi cho khách trong quá trình thi công để bạn theo dõi mà không cần có mặt tại xưởng.`,
    benefits: [
      'Thợ thủ công lành nghề, kiểm tra từng đường chỉ trước bàn giao',
      'Giữ nguyên 100% tính năng gốc của ghế (sưởi, massage, điều chỉnh)',
      'Chọn mẫu da và màu chỉ từ bảng mẫu thật — không mua theo catalog',
      'Chụp ảnh tiến độ gửi khách trong quá trình thi công',
      'Thảm sàn Limousine cắt CNC khớp từng xe, không phải thảm generic',
      'Bảo hành đường chỉ, lớp bọc và độ bám chắc theo thời gian cam kết',
    ],
    target: 'Phù hợp cho xe gia đình muốn nâng cấp tiện nghi, xe kinh doanh cần tạo ấn tượng, hoặc xe cá nhân muốn cá nhân hóa không gian cabin.',
    products: [
      {
        id: 'san-limousine',
        brand: 'Sàn Limousine',
        name: 'Thảm sàn Limousine 6D/5D',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=75',
        description: 'Thảm sàn Limousine cắt CNC theo đúng từng dòng xe — lớp đệm dày 3–5cm, cách âm tốt, dễ vệ sinh và sang trọng hơn thảm gốc nhiều lần. Không phải thảm cắt tay kiểu generic.',
        highlight: 'Cắt CNC theo từng xe',
      },
      {
        id: 'ghe-da',
        brand: 'Ghế Da',
        name: 'Bọc ghế da cao cấp',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
        description: 'Da Nappa, da PU cao cấp hoặc Alcantara — may đo tay, khớp từng contour của ghế. Giữ nguyên hệ thống sưởi, massage và airbag. Đường chỉ theo yêu cầu: thẳng, kim cương hoặc tùy chỉnh.',
        highlight: 'May đo tay, giữ tính năng gốc',
      },
      {
        id: 'doi-mau-nt',
        brand: 'Đổi màu nội thất',
        name: 'Trần, cột, taplo, cánh cửa',
        image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        description: 'Bọc lại trần xe, cột A/B/C, taplo và cánh cửa theo màu và vật liệu khách chọn. Mỗi mảng đều được vệ sinh và xử lý bề mặt trước khi bọc để vật liệu bám chắc, không bong sau thời gian sử dụng.',
        highlight: 'Xử lý bề mặt trước khi bọc',
      },
    ],
    priceNote: 'Giá nội thất phụ thuộc vào xe, vật liệu và hạng mục. Liên hệ để xem mẫu thật và nhận báo giá chi tiết — tất cả được thống nhất trước khi bắt tay thi công.',
    prices: [
      { item: 'Thảm sàn Limousine (bộ đầy đủ)', price: 'Liên hệ' },
      { item: 'Bọc ghế da – 2 ghế trước', price: 'Liên hệ' },
      { item: 'Bọc ghế da – Full xe 5 chỗ', price: 'Liên hệ' },
      { item: 'Bọc ghế da – Full xe 7 chỗ', price: 'Liên hệ' },
      { item: 'Đổi màu trần + cột', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=800&q=80',
    ],
  },

  {
    id: 'ngoai-that',
    slug: 'ngoai-that',
    label: 'Ngoại Thất & Khung Gầm',
    labelEn: 'Exterior & Chassis',
    description: 'Nâng cấp ngoại thất và khung gầm với thanh giằng, phuộc nâng cấp và body kit — tư vấn kỹ thuật chuyên sâu, thi công đúng tiêu chuẩn.',
    bannerImage: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1400&q=80',
    intro: `Nâng cấp ngoại thất và khung gầm không chỉ là thay đổi thẩm mỹ — một số hạng mục ảnh hưởng trực tiếp đến an toàn và khả năng vận hành của xe. Chính vì vậy, chúng tôi không thi công theo kiểu "khách yêu cầu gì làm nấy" mà luôn tư vấn kỹ về tính phù hợp với từng dòng xe và mục đích sử dụng thực tế.

Với phuộc nâng cấp, chúng tôi kiểm tra độ mòn của phuộc gốc, tư vấn loại phuộc phù hợp (nâng cứng, coilover điều chỉnh, hay chỉ cần thay lò xo) và cân bằng thước lái (wheel alignment) sau khi lắp đặt — đây là bước thường bị bỏ qua nhưng bắt buộc để xe chạy thẳng và không ăn lốp lệch.

Với body kit và mâm xe, chúng tôi kiểm tra khả năng lắp vừa của từng bộ phận trên xe thực tế trước khi khách chốt đơn — tránh tình trạng mua về không lắp được hoặc phải chỉnh sửa thêm phát sinh chi phí.`,
    benefits: [
      'Tư vấn kỹ thuật trung thực — không lắp những gì không phù hợp với xe',
      'Cân bằng thước lái (wheel alignment) sau khi thay phuộc — bắt buộc, không bỏ qua',
      'Kiểm tra khả năng fit của body kit trên xe thực tế trước khi chốt',
      'Sản phẩm chính hãng từ thương hiệu uy tín, có xuất xứ rõ ràng',
      'Thợ có kinh nghiệm thực tế với nhiều dòng xe khác nhau',
      'Bảo hành công lắp đặt, hỗ trợ điều chỉnh sau bàn giao',
    ],
    target: 'Phù hợp cho người yêu thích lái xe thể thao, muốn nâng cao khả năng vận hành hoặc thay đổi diện mạo theo phong cách riêng.',
    products: [
      {
        id: 'thanh-giong',
        brand: 'Thanh Giằng',
        name: 'Thanh giằng tháp phuộc',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        description: 'Thanh giằng tháp phuộc trước/sau giúp tăng độ cứng khung xe, giảm biến dạng thân xe khi vào cua — cải thiện phản hồi lái rõ rệt, đặc biệt trên xe sedan và hatchback cầu trước.',
        highlight: 'Cải thiện phản hồi lái',
      },
      {
        id: 'phuoc',
        brand: 'Phuộc',
        name: 'Phuộc nâng cấp / Coilover',
        image: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        description: 'Phuộc độ từ Bilstein, KW, BC Racing và các thương hiệu uy tín. Coilover cho phép chỉnh độ cao và độ cứng linh hoạt. Luôn kèm cân bằng thước lái sau lắp đặt.',
        highlight: 'Kèm wheel alignment',
      },
      {
        id: 'ngoai-that-sp',
        brand: 'Body Kit & Mâm Xe',
        name: 'Body Kit, Spoiler, Mâm',
        image: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        description: 'Body kit thể thao, cánh gió spoiler và mâm xe forged/cast từ BBS, Rays, Work, Enkei. Kiểm tra fit thực tế trên xe trước khi chốt đơn — không để khách mua hàng rồi phát sinh chi phí chỉnh sửa.',
        highlight: 'Kiểm tra fit trước khi chốt',
      },
    ],
    priceNote: 'Giá phụ thuộc vào hạng mục và thương hiệu sản phẩm. Liên hệ để được tư vấn kỹ thuật và báo giá bao gồm cả công lắp đặt.',
    prices: [
      { item: 'Lắp thanh giằng tháp phuộc trước', price: 'Liên hệ' },
      { item: 'Lắp bộ phuộc nâng cấp (4 cái + alignment)', price: 'Liên hệ' },
      { item: 'Lắp bộ coilover + chỉnh thước lái', price: 'Liên hệ' },
      { item: 'Lắp body kit (công lắp)', price: 'Liên hệ' },
      { item: 'Thay mâm xe (4 cái, không tính mâm)', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    ],
  },

  {
    id: 'man-hinh',
    slug: 'man-hinh',
    label: 'Phụ kiện & Thiết Bị',
    labelEn: 'Screen & Devices',
    description: 'Nâng cấp màn hình Android, camera hành trình và Android Box — lắp đặt chính xác, không ảnh hưởng điện gốc, bảo hành rõ ràng.',
    bannerImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=80',
    intro: `Màn hình và thiết bị công nghệ trên xe là hạng mục có nhiều lựa chọn trên thị trường — từ hàng Trung Quốc giá rẻ đến các thương hiệu chính hãng với bảo hành đầy đủ. Khác biệt lớn nhất không chỉ nằm ở chất lượng sản phẩm mà còn ở chất lượng lắp đặt: đấu dây sai có thể làm cháy cầu chì, mất tính năng an toàn xe hoặc gây lỗi hệ thống CAN bus trên xe hiện đại.

Tại SaiGon AutoArt, chúng tôi chỉ sử dụng thiết bị được thiết kế riêng cho từng dòng xe — không dùng adapter chung chung. Mỗi kết nối đều được kiểm tra chức năng đầy đủ sau lắp đặt: tín hiệu lùi xe, cảm biến đỗ xe, kết nối điều hướng vô lăng, âm lượng đúng nguồn.

Với camera hành trình, chúng tôi đi dây ẩn hoàn toàn trong trần xe và cột — không để dây lộ ra ngoài, không dán băng dính lên kính lái. Kết quả trông như xe xuất xưởng từ nhà máy với camera tích hợp sẵn.`,
    benefits: [
      'Thiết bị thiết kế riêng từng dòng xe — không dùng adapter chung',
      'Kiểm tra đầy đủ tất cả chức năng sau lắp đặt trước khi bàn giao',
      'Dây điện đi ẩn trong trần và cột — không có dây lộ, không dán băng dính',
      'Giữ nguyên tính năng an toàn gốc: airbag, ABS, cảnh báo làn đường',
      'Hỗ trợ cài đặt và hướng dẫn sử dụng tại chỗ',
      'Bảo hành sản phẩm và công lắp đặt, hỗ trợ từ xa nếu có lỗi phần mềm',
    ],
    target: 'Phù hợp cho xe chưa có màn hình hiện đại, xe muốn nâng cấp giải trí hoặc tăng cường an toàn với camera hành trình chất lượng cao.',
    products: [
      {
        id: 'man-hinh-android',
        brand: 'Màn Hình Android',
        name: 'Màn hình Android theo xe',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
        description: 'Màn hình Android thiết kế riêng từng dòng xe — giao diện khớp với thiết kế nội thất gốc, tích hợp Apple CarPlay và Android Auto không dây, giữ nguyên điều hướng vô lăng và cảm biến gốc.',
        highlight: 'Thiết kế theo từng xe',
      },
      {
        id: 'camera-hanh-trinh',
        brand: 'Camera Hành Trình',
        name: 'Camera hành trình 4K',
        image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        description: 'Camera Viofo, BlackVue, Garmin — độ phân giải 4K, có GPS và cảnh báo tốc độ. Dây điện đi ẩn hoàn toàn, không lộ trên kính. Lắp đặt đúng vị trí góc quay tối ưu theo từng xe.',
        highlight: 'Dây ẩn hoàn toàn',
      },
      {
        id: 'android-box',
        brand: 'Android Box',
        name: 'Android Box cho xe',
        image: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        description: 'Android Box tích hợp vào màn hình gốc — bổ sung YouTube, Maps, nhạc streaming mà không cần thay màn hình. Giữ nguyên toàn bộ giao diện và tính năng gốc của xe.',
        highlight: 'Giữ màn hình & tính năng gốc',
      },
    ],
    priceNote: 'Giá thiết bị và công lắp đặt tính riêng theo dòng xe. Liên hệ để được tư vấn thiết bị phù hợp trước khi báo giá — không ép mua thiết bị đắt hơn nhu cầu.',
    prices: [
      { item: 'Màn hình Android (màn + công lắp)', price: 'Liên hệ' },
      { item: 'Camera hành trình 1 kênh (đi dây ẩn)', price: 'Liên hệ' },
      { item: 'Camera hành trình 2 kênh trước + sau (đi dây ẩn)', price: 'Liên hệ' },
      { item: 'Android Box (thiết bị + lắp đặt)', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=800&q=80',
    ],
  },

  {
    id: 'cach-am',
    slug: 'cach-am',
    label: 'Detailing',
    labelEn: 'Detailing & Ceramic Coating',
    description: 'Làm mới và bảo vệ xe toàn diện từ ngoại thất đến nội thất: rửa xe chuẩn Detailing, tẩy sạch bụi sắt, đánh bóng xử lý xước và phủ Ceramic Coating 9H.',
    bannerImage: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1400&q=80',
    intro: `Detailing không đơn thuần là rửa xe — đó là quy trình chăm sóc và làm mới xe toàn diện, từ bề mặt sơn, la-zăng, khe kẽ ngoại thất cho đến từng chi tiết nhỏ nhất bên trong cabin. Một chiếc xe được Detailing đúng cách không chỉ sạch sâu mà còn giữ được độ bóng và lớp sơn bền đẹp lâu dài.

Tại SaiGon AutoArt, quy trình Detailing 8 bước được thực hiện bài bản từ khâu tiếp nhận kiểm tra tình trạng xe, rửa xe 2 bước (pre-wash và hand wash), tẩy bụi sắt, nhựa đường bằng dung dịch chuyên dụng kết hợp clay bar làm sạch sâu bề mặt sơn, cho đến đánh bóng bằng máy dual action và vệ sinh nội thất chi tiết. Máy đánh bóng dual action an toàn hơn máy xoay tốc độ cao, hạn chế swirl mark và burn-through khi xử lý các vết xước nhẹ, ố vàng, xỉn màu.

Sau khi bề mặt đã đạt độ bóng mong muốn, xe được phủ lớp bảo vệ như wax chuyên dụng hoặc Ceramic Coating 9H với khả năng chống thấm nước (hydrophobic), chống bám bẩn và giữ độ bóng lâu dài. Các hạng mục gói Detailing cơ bản, nâng cao và cao cấp đều được tư vấn rõ ràng theo tình trạng thực tế của từng xe, không làm thêm hạng mục không cần thiết.`,
    benefits: [
      'Rửa xe 2 bước chuẩn Detailing, hạn chế trầy xước và swirl mark trên bề mặt sơn',
      'Tẩy bụi sắt, nhựa đường và clay bar — bề mặt sơn mượt mịn trước khi xử lý',
      'Đánh bóng máy dual action an toàn, phục hồi độ bóng và màu sắc ban đầu của sơn',
      'Vệ sinh nội thất chuyên sâu: ghế, trần, thảm sàn, khe kẽ và táp-lô sạch sâu',
      'Phủ Ceramic Coating 9H chống bám bẩn, hydrophobic mạnh, bảo vệ sơn 2–5 năm',
      'Quy trình 8 bước rõ ràng, kiểm tra kỹ từng chi tiết trước khi bàn giao xe',
    ],
    target: 'Phù hợp cho xe mới muốn giữ lớp sơn như lúc mới xuất xưởng, hoặc xe đã sử dụng lâu năm bị xỉn màu, xước nhẹ, nội thất xuống cấp cần làm mới toàn diện.',
    products: [
      {
        id: 'cach-am-vl',
        brand: 'Vật Liệu Cách Âm',
        name: 'Noico / Dynamat / STP',
        image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&q=75',
        description: 'Tấm cách âm bitumen Noico 80mil, Dynamat Xtreme và STP Gold — dán cửa, sàn, trần xe. Vệ sinh và chuẩn bị bề mặt kỹ trước khi dán để đảm bảo độ bám tối đa.',
        highlight: 'Giảm 30–50% ồn rung',
      },
      {
        id: 'coating',
        brand: 'Ceramic Coating',
        name: 'Phủ Ceramic Coating 9H',
        image: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=600&q=75',
        description: 'Coating 9H nano ceramic — lớp bảo vệ cứng bền cho sơn xe, chống bám bẩn, nước lăn tròn trên bề mặt, chống oxy hóa. Bền 2–5 năm tùy sản phẩm và cách chăm sóc.',
        highlight: 'Bảo vệ sơn 2–5 năm',
      },
      {
        id: 'cham-soc',
        brand: 'Detailing & Polishing',
        name: 'Đánh bóng & Chăm Sóc',
        image: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
        description: 'Đánh bóng bằng máy dual action loại trừ xước mịn và swirl mark. Wash & wax, vệ sinh nội ngoại thất chi tiết — xe sạch bóng, phục hồi màu sắc như thời điểm xe còn mới.',
        highlight: 'Phục hồi vẻ sáng bóng',
      },
    ],
    priceNote: 'Giá phụ thuộc vào xe, vật liệu và hạng mục. Liên hệ để được khảo sát và báo giá chính xác — tất cả thống nhất trước khi thi công, không phát sinh thêm.',
    prices: [
      { item: 'Cách âm 4 cánh cửa (Noico/STP)', price: 'Liên hệ' },
      { item: 'Cách âm sàn xe', price: 'Liên hệ' },
      { item: 'Cách âm Full xe (cửa + sàn + trần)', price: 'Liên hệ' },
      { item: 'Phủ Ceramic Coating ngoại thất', price: 'Liên hệ' },
      { item: 'Gói Detailing & Polishing cơ bản', price: 'Liên hệ' },
      { item: 'Gói Detailing đầy đủ (nội + ngoại thất)', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80',
      'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=800&q=80',
    ],
  },
]
