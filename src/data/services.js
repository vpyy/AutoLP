/**
 * Data file for all 10 service tabs.
 * Edit descriptions, products, prices and images here.
 * Do NOT hard-code this content in components.
 */

import { TAB_BRAND_IMAGES } from './services/galleryImages'

const PCN_IMAGES = TAB_BRAND_IMAGES['phim-cach-nhiet']
const PPF_IMAGES = TAB_BRAND_IMAGES.ppf
const WRAP_IMAGES = TAB_BRAND_IMAGES.wrap

const PRICE_NOTE = 'Giá phụ thuộc vào dòng xe, tình trạng thực tế và hạng mục lựa chọn. Liên hệ để được khảo sát và báo giá chính xác cho dòng xe của bạn.'

export const SERVICE_TABS = [
  {
    id: 'am-thanh',
    slug: 'am-thanh',
    label: 'Âm Thanh Ô Tô',
    labelEn: 'Car Audio',
    description: 'Nâng cấp hệ thống âm thanh ô tô tại Đà Nẵng với loa, subwoofer và ampli từ các thương hiệu hi-fi hàng đầu — thi công chuẩn, không ảnh hưởng điện gốc.',
    seo: {
      title: 'Âm Thanh Ô Tô Đà Nẵng – Loa, Sub, Amply | SaiGon Auto Art',
      description: 'Nâng cấp âm thanh ô tô Đà Nẵng: loa Rainbow, Quartorigo, sub Rockpower, amply & DSP Mosconi. Thi công chuẩn, giữ nguyên điện gốc. Hotline 0935790790.',
      h1: 'Nâng Cấp Âm Thanh Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80',
    intro: `Âm thanh ô tô là hạng mục đòi hỏi kỹ thuật cao và kinh nghiệm thực tế — một bộ loa tốt lắp đặt sai cách sẽ cho ra âm thanh tệ hơn loa gốc. Tại SaiGon Auto Art, chúng tôi không chỉ bán và lắp sản phẩm — chúng tôi tư vấn hệ thống phù hợp với không gian nội thất thực tế của từng xe, sở thích âm nhạc và ngân sách của từng khách hàng.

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
        description: 'Loa component và coaxial Rainbow, Quartorigo — đa dạng mức giá, tư vấn chọn theo không gian xe và phong cách âm nhạc thực tế của khách.',
        highlight: 'Đa dạng thương hiệu',
      },
      {
        id: 'subwoofer',
        brand: 'Subwoofer & Ampli',
        name: 'Sub, Ampli & DSP',
        image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
        description: 'Subwoofer, ampli và DSP Rainbow, Rockpower, Mosconi, Quartorigo — bass mạnh mẽ, không ù. DSP (bộ xử lý tín hiệu số) giúp căn chỉnh âm thanh chính xác trong không gian cabin.',
        highlight: 'Bass chất, căn chỉnh chuẩn',
      },
    ],
    priceNote: PRICE_NOTE,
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
    id: 'phim-cach-nhiet',
    slug: 'phim-cach-nhiet',
    label: 'Phim Cách Nhiệt',
    labelEn: 'Window Film',
    description: 'Dán phim cách nhiệt ô tô tại Đà Nẵng — giải pháp bảo vệ nội thất và giảm nhiệt độ trong xe hiệu quả với V-KOOL, 3M, Protec, Rayno, Ntech & CeraMax, Global Window Film.',
    seo: {
      title: 'Phim Cách Nhiệt Ô Tô Đà Nẵng | V-KOOL, 3M | SaiGon Auto Art',
      description: 'Dán phim cách nhiệt ô tô tại Đà Nẵng: V-KOOL, 3M, Protec, Ntech, CeraMax, Rayno, Global. Cản nhiệt tốt, bảo hành chính hãng. Hotline 0935790790.',
      h1: 'Dán Phim Cách Nhiệt Ô Tô',
    },
    // Landing SEO riêng cho từng thương hiệu phim: /dich-vu/phim-cach-nhiet/<brand>
    brandLanding: {
      vkool: {
        title: 'Phim Cách Nhiệt VKool Ô Tô Đà Nẵng | SaiGon Auto Art',
        h1: 'Dán Phim Cách Nhiệt VKool',
        description: 'Dán phim cách nhiệt VKool (V-KOOL) ô tô tại Đà Nẵng: phim Mỹ cản nhiệt vượt trội, độ trong cao, bảo hành chính hãng. Xem bảng giá. Hotline 0935790790.',
        heading: 'Phim Cách Nhiệt V-KOOL',
        intro: [
          'V-KOOL là thương hiệu phim cách nhiệt sản xuất tại Mỹ, nổi bật với công nghệ magnetron sputtering — phún xạ kim loại ở cấp độ nguyên tử giúp phim cản nhiệt vượt trội trong khi vẫn giữ độ trong cao. Nhờ đó tầm nhìn ban ngày trong trẻo, ban đêm ít chói và không gây mờ kính.',
          'Dòng V-KOOL Premium Series gồm các mã VK-70, VK-55/40, VK-30, VK-10 cùng X-Series và K-Series cho nhiều mức ngân sách. Tại SaiGon Auto Art, phim được kiểm tra tem chính hãng trước khi dán và thi công trong buồng sạch cho kính lái, kính sườn, kính hậu theo đúng bảng giá niêm yết.',
        ],
        highlights: [
          'Phim nhập khẩu Mỹ, công nghệ phún xạ kim loại (magnetron sputtering)',
          'Độ trong cao, không gây mờ tầm nhìn ban đêm',
          'Đủ dòng từ VK Series đến X-Series, K-Series theo ngân sách',
          'Tem và chứng từ xuất xứ rõ ràng, bảo hành chính hãng',
        ],
      },
      '3m': {
        title: 'Phim Cách Nhiệt 3M Ô Tô Đà Nẵng | SaiGon Auto Art',
        h1: 'Dán Phim Cách Nhiệt 3M',
        description: 'Dán phim cách nhiệt 3M ô tô tại Đà Nẵng: phim chính hãng nano ceramic, bảo hành toàn quốc, tra cứu serial online. Xem bảng giá. Hotline 0935790790.',
        heading: 'Phim Cách Nhiệt 3M',
        intro: [
          'Phim cách nhiệt 3M được sản xuất bởi tập đoàn 3M (Mỹ), ứng dụng công nghệ nano ceramic và hồng ngoại tiên tiến với các gói Crystalline, Ceramic hồng ngoại và Ceramic tiêu chuẩn. Phim ổn định màu sắc và không gây nhiễu sóng GPS hay điện thoại.',
          'Điểm khác biệt dễ nhận biết của phim 3M là bảo hành chính hãng toàn quốc cùng tem có serial tra cứu trực tuyến. Khi thi công tại SaiGon Auto Art, khách được kiểm tra mã tem trên từng tấm phim trước khi dán, đồng thời được tư vấn chọn gói theo mức cản nhiệt và độ tối phù hợp.',
        ],
        highlights: [
          'Công nghệ Crystalline và Ceramic hồng ngoại của 3M (Mỹ)',
          'Bảo hành chính hãng toàn quốc',
          'Tra cứu serial tem online để xác thực xuất xứ',
          'Không gây nhiễu sóng GPS, điện thoại',
        ],
      },
      protec: {
        title: 'Phim Cách Nhiệt Protec Ô Tô Đà Nẵng | SaiGon Auto Art',
        h1: 'Dán Phim Cách Nhiệt Protec',
        description: 'Dán phim cách nhiệt Protec ô tô tại Đà Nẵng: Nano Ceramic nhập khẩu Mỹ, cản nhiệt và tia UV hiệu quả, bảo hành trọn đời. Xem bảng giá. Hotline 0935790790.',
        heading: 'Phim Cách Nhiệt Protec',
        intro: [
          'Protec Nano Ceramic là dòng phim nhập khẩu Mỹ sử dụng hạt gốm nano, cho khả năng cản nhiệt và tia UV hiệu quả trong khi vẫn giữ độ trong sáng tự nhiên. Bề mặt phim chống trầy nhẹ, hạn chế ố vàng và giữ màu ổn định dưới nắng nóng thường xuyên.',
          'Với ngân sách vừa phải, Protec là lựa chọn cân bằng giữa hiệu quả cản nhiệt và chi phí — hai gói Protec và Centurion phù hợp cho cả xe phổ thông lẫn xe 7 chỗ. SaiGon Auto Art thi công trọn gói theo từng vị trí kính, áp dụng chính sách bảo hành trọn đời của hãng.',
        ],
        highlights: [
          'Nano Ceramic nhập khẩu Mỹ',
          'Cản nhiệt và tia UV hiệu quả, giữ độ trong sáng',
          'Hai gói Protec và Centurion theo ngân sách',
          'Chính sách bảo hành trọn đời',
        ],
      },
      'ntech-ceramax': {
        title: 'Phim Cách Nhiệt Ntech, CeraMax Đà Nẵng | SaiGon Auto Art',
        h1: 'Dán Phim Cách Nhiệt Ntech & CeraMax',
        description: 'Dán phim cách nhiệt Ntech & CeraMax ô tô tại Đà Nẵng: Ntech Hàn Quốc bảo hành 10 năm, CeraMax gốm phản xạ nhiệt bảo hành 15 năm. Hotline 0935790790.',
        heading: 'Phim Cách Nhiệt Ntech & CeraMax',
        intro: [
          'Ntech & CeraMax là cặp thương hiệu phim cách nhiệt mang đến lựa chọn đa dạng từ phổ thông đến siêu cấp. Ntech (NDFOS – Hàn Quốc) dùng công nghệ phún xạ và tráng phủ kim loại với các dòng Tiêu chuẩn, Cao cấp, Siêu cấp, bảo hành 10 năm.',
          'CeraMax nổi bật với công nghệ gốm và phản xạ nhiệt chân không, cản hồng ngoại đến 99%, gồm hai dòng SPUTTER và DIAMOND bảo hành 15 năm. Bảng giá 5 cột theo từng vị trí kính giúp khách dễ chọn cấu hình phù hợp từ trọn gói xe 4–5 chỗ đến xe 7 chỗ.',
        ],
        highlights: [
          'Ntech: NDFOS Hàn Quốc, bảo hành 10 năm',
          'CeraMax: gốm phản xạ nhiệt chân không, bảo hành 15 năm',
          'Cản hồng ngoại đến 99%',
          'Năm cấu hình phim theo từng vị trí kính',
        ],
      },
      rayno: {
        title: 'Phim Cách Nhiệt Rayno Ô Tô Đà Nẵng | SaiGon Auto Art',
        h1: 'Dán Phim Cách Nhiệt Rayno',
        description: 'Dán phim cách nhiệt Rayno ô tô tại Đà Nẵng: Nano Carbon Ceramic, cản nhiệt ổn định, bảo hành 20 năm. Xem bảng giá và liên hệ. Hotline 0935790790.',
        heading: 'Phim Cách Nhiệt Rayno',
        intro: [
          'Rayno là thương hiệu phim cách nhiệt ứng dụng công nghệ Nano Carbon Ceramic (Mỹ), phân phối chính hãng tại Việt Nam bởi Vietmap. Sự kết hợp carbon và gốm nano giúp phim cản nhiệt ổn định, giảm chói và giữ độ bền màu tốt sau thời gian dài sử dụng.',
          'Rayno được niêm yết theo bốn gói trọn xe Tiết kiệm, Tiêu chuẩn, Nâng cao và Siêu cấp cho xe 5 chỗ và 7 chỗ — dễ so sánh và chọn theo ngân sách. Chính sách bảo hành 20 năm đi kèm là cam kết độ bền của hãng, được SaiGon Auto Art thi công và kích hoạt bảo hành cho khách.',
        ],
        highlights: [
          'Công nghệ Nano Carbon Ceramic (Mỹ)',
          'Phân phối chính hãng bởi Vietmap',
          'Bốn gói trọn xe theo ngân sách',
          'Bảo hành 20 năm',
        ],
      },
      global: {
        title: 'Phim Cách Nhiệt Global Window Film Đà Nẵng | SaiGon Auto Art',
        h1: 'Dán Phim Cách Nhiệt Global Window Film',
        description: 'Dán phim cách nhiệt Global Window Film ô tô tại Đà Nẵng: nano ceramic Mỹ, cản hồng ngoại 96%, chặn 99% UV, bảo hành trọn đời. Hotline 0935790790.',
        heading: 'Phim Cách Nhiệt Global Window Film',
        intro: [
          'Global Window Film là dòng phim cách nhiệt nhập khẩu Mỹ với công nghệ nano ceramic siêu co – liên kết chéo, cản hồng ngoại đến 96% và chặn 99% tia UV. Nhờ cấu trúc liên kết chéo, phim có độ bền màu cao, chống bong rộp và chống ố tốt trong điều kiện nắng nóng.',
          'Hãng cung cấp hai dòng chính: Supreme Series (cản nhiệt vượt trội) và QDP Ceramic (tiêu chuẩn, tối ưu chi phí) cho gói trọn xe 4 chỗ và 7 chỗ. Phim Global Window Film được bảo hành trọn đời và thi công theo đúng bảng giá theo vị trí kính tại SaiGon Auto Art.',
        ],
        highlights: [
          'Nano Ceramic nhập khẩu Mỹ, liên kết chéo',
          'Cản hồng ngoại 96%, chặn 99% tia UV',
          'Hai dòng Supreme Series và QDP Ceramic',
          'Chính sách bảo hành trọn đời',
        ],
      },
    },
    bannerImage: PCN_IMAGES.vkool[0],
    intro: `Phim cách nhiệt là một trong những hạng mục được khách hàng tin tưởng đầu tư sớm nhất khi nhận xe mới — và lý do hoàn toàn hợp lý. Với điều kiện thời tiết nắng nóng tại Việt Nam, nhiệt độ trong xe có thể lên đến 60–70°C nếu không có phim bảo vệ, gây hại trực tiếp cho da ghế, taplo và hệ thống điện tử nội thất.

Tại SaiGon Auto Art, chúng tôi chỉ sử dụng phim chính hãng có tem nhãn và chứng từ xuất xứ rõ ràng — khách hàng hoàn toàn có thể kiểm tra trước khi thi công. Thợ dán phim của chúng tôi được đào tạo bài bản, thi công trong không gian sạch, không bụi để đảm bảo không có bọt khí hay bụi kẹt dưới phim sau khi hoàn thiện.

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
        images: PCN_IMAGES.vkool,
        description: 'Phim V-KOOL sản xuất tại Mỹ với công nghệ magnetron sputtering — độ trong suốt cao, không gây mờ tầm nhìn ban đêm, cản nhiệt vượt trội. Dòng phim được nhiều hãng xe cao cấp khuyến nghị.',
        highlight: 'Thương hiệu hàng đầu thế giới',
      },
      {
        id: '3m-film',
        brand: '3M',
        name: '3M Automotive Film',
        images: PCN_IMAGES['3m'],
        description: 'Phim 3M chính hãng với công nghệ nano ceramic tiên tiến — đa dạng mức độ cản nhiệt và tối sắc. Bảo hành chính hãng, có thể tra cứu serial online để xác thực xuất xứ.',
        highlight: 'Bảo hành chính hãng toàn quốc',
      },
      {
        id: 'protec-film',
        brand: 'Protec',
        name: 'Protec Nano Ceramic',
        images: PCN_IMAGES.protec,
        description: 'Phim Protec Nano Ceramic nhập khẩu Mỹ — khả năng cản nhiệt và tia UV hiệu quả, duy trì độ trong sáng, bảo hành trọn đời.',
        highlight: 'Nano Ceramic nhập khẩu Mỹ',
      },
      {
        id: 'ntech-ceramax-film',
        brand: 'Ntech & CeraMax',
        name: 'Ntech & CeraMax Window Film',
        images: PCN_IMAGES['ntech-ceramax'],
        description: 'Ntech phún xạ & tráng phủ kim loại sản xuất bởi NDFOS (Hàn Quốc), bảo hành 10 năm; CeraMax công nghệ gốm & phản xạ nhiệt chân không, cản hồng ngoại đến 99%, bảo hành 15 năm.',
        highlight: 'Hàn Quốc · Bảo hành đến 15 năm',
      },
      {
        id: 'rayno-film',
        brand: 'Rayno',
        name: 'Rayno Nano Carbon Ceramic',
        images: PCN_IMAGES.rayno,
        description: 'Phim Rayno công nghệ Nano Carbon Ceramic (Mỹ) — cản nhiệt ổn định, độ bền màu cao, phân phối bởi Vietmap, bảo hành 20 năm.',
        highlight: 'Bảo hành 20 năm',
      },
      {
        id: 'global-film',
        brand: 'Global Window Film',
        name: 'Global Window Film Series',
        images: PCN_IMAGES.global,
        description: 'Phim Global Window Film nhập khẩu Mỹ với công nghệ nano ceramic siêu co – liên kết chéo, cản hồng ngoại 96%, chặn 99% tia UV, bảo hành trọn đời.',
        highlight: 'Bảo hành trọn đời',
      },
    ],
    priceNote: PRICE_NOTE,
    brands: [
      {
        id: 'vkool',
        name: 'V-KOOL',
        description: 'Thương hiệu hàng đầu',
        image: PCN_IMAGES.vkool[0],
        imageAlt: 'V-KOOL phim cách nhiệt – SaiGon Auto Art',
      },
      {
        id: '3m',
        name: '3M',
        description: 'Bảo hành chính hãng',
        image: PCN_IMAGES['3m'][0],
        imageAlt: '3M phim cách nhiệt – SaiGon Auto Art',
      },
      {
        id: 'protec',
        name: 'Protec',
        description: 'Nano Ceramic nhập khẩu Mỹ, bảo hành trọn đời',
        image: PCN_IMAGES.protec[0],
        imageAlt: 'Protec phim cách nhiệt – SaiGon Auto Art',
      },
      {
        id: 'ntech-ceramax',
        name: 'Ntech & CeraMax',
        description: 'Ntech (Hàn Quốc) · CeraMax gốm phản xạ nhiệt',
        image: PCN_IMAGES['ntech-ceramax'][0],
        imageAlt: 'Ntech & CeraMax phim cách nhiệt – SaiGon Auto Art',
      },
      {
        id: 'rayno',
        name: 'Rayno',
        description: 'Nano Carbon Ceramic · Bảo hành 20 năm',
        image: PCN_IMAGES.rayno[0],
        imageAlt: 'Rayno phim cách nhiệt – SaiGon Auto Art',
      },
      {
        id: 'global',
        name: 'Global Window Film',
        description: 'Nano Ceramic nhập khẩu Mỹ · Bảo hành trọn đời',
        image: PCN_IMAGES.global[0],
        imageAlt: 'Global Window Film phim cách nhiệt – SaiGon Auto Art',
      },
    ],
    priceTables: [
      {
        id: 'vkool',
        brands: ['V-KOOL'],
        title: 'Phim cách nhiệt V-KOOL',
        subtitle: 'Bảng giá tham khảo theo vị trí kính và gói phim',
        columns: [
          { title: 'Luxury' },
          { title: 'VIP' },
          { title: 'VK Series', subtitle: 'VK-70' },
          { title: 'VK Series', subtitle: 'VK-55/40' },
          { title: 'X-Series' },
          { title: 'K-Series' },
        ],
        rows: [
          {
            position: 'Kính lái',
            cells: [
              { code: 'VK-55/VK-40', price: '7.500.000 đ' },
              { code: 'VK-55/VK-40', price: '7.500.000 đ' },
              { code: 'VK-70', price: '6.200.000 đ' },
              { code: 'VK-55/VK-40', price: '7.500.000 đ' },
              { code: 'VK-70', price: '6.200.000 đ' },
              { code: 'VK-70', price: '6.200.000 đ' },
            ],
          },
          {
            position: 'Kính sườn trước',
            cells: [
              { code: 'VK-10', price: '7.500.000 đ' },
              { code: 'VK-10', price: '7.500.000 đ' },
              { code: 'VK-30', price: '5.500.000 đ' },
              { code: 'VK-30', price: '5.500.000 đ' },
              { code: 'X15/X05', price: '3.700.000 đ' },
              { code: 'K28/K14', price: '3.000.000 đ' },
            ],
          },
          {
            position: 'Kính sườn sau',
            cells: [
              { code: 'VK-10', price: '7.500.000 đ' },
              { code: 'X-05', price: '3.700.000 đ' },
              { code: 'VK-30', price: '5.500.000 đ' },
              { code: 'VK-30', price: '5.500.000 đ' },
              { code: 'X15/X05', price: '3.700.000 đ' },
              { code: 'K28/K14', price: '3.000.000 đ' },
            ],
          },
          {
            position: 'Kính hậu',
            cells: [
              { code: 'VK-10', price: '5.600.000 đ' },
              { code: 'X-05', price: '3.100.000 đ' },
              { code: 'VK-30', price: '5.000.000 đ' },
              { code: 'VK-30', price: '5.000.000 đ' },
              { code: 'X15/X05', price: '3.100.000 đ' },
              { code: 'K28/K14', price: '2.500.000 đ' },
            ],
          },
          {
            position: 'Trọn gói Sedan',
            total: true,
            cells: [
              { price: '27.900.000 đ' },
              { price: '21.700.000 đ' },
              { price: '22.100.000 đ' },
              { price: '23.300.000 đ' },
              { price: '16.800.000 đ' },
              { price: '14.700.000 đ' },
            ],
          },
          {
            position: 'Trọn gói SUV',
            total: true,
            cells: [
              { price: '31.700.000 đ' },
              { price: '23.600.000 đ' },
              { price: '24.800.000 đ' },
              { price: '26.100.000 đ' },
              { price: '18.600.000 đ' },
              { price: '16.100.000 đ' },
            ],
          },
          {
            position: 'Trọn gói MPV',
            total: true,
            cells: [
              { price: '35.400.000 đ' },
              { price: '25.500.000 đ' },
              { price: '27.600.000 đ' },
              { price: '28.800.000 đ' },
              { price: '20.500.000 đ' },
              { price: '17.600.000 đ' },
            ],
          },
        ],
      },
      {
        id: '3m',
        brands: ['3M'],
        title: 'Phim cách nhiệt 3M',
        subtitle: 'Bảng giá tham khảo theo vị trí kính và gói phim',
        columns: [
          { title: 'Crystalline BLK', subtitle: 'Gói thương gia' },
          { title: 'Crystalline + Ceramic hồng ngoại', subtitle: 'Gói siêu cấp' },
          { title: 'Ceramic hồng ngoại', subtitle: 'Gói cao cấp' },
          { title: 'Ceramic siêu tiết kiệm', subtitle: 'Gói tiêu chuẩn' },
        ],
        rows: [
          {
            position: 'Kính lái',
            cells: [
              { code: 'CR BLK 50/60', price: '5.700.000 đ' },
              { code: 'CR BLK 50/60', price: '5.700.000 đ' },
              { code: 'IR50', price: '3.300.000 đ' },
              { code: 'Ceramic 70', price: '2.400.000 đ' },
            ],
          },
          {
            position: 'Kính sườn trước',
            cells: [
              { code: 'CR BLK 35/15', price: '2.600.000 đ' },
              { code: 'IR25/IR15', price: '1.800.000 đ' },
              { code: 'IR25/IR15', price: '1.800.000 đ' },
              { code: 'Ceramic 15/35', price: '1.400.000 đ' },
            ],
          },
          {
            position: 'Kính sườn sau',
            cells: [
              { code: 'CR BLK 35/15', price: '2.600.000 đ' },
              { code: 'IR25/IR15', price: '1.800.000 đ' },
              { code: 'IR25/IR15', price: '1.800.000 đ' },
              { code: 'Ceramic 15/35', price: '1.400.000 đ' },
            ],
          },
          {
            position: 'Kính hậu',
            cells: [
              { code: 'CR BLK 35/15', price: '4.100.000 đ' },
              { code: 'IR25/IR15', price: '2.300.000 đ' },
              { code: 'IR25/IR15', price: '2.300.000 đ' },
              { code: 'Ceramic 15/35', price: '1.700.000 đ' },
            ],
          },
          {
            position: 'Trọn gói Sedan',
            total: true,
            cells: [
              { price: '14.800.000 đ' },
              { price: '11.400.000 đ' },
              { price: '9.000.000 đ' },
              { price: '6.900.000 đ' },
            ],
          },
          {
            position: 'Trọn gói SUV',
            total: true,
            cells: [
              { price: '17.600.000 đ' },
              { price: '12.900.000 đ' },
              { price: '10.500.000 đ' },
              { price: '8.300.000 đ' },
            ],
          },
        ],
      },
      {
        id: 'protec',
        brands: ['Protec', 'Centurion'],
        title: 'Phim cách nhiệt Protec & Centurion',
        subtitle: 'Công nghệ Nano Ceramic nhập khẩu Mỹ – bảo hành trọn đời',
        columns: [
          { title: 'Protec', subtitle: 'Gói Cao Cấp' },
          { title: 'Centurion', subtitle: 'Gói Siêu Cấp' },
        ],
        rows: [
          {
            position: 'Kính lái',
            cells: [
              { code: 'Truyền sáng 35%/50%', price: '3.000.000 đ' },
              { code: 'Truyền sáng 35%/50%', price: '3.500.000 đ' },
            ],
          },
          {
            position: 'Kính sườn trước',
            cells: [
              { code: 'Truyền sáng 15%', price: '1.600.000 đ' },
              { code: 'Truyền sáng 15%', price: '2.000.000 đ' },
            ],
          },
          {
            position: 'Kính sườn sau',
            cells: [
              { price: '1.600.000 đ' },
              { price: '1.600.000 đ' },
            ],
          },
          {
            position: 'Kính khoang',
            cells: [
              { code: 'Truyền sáng 5%/15%', price: '800.000 đ' },
              { code: 'Truyền sáng 5%/15%', price: '1.200.000 đ' },
            ],
          },
          {
            position: 'Kính lưng',
            cells: [
              { code: 'Truyền sáng 5%/15%', price: '1.800.000 đ' },
              { code: 'Truyền sáng 5%/15%', price: '2.200.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 4–5 chỗ',
            total: true,
            cells: [
              { price: '8.300.000 đ' },
              { price: '11.000.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 7 chỗ',
            total: true,
            cells: [
              { price: '9.500.000 đ' },
              { price: '12.600.000 đ' },
            ],
          },
          {
            position: 'Tổng trọn gói VF3',
            total: true,
            cells: [
              { price: '7.200.000 đ' },
              { price: '8.900.000 đ' },
            ],
          },
          {
            position: 'Full xe + cửa sổ trời (CRV / SUV)',
            cells: [
              { price: 'Liên hệ' },
              { price: '14.900.000 đ' },
            ],
          },
        ],
      },
      {
        id: 'ntech-ceramax',
        brands: ['Ntech & CeraMax'],
        title: 'Phim cách nhiệt Ntech & CeraMax',
        subtitle: 'Ntech (NDFOS – Hàn Quốc, bảo hành 10 năm) · CeraMax (gốm phản xạ nhiệt chân không, bảo hành 15 năm)',
        rowHeader: 'Vị trí kính',
        columns: [
          { title: 'Ntech', subtitle: 'Tiêu chuẩn' },
          { title: 'Ntech', subtitle: 'Cao cấp' },
          { title: 'Ntech', subtitle: 'Siêu cấp' },
          { title: 'CeraMax', subtitle: 'SPUTTER' },
          { title: 'CeraMax', subtitle: 'DIAMOND' },
        ],
        rows: [
          {
            position: 'Kính lái',
            cells: [
              { code: 'Premium IR6070', price: '1.900.000 đ' },
              { code: 'Blu 50', price: '2.300.000 đ' },
              { code: 'SIR 60', price: '2.700.000 đ' },
              { code: 'Sputter 50', price: '5.800.000 đ' },
              { code: 'CeraMAX 50', price: '3.300.000 đ' },
            ],
          },
          {
            position: 'Kính sườn trước',
            cells: [
              { code: 'HP 25/15BK', price: '700.000 đ' },
              { code: 'SCH 25/15BK', price: '1.000.000 đ' },
              { code: 'SIR 15', price: '1.300.000 đ' },
              { code: 'Sputter 15', price: '2.900.000 đ' },
              { code: 'CeraMAX 15', price: '2.000.000 đ' },
            ],
          },
          {
            position: 'Kính sườn sau',
            cells: [
              { price: '700.000 đ' },
              { price: '1.000.000 đ' },
              { price: '1.300.000 đ' },
              { price: '2.900.000 đ' },
              { price: '2.000.000 đ' },
            ],
          },
          {
            position: 'Khoang sau (xe 7 chỗ)',
            cells: [
              { price: '500.000 đ' },
              { price: '900.000 đ' },
              { price: '1.000.000 đ' },
              { price: '2.400.000 đ' },
              { price: '1.800.000 đ' },
            ],
          },
          {
            position: 'Kính hậu',
            cells: [
              { price: '900.000 đ' },
              { price: '1.200.000 đ' },
              { price: '1.700.000 đ' },
              { price: '3.900.000 đ' },
              { price: '2.200.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 4–5 chỗ',
            total: true,
            cells: [
              { price: '4.200.000 đ' },
              { price: '5.500.000 đ' },
              { price: '7.000.000 đ' },
              { price: '15.500.000 đ' },
              { price: '9.500.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 7 chỗ',
            total: true,
            cells: [
              { price: '4.700.000 đ' },
              { price: '6.400.000 đ' },
              { price: '8.000.000 đ' },
              { price: '17.900.000 đ' },
              { price: '11.300.000 đ' },
            ],
          },
        ],
        notes: [
          'Kính nóc tính tương đương 1 tấm kính sườn; giá đã gồm vật liệu, thi công và VAT.',
        ],
      },
      {
        id: 'rayno',
        brands: ['Rayno'],
        title: 'Phim cách nhiệt Rayno',
        subtitle: 'Công nghệ Nano Carbon Ceramic (Mỹ) · Bảo hành 20 năm · Giá trọn gói theo số chỗ',
        rowHeader: 'Dòng xe',
        columns: [
          { title: 'Tiết kiệm' },
          { title: 'Tiêu chuẩn' },
          { title: 'Nâng cao' },
          { title: 'Siêu cấp' },
        ],
        rows: [
          {
            position: 'Trọn gói xe 5 chỗ',
            total: true,
            cells: [
              { price: '4.390.000 đ' },
              { price: '6.990.000 đ' },
              { price: '8.990.000 đ' },
              { price: '14.990.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 7 chỗ',
            total: true,
            cells: [
              { price: '4.890.000 đ' },
              { price: '8.290.000 đ' },
              { price: '10.390.000 đ' },
              { price: '16.990.000 đ' },
            ],
          },
        ],
        notes: [
          'Giá trọn gói tham khảo theo từng gói phim (chưa gồm VAT); sản phẩm bảo hành 20 năm.',
        ],
      },
      {
        id: 'global',
        brands: ['Global Window Film'],
        title: 'Phim cách nhiệt Global Window Film',
        subtitle: 'Nano Ceramic siêu co – liên kết chéo · Cản IR 96% · UV 99% · Bảo hành trọn đời',
        rowHeader: 'Vị trí kính',
        columns: [
          { title: 'Supreme Series', subtitle: 'Gói siêu cấp' },
          { title: 'QDP Ceramic', subtitle: 'Gói tiêu chuẩn' },
        ],
        rows: [
          {
            position: 'Kính lái',
            cells: [
              { code: 'Supreme 50/40', price: '4.900.000 đ' },
              { code: 'QDP Ceramic 50', price: '2.800.000 đ' },
            ],
          },
          {
            position: 'Kính sườn trước',
            cells: [
              { code: 'Supreme 15', price: '2.700.000 đ' },
              { code: 'NF Grey 20', price: '1.100.000 đ' },
            ],
          },
          {
            position: 'Kính sườn sau',
            cells: [
              { code: 'Supreme 15/05', price: '2.700.000 đ' },
              { code: 'NF Grey 20', price: '1.100.000 đ' },
            ],
          },
          {
            position: 'Kính hậu',
            cells: [
              { code: 'Supreme 15/05', price: '2.900.000 đ' },
              { code: 'NF Charcoal 20', price: '1.300.000 đ' },
            ],
          },
          {
            position: 'Khoang sau (xe 7 chỗ)',
            cells: [
              { code: 'Supreme 05', price: '2.300.000 đ' },
              { code: 'NF Charcoal', price: '900.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 4 chỗ',
            total: true,
            cells: [
              { price: '13.200.000 đ' },
              { price: '6.300.000 đ' },
            ],
          },
          {
            position: 'Trọn gói xe 7 chỗ',
            total: true,
            cells: [
              { price: '15.500.000 đ' },
              { price: '7.200.000 đ' },
            ],
          },
        ],
        notes: ['Kính nóc tính theo diện tích kính sườn tương ứng; giá đã gồm vật liệu, thi công và VAT.'],
      },
    ],
    galleryImages: [
      ...PCN_IMAGES.vkool,
      ...PCN_IMAGES['3m'],
      ...PCN_IMAGES.protec,
      ...PCN_IMAGES['ntech-ceramax'],
      ...PCN_IMAGES.rayno,
      ...PCN_IMAGES.global,
    ],
  },

  {
    id: 'ppf',
    slug: 'ppf',
    label: 'Dán PPF',
    labelEn: 'Paint Protection Film',
    description: 'Dán PPF ô tô tại Đà Nẵng — bảo vệ sơn xe toàn diện với màng PPF self-healing cao cấp: chống xước, chống đá bắn, giữ màu sơn gốc lâu dài. Chính sách chung: dán lại tính 50% giá ban đầu của từng hạng mục.',
    seo: {
      title: 'Dán PPF Ô Tô Đà Nẵng – Bảo Vệ Sơn Xe | SaiGon Auto Art',
      description: 'Dán PPF ô tô tại Đà Nẵng với V-KOOL, Protec, TeckWrap, GSWF, Zappa: chống xước, chống đá bắn, tự phục hồi, giữ màu sơn gốc. Hotline 0935790790.',
      h1: 'Dán PPF Ô Tô',
    },
    bannerImage: PPF_IMAGES['vkool-ppf'][0],
    intro: `PPF (Paint Protection Film) là lớp màng bảo vệ trong suốt dán lên bề mặt sơn xe, bảo vệ khỏi xước xát, đá bắn, nhựa cây, phân chim và tia UV. Với công nghệ self-healing (tự phục hồi), các vết xước mờ tự biến mất khi gặp nhiệt — sơn xe luôn trong tình trạng như mới.

Dán PPF là khoản đầu tư bảo vệ tài sản thực sự — đặc biệt với xe mới, xe nhập hoặc xe có màu sơn khó sơn lại (đen bóng, trắng ngọc trai, xanh lá...). Chi phí dán PPF luôn thấp hơn nhiều so với chi phí sơn lại một mảng hoặc toàn xe khi sơn gốc bị hư.

Tại SaiGon Auto Art, PPF được thi công bằng phần mềm cắt CNC theo từng dòng xe — đảm bảo khớp chính xác từng góc cạnh, không cần cắt trực tiếp trên xe. Toàn bộ quá trình thi công được thực hiện trong không gian sạch, có kiểm tra chất lượng từng mảng trước khi hoàn thiện.`,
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
        brand: 'V-KOOL',
        name: 'V-KOOL Self-Healing PPF',
        images: PPF_IMAGES['vkool-ppf'],
        description: 'PPF V-KOOL với lớp top coat self-healing tiên tiến — trong suốt tuyệt đối, không ố vàng theo thời gian. Độ dày 8 mil, bảo hành 10 năm chống bong tróc, vàng và mờ đục.',
        highlight: 'Bảo hành 10 năm',
      },
      {
        id: 'protec-ppf',
        brand: 'Protec',
        name: 'Protec PPF Series',
        images: PPF_IMAGES['protec-ppf'],
        description: 'Giải pháp PPF chất lượng tốt với mức giá hợp lý hơn — phù hợp cho xe phổ thông cần bảo vệ những vị trí xung yếu như nắp ca-pô, cản trước và chắn bùn.',
        highlight: 'Giá trị tối ưu',
      },
      {
        id: 'teckwrap-ppf',
        brand: 'TeckWrap',
        name: 'TeckWrap PPF Series',
        images: PPF_IMAGES['teckwrap-ppf'],
        description: 'PPF TeckWrap xuất xứ USA với các dòng X75, G75 và S75+/BLK — độ dày 7.5 mils, độ bóng cao, khả năng chống xước và trôi nước tốt. Bảo hành 5 năm.',
        highlight: 'Bảo hành 5 năm',
      },
      {
        id: 'gswf-ppf',
        brand: 'GSWF',
        name: 'GSWF Ultra & Platinum PPF',
        images: PPF_IMAGES['gswf-ppf'],
        description: 'PPF GSWF xuất xứ USA với hai dòng ULTRA (7.5 mils, bóng >140%) và PLATINUM (8 mils, bóng >150%) — bảo vệ bề mặt tối ưu, độ bóng cao, bảo hành 7 năm.',
        highlight: 'Bảo hành 7 năm',
      },
      {
        id: 'zappa-ppf',
        brand: 'Zappa',
        name: 'Zappa TPU PPF Series',
        images: PPF_IMAGES['zappa-ppf'],
        description: 'PPF Zappa xuất xứ USA với các dòng TPU Luxury, Premium (8 mil) và Eternity (12 mil) — lớp phủ tự phục hồi vết xước, độ bóng cao, bảo vệ sơn toàn diện ngoại thất và nội thất.',
        highlight: 'Xuất xứ USA · TPU self-healing',
      },
    ],
    priceNote: PRICE_NOTE,
    brands: [
      {
        id: 'vkool-ppf',
        name: 'V-KOOL',
        description: 'Xuất xứ USA · Bảo hành 10 năm',
        image: PPF_IMAGES['vkool-ppf'][0],
        imageAlt: 'V-KOOL PPF – SaiGon Auto Art',
      },
      {
        id: 'protec-ppf',
        name: 'Protec',
        description: 'Giải pháp PPF tối ưu chi phí',
        image: PPF_IMAGES['protec-ppf'][0],
        imageAlt: 'Protec PPF – SaiGon Auto Art',
      },
      {
        id: 'teckwrap-ppf',
        name: 'TeckWrap',
        description: 'Xuất xứ USA · Bảo hành 5 năm',
        image: PPF_IMAGES['teckwrap-ppf'][0],
        imageAlt: 'TeckWrap PPF – SaiGon Auto Art',
      },
      {
        id: 'gswf-ppf',
        name: 'GSWF',
        description: 'Xuất xứ USA · Bảo hành 7 năm',
        image: PPF_IMAGES['gswf-ppf'][0],
        imageAlt: 'GSWF PPF – SaiGon Auto Art',
      },
      {
        id: 'zappa-ppf',
        name: 'Zappa',
        description: 'Xuất xứ USA · TPU self-healing · Bảo hành 5–10 năm',
        image: PPF_IMAGES['zappa-ppf'][0],
        imageAlt: 'Zappa PPF – SaiGon Auto Art',
      },
    ],
    priceTables: [
      {
        id: 'vkool-ppf',
        brands: ['V-KOOL'],
        title: 'Dán PPF V-KOOL',
        subtitle: 'Xuất xứ USA · Bảo hành 10 năm · Giá tham khảo theo phân khúc xe',
        rowHeader: 'Hạng mục / Dòng xe',
        columns: [{ title: 'Giá tham khảo' }],
        rows: [
          {
            position: 'Nắp ca-pô',
            cells: [{ price: 'Liên hệ' }],
          },
          {
            position: 'Full mũi xe (cản + nắp + chắn bùn)',
            cells: [{ price: 'Liên hệ' }],
          },
          {
            position: 'Full xe Sedan / Hatchback',
            total: true,
            cells: [{ price: '33.000.000 đ' }],
          },
          {
            position: 'Full xe SUV / MPV',
            total: true,
            cells: [{ price: '40.000.000 đ' }],
          },
          {
            position: 'Full xe sang (E/C)',
            total: true,
            cells: [{ price: '53.000.000 đ' }],
          },
          {
            position: 'Full xe siêu xe / xe cổ',
            total: true,
            cells: [{ price: '80.000.000 đ' }],
          },
          {
            position: 'Full xe + phủ Ceramic Coating',
            cells: [{ price: 'Liên hệ' }],
          },
        ],
      },
      {
        id: 'protec-ppf',
        brands: ['Protec'],
        title: 'Dán PPF Protec',
        subtitle: 'Giải pháp PPF tối ưu chi phí · Liên hệ để được báo giá theo dòng xe',
        rowHeader: 'Hạng mục',
        columns: [{ title: 'Giá tham khảo' }],
        rows: [
          {
            position: 'Nắp ca-pô',
            cells: [{ price: 'Liên hệ' }],
          },
          {
            position: 'Nắp ca-pô + 2 chắn bùn trước',
            cells: [{ price: 'Liên hệ' }],
          },
          {
            position: 'Full mũi xe (cản + nắp + chắn bùn)',
            cells: [{ price: 'Liên hệ' }],
          },
          {
            position: 'Full xe toàn thân',
            cells: [{ price: 'Liên hệ' }],
          },
          {
            position: 'Full xe + phủ Ceramic Coating',
            cells: [{ price: 'Liên hệ' }],
          },
        ],
      },
      {
        id: 'teckwrap-ppf',
        brands: ['TeckWrap'],
        title: 'Dán PPF TeckWrap',
        subtitle: 'Xuất xứ USA · Bảo hành 5 năm · Quà tặng: 20 phiếu rửa xe & chăm sóc PPF (3.600.000 đ) + PPF nội thất (3.600.000 đ) · G75 tặng kèm PPF đèn pha/hậu · Tặng kèm 1 máy thổi công suất lớn',
        rowHeader: 'Dòng xe',
        columns: [
          {
            title: 'Tiêu chuẩn',
            subtitle: 'X75 · 7.5 mils · Bóng >110% · Chống xước tốt · Trôi nước khá',
          },
          {
            title: 'Cao cấp',
            subtitle: 'G75 · 7.5 mils · Bóng >120% · Chống xước cực tốt · Trôi nước tốt',
          },
          {
            title: 'Đặc biệt',
            subtitle: 'S75+/BLK · 7.5 mils · Bóng >130% · Chống xước cực tốt · Trôi nước rất tốt',
          },
        ],
        rows: [
          {
            position: 'Large',
            cells: [
              { original: '43.000.000 đ', price: '28.000.000 đ' },
              { original: '57.300.000 đ', price: '40.700.000 đ' },
              { original: '69.300.000 đ', price: '49.500.000 đ' },
            ],
          },
          {
            position: 'XLarge',
            cells: [
              { original: '47.500.000 đ', price: '30.000.000 đ' },
              { original: '63.000.000 đ', price: '44.770.000 đ' },
              { original: '76.000.000 đ', price: '54.450.000 đ' },
            ],
          },
        ],
      },
      {
        id: 'gswf-ppf',
        brands: ['GSWF'],
        title: 'Dán PPF GSWF',
        subtitle: 'Xuất xứ USA · Bảo hành 7 năm',
        rowHeader: 'Dòng xe',
        columns: [
          {
            title: 'Siêu cấp',
            subtitle: 'ULTRA · 7.5 mils · Bóng >140% · Chống xước cực tốt · Trôi nước rất tốt',
          },
          {
            title: 'Thượng gia',
            subtitle: 'PLATINUM · 8 mils · Bóng >150% · Chống xước cực tốt · Trôi nước trọn đời',
          },
        ],
        rows: [
          {
            position: 'Medium',
            cells: [
              { original: '104.720.000 đ', price: '74.800.000 đ' },
              { original: '147.840.000 đ', price: '105.600.000 đ' },
            ],
          },
          {
            position: 'XLarge',
            cells: [
              { original: '132.300.000 đ', price: '94.380.000 đ' },
              { original: '172.900.000 đ', price: '123.500.000 đ' },
            ],
          },
        ],
      },
      {
        id: 'zappa-ppf',
        brands: ['Zappa'],
        title: 'Dán PPF Zappa',
        subtitle: 'Xuất xứ USA · TPU tự phục hồi vết xước · Bảo hành 5–10 năm theo dòng phim',
        rowHeader: 'Gói dán',
        columns: [
          { title: 'Medium' },
          { title: 'Large' },
          { title: 'X-Large' },
        ],
        rows: [
          { group: '1368 TPU Luxury' },
          {
            position: 'Full ngoại thất',
            total: true,
            cells: [
              { price: '20.000.000 đ' },
              { price: '22.000.000 đ' },
              { price: '24.000.000 đ' },
            ],
          },
          {
            position: 'Full nội thất',
            cells: [
              { price: '4.000.000 đ' },
              { price: '4.500.000 đ' },
              { price: '5.000.000 đ' },
            ],
          },
          { group: '1388 TPU Premium (8 mil)' },
          {
            position: 'Full ngoại thất',
            total: true,
            cells: [
              { price: '30.000.000 đ' },
              { price: '32.000.000 đ' },
              { price: '34.000.000 đ' },
            ],
          },
          {
            position: 'Full nội thất',
            cells: [
              { price: '5.000.000 đ' },
              { price: '5.500.000 đ' },
              { price: '6.000.000 đ' },
            ],
          },
          { group: '1398 TPU Eternity (12 mil)' },
          {
            position: 'Full ngoại thất',
            total: true,
            cells: [
              { price: '60.000.000 đ' },
              { price: '65.000.000 đ' },
              { price: '70.000.000 đ' },
            ],
          },
          {
            position: 'Full nội thất',
            cells: [
              { price: '6.000.000 đ' },
              { price: '7.000.000 đ' },
              { price: '8.000.000 đ' },
            ],
          },
        ],
        notes: [
          'Giá tham khảo theo phân khúc xe Medium / Large / X-Large; liên hệ để được khảo sát và báo giá chính xác theo dòng xe.',
        ],
      },
    ],
    galleryImages: [
      ...PPF_IMAGES['vkool-ppf'],
      ...PPF_IMAGES['protec-ppf'],
      ...PPF_IMAGES['teckwrap-ppf'],
      ...PPF_IMAGES['gswf-ppf'],
      ...PPF_IMAGES['zappa-ppf'],
    ],
  },

  {
    id: 'wrap',
    slug: 'wrap',
    label: 'Wrap Đổi Màu',
    labelEn: 'Color Change Wrap',
    description: 'Dán decal đổi màu ô tô tại Đà Nẵng — wrap đổi màu cao cấp: thay đổi diện mạo xe hoàn toàn, đa dạng bề mặt, giữ nguyên sơn gốc, có thể hoàn nguyên.',
    seo: {
      title: 'Dán Decal Đổi Màu Ô Tô Đà Nẵng | SaiGon Auto Art',
      description: 'Dán decal đổi màu ô tô tại Đà Nẵng: wrap Vinyl Frog, TeckWrap, Color PPF, giữ nguyên sơn gốc, có thể hoàn nguyên. Báo giá nhanh. Hotline 0935790790.',
      h1: 'Dán Decal Đổi Màu Ô Tô',
    },
    bannerImage: WRAP_IMAGES['vinyl-frog'][0],
    intro: `Wrap đổi màu cho phép thay đổi hoàn toàn diện mạo xe mà không cần sơn lại — sơn gốc được giữ nguyên 100% bên dưới. Đây là giải pháp được nhiều chủ xe lựa chọn khi muốn cá nhân hóa xe, thay đổi phong cách hoặc đơn giản là chán màu cũ mà không muốn mất đi màu sơn gốc.

Chất lượng wrap phụ thuộc rất lớn vào tay nghề thợ thi công — một bộ wrap đẹp cần đường cắt sạch, không bong mép, không nhăn tại các góc cạnh phức tạp. Thợ wrap tại SaiGon Auto Art được đào tạo chuyên sâu và thực hành trên nhiều dòng xe khác nhau trước khi nhận xe khách.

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
        id: 'vinyl-frog-kw-pro',
        brand: 'Vinyl Frog',
        name: 'Vinyl Frog KW PRO+',
        images: WRAP_IMAGES['vinyl-frog'],
        description: 'Gói wrap tiêu chuẩn với độ sâu màu lôi cuốn, bề mặt mịn, độ bóng cao và khả năng chống bám bẩn tốt. Lớp keo bám tốt giúp hạn chế lỗi mép trong quá trình sử dụng.',
        highlight: 'Bảo hành 4 năm',
      },
      {
        id: 'teckwrap-kw-ultra',
        brand: 'TeckWrap',
        name: 'TeckWrap KW ULTRA',
        images: WRAP_IMAGES['teckwrap-wrap'],
        description: 'Gói wrap cao cấp được lựa chọn nhiều nhất — màu sắc cao cấp, hiệu ứng nổi bật, ánh kim sâu, độ sâu màu rất cao và độ bền vượt trội.',
        highlight: 'Lựa chọn nhiều nhất',
      },
      {
        id: 'color-ppf-kw-signature',
        brand: 'Color PPF',
        name: 'Color PPF KW SIGNATURE',
        images: WRAP_IMAGES['color-ppf'],
        description: 'Đỉnh cao của wrap đổi màu kết hợp bảo vệ sơn — PPF màu tự phục hồi vết xước, chống ố, chống bám bẩn. Tặng 2 lần phủ Ceramic bề mặt PPF + PPF bảo vệ nội thất, ưu đãi khi đặt lịch trước.',
        highlight: 'Đỉnh cao · Bảo hành 6 năm',
      },
    ],
    priceNote: PRICE_NOTE,
    brands: [
      {
        id: 'vinyl-frog',
        name: 'Vinyl Frog',
        description: 'KW PRO+ · Bảo hành 4 năm',
        image: WRAP_IMAGES['vinyl-frog'][0],
        imageAlt: 'Vinyl Frog wrap – SaiGon Auto Art',
      },
      {
        id: 'teckwrap-wrap',
        name: 'TeckWrap',
        description: 'KW ULTRA · Bảo hành 5 năm',
        image: WRAP_IMAGES['teckwrap-wrap'][0],
        imageAlt: 'TeckWrap wrap – SaiGon Auto Art',
      },
      {
        id: 'color-ppf',
        name: 'Color PPF',
        description: 'KW SIGNATURE · Bảo hành 6 năm',
        image: WRAP_IMAGES['color-ppf'][0],
        imageAlt: 'Color PPF wrap – SaiGon Auto Art',
      },
    ],
    priceTables: [
      {
        id: 'vinyl-frog',
        brands: ['Vinyl Frog'],
        title: 'Dán Wrap Vinyl Frog – KW PRO+',
        subtitle: 'Tiêu chuẩn · Bảo hành 4 năm · Độ sâu màu lôi cuốn, bề mặt mịn, độ bóng cao, chống bám bẩn tốt, keo bám tốt hạn chế lỗi mép',
        rowHeader: 'Hạng mục',
        columns: [
          { title: 'Medium' },
          { title: 'Large' },
          { title: 'XLarge' },
        ],
        rows: [
          {
            position: 'Full xe',
            total: true,
            cells: [
              { price: '18.500.000 đ' },
              { price: '20.000.000 đ' },
              { price: '21.500.000 đ' },
            ],
          },
          {
            position: 'Nắp ca-pô / nóc xe',
            cells: [
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
            ],
          },
          {
            position: 'Wrap một phần / hiệu ứng đặc biệt',
            cells: [
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
            ],
          },
        ],
      },
      {
        id: 'teckwrap-wrap',
        brands: ['TeckWrap'],
        title: 'Dán Wrap TeckWrap – KW ULTRA',
        subtitle: 'Cao cấp (lựa chọn nhiều nhất) · Bảo hành 5 năm · Màu sắc cao cấp, hiệu ứng nổi bật, ánh kim sâu, độ sâu màu rất cao, độ bền cao',
        rowHeader: 'Hạng mục',
        columns: [
          { title: 'Medium' },
          { title: 'Large' },
          { title: 'XLarge' },
        ],
        rows: [
          {
            position: 'Full xe',
            total: true,
            cells: [
              { price: '21.500.000 đ' },
              { price: '22.500.000 đ' },
              { price: '23.500.000 đ' },
            ],
          },
          {
            position: 'Nắp ca-pô / nóc xe',
            cells: [
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
            ],
          },
          {
            position: 'Wrap một phần / hiệu ứng đặc biệt',
            cells: [
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
            ],
          },
        ],
      },
      {
        id: 'color-ppf',
        brands: ['Color PPF'],
        title: 'Dán Wrap Color PPF – KW SIGNATURE',
        subtitle: 'Đỉnh cao · Đổi màu + bảo vệ · Bảo hành 6 năm · PPF màu tự phục hồi vết xước, chống ố, chống bám bẩn · Tặng 2 lần phủ Ceramic bề mặt PPF + PPF bảo vệ nội thất, ưu đãi khi đặt lịch trước',
        rowHeader: 'Hạng mục',
        columns: [
          { title: 'Medium' },
          { title: 'Large' },
          { title: 'XLarge' },
        ],
        rows: [
          {
            position: 'Full xe',
            total: true,
            cells: [
              { price: '49.000.000 đ' },
              { price: '52.000.000 đ' },
              { price: '56.000.000 đ' },
            ],
          },
          {
            position: 'Nắp ca-pô / nóc xe',
            cells: [
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
            ],
          },
          {
            position: 'Wrap một phần / hiệu ứng đặc biệt',
            cells: [
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
              { price: 'Liên hệ' },
            ],
          },
        ],
      },
    ],
    galleryImages: [
      ...WRAP_IMAGES['vinyl-frog'],
      ...WRAP_IMAGES['teckwrap-wrap'],
      ...WRAP_IMAGES['color-ppf'],
    ],
  },

  {
    id: 'man-hinh',
    slug: 'man-hinh',
    label: 'Phụ Kiện & Thiết Bị',
    labelEn: 'Screen & Devices',
    description: 'Phụ kiện & thiết bị ô tô tại Đà Nẵng: nâng cấp màn hình Android, màn hình gối đầu, camera hành trình, camera 360 và Android Box — lắp đặt chính xác, không ảnh hưởng điện gốc, bảo hành rõ ràng.',
    seo: {
      title: 'Phụ Kiện & Thiết Bị Ô Tô Đà Nẵng | SaiGon Auto Art',
      description: 'Lắp màn hình Android, màn hình gối đầu, camera hành trình, camera 360, Android Box và phụ kiện ô tô tại Đà Nẵng. Bảo hành rõ ràng. Hotline 0935790790.',
      h1: 'Phụ Kiện & Thiết Bị Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=80',
    intro: `Màn hình và thiết bị công nghệ trên xe là hạng mục có nhiều lựa chọn trên thị trường — từ hàng Trung Quốc giá rẻ đến các thương hiệu chính hãng với bảo hành đầy đủ. Khác biệt lớn nhất không chỉ nằm ở chất lượng sản phẩm mà còn ở chất lượng lắp đặt: đấu dây sai có thể làm cháy cầu chì, mất tính năng an toàn xe hoặc gây lỗi hệ thống CAN bus trên xe hiện đại.

Tại SaiGon Auto Art, chúng tôi chỉ sử dụng thiết bị được thiết kế riêng cho từng dòng xe — không dùng adapter chung chung. Mỗi kết nối đều được kiểm tra chức năng đầy đủ sau lắp đặt: tín hiệu lùi xe, cảm biến đỗ xe, kết nối điều hướng vô lăng, âm lượng đúng nguồn.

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
    priceNote: PRICE_NOTE,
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
    slug: 'cham-soc-detailing',
    label: 'Detailing',
    labelEn: 'Detailing & Ceramic Coating',
    description: 'Chăm sóc và detailing ô tô tại Đà Nẵng — làm mới và bảo vệ xe toàn diện với gói Detailing chi tiết 8 bước hoặc các hạng mục vệ sinh, phục hồi làm riêng theo nhu cầu.',
    seo: {
      title: 'Chăm Sóc & Detailing Ô Tô Đà Nẵng | SaiGon Auto Art',
      description: 'Chăm sóc và detailing ô tô tại Đà Nẵng: gói Detailing 8 bước, dọn nội thất, vệ sinh khoang máy, đánh bóng sơn, vệ sinh điều hòa. Hotline 0935790790.',
      h1: 'Chăm Sóc Và Detailing Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1400&q=80',
    intro: `Detailing không đơn thuần là rửa xe — đó là quy trình làm sạch, phục hồi và bảo vệ xe toàn diện từ cabin, khoang máy, kính xe, điều hòa cho đến bề mặt sơn và gầm xe.

Gói Detailing chi tiết 8 bước tại SaiGon Auto Art thực hiện đầy đủ: dọn nội thất chi tiết kết hợp dưỡng da và khử khuẩn Ozone, vệ sinh khoang máy, tẩy ố kính, tẩy nhựa đường, đánh bóng hiệu chỉnh sơn, vệ sinh khoang điều hòa bằng máy nội soi, rửa gầm và rửa xe chi tiết nhiều công đoạn.

Bên cạnh gói tổng thể, khách hàng có thể chọn từng hạng mục làm riêng theo nhu cầu như chăm sóc ngoại thất, phục hồi & bảo vệ sơn, chăm sóc kính & đèn, phục hồi nội thất, vệ sinh khoang máy – gầm xe hay hệ thống điều hòa.`,
    benefits: [
      'Quy trình 8 bước bài bản, làm sạch sâu từ nội thất, khoang máy đến gầm xe',
      'Dưỡng da, phục hồi nội thất, khử mùi và khử khuẩn cabin bằng máy Ozone',
      'Tẩy sạch ố kính, nhựa đường và bụi bẩn cứng đầu bám trên bề mặt xe',
      'Vệ sinh điều hòa bằng máy nội soi giúp kiểm tra trực quan dàn lạnh',
      'Đánh bóng hiệu chỉnh xước xoáy, khôi phục độ bóng bề mặt sơn',
      'Linh hoạt chọn gói 8 bước tổng thể hoặc từng hạng mục làm riêng',
    ],
    target: 'Phù hợp cho xe mới muốn chăm sóc giữ bền đẹp, xe đã sử dụng lâu cần làm sạch sâu và làm mới toàn diện, hoặc xe cần xử lý riêng một hạng mục cụ thể.',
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
    priceNote: PRICE_NOTE,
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

  {
    id: 'cach-am-chong-on',
    slug: 'cach-am-chong-on',
    label: 'Cách Âm',
    labelEn: 'Soundproofing',
    description: 'Cách âm chống ồn ô tô tại Đà Nẵng: dán cách âm sàn, cửa, trần, hốc bánh, capo bằng vật liệu DrARTEX và Vibrofiltr — giảm ồn rung, chống nóng cabin hiệu quả.',
    seo: {
      title: 'Cách Âm Chống Ồn Ô Tô Đà Nẵng | SaiGon Auto Art',
      description: 'Cách âm chống ồn ô tô tại Đà Nẵng: dán cách âm cửa, sàn, trần, hốc bánh, capo bằng DrARTEX (Nga) & Vibrofiltr. Giảm ồn, báo giá rõ. Hotline 0935790790.',
      h1: 'Cách Âm Chống Ồn Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1400&q=80',
    intro: `Cách âm chống ồn là hạng mục quyết định trực tiếp đến cảm giác êm ái khi lái xe — đặc biệt với xe chạy nhiều trên quốc lộ, xe gia đình có trẻ nhỏ hoặc xe cần nâng cấp hệ thống âm thanh. Tiếng ồn từ mặt đường, động cơ, gió và rung động cánh cửa đi vào cabin qua nhiều đường khác nhau, nên cách âm hiệu quả cần xử lý đúng vị trí chủ lực thay vì dán tràn lan.

Tại SaiGon Auto Art, chúng tôi sử dụng vật liệu chính hãng DrARTEX (Nga) và Vibrofiltr (châu Âu) — có nguồn gốc rõ ràng, không mùi, không độc hại và bền theo thời gian. Với mỗi vị trí như sàn, cửa, trần, hốc bánh hay nắp capo, kỹ thuật viên tư vấn cấu hình lớp vật liệu phù hợp với loại ồn cần xử lý.

Trước khi dán, toàn bộ bề mặt được vệ sinh và xử lý kỹ để vật liệu bám chắc, không bong tróc sau thời gian sử dụng. Chúng tôi tư vấn thẳng thắn theo nhu cầu thực tế — nhiều xe chỉ cần xử lý cánh cửa hoặc sàn xe là đã cải thiện rõ rệt, không nhất thiết phải làm full xe.`,
    benefits: [
      'Giảm ồn rung từ mặt đường, động cơ và tiếng gió vào cabin',
      'Vật liệu DrARTEX (Nga) & Vibrofiltr (châu Âu) chính hãng, không mùi',
      'Tư vấn đúng vị trí chủ lực theo loại ồn thực tế của từng xe',
      'Hỗ trợ giảm nóng cabin, cải thiện hiệu quả hệ thống điều hòa',
      'Vệ sinh và xử lý bề mặt kỹ trước khi dán — không bong tróc',
      'Báo giá rõ ràng theo phân khúc xe và hạng mục lựa chọn',
    ],
    target: 'Phù hợp cho xe chạy nhiều trên đường lớn, xe gia đình muốn cabin êm ái hơn, hoặc xe nâng cấp âm thanh cần nền tĩnh để hệ thống phát huy tối đa.',
    products: [
      {
        id: 'drartex',
        brand: 'DrARTEX',
        name: 'Cách âm DrARTEX (Made in Russia)',
        image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&q=75',
        description: 'Vật liệu DrARTEX Gold HD, Baffle Plus và Integra — kết hợp các lớp giảm rung, tiêu âm và cách nhiệt cho sàn, cửa, trần, hốc bánh và capo. Bảo hành trọn đời.',
        highlight: 'Bảo hành trọn đời',
      },
      {
        id: 'vibrofiltr',
        brand: 'Vibrofiltr',
        name: 'Cách âm Vibrofiltr (châu Âu)',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=75',
        description: 'Vật liệu châu Âu giảm rung và cách âm, không mùi, không độc hại, chịu nhiệt tới 140°C, chống nước, chống ẩm, bền đến 20 năm.',
        highlight: 'Bền đến 20 năm',
      },
    ],
    priceNote: PRICE_NOTE,
    prices: [
      { item: 'Cách âm 4 cánh cửa (DrARTEX)', price: 'Liên hệ' },
      { item: 'Cách âm sàn xe', price: 'Liên hệ' },
      { item: 'Cách âm trần xe', price: 'Liên hệ' },
      { item: 'Cách âm hốc bánh, lồng vè', price: 'Liên hệ' },
      { item: 'Cách âm full xe (cửa + sàn + trần + hốc bánh)', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    ],
  },

  {
    id: 'noi-that',
    slug: 'noi-that',
    label: 'Nội Thất',
    labelEn: 'Interior',
    description: 'Nội thất ô tô tại Đà Nẵng: bọc ghế da Nappa, sàn Limousine cắt CNC, ghế thương gia, trần sao LED và đèn viền — thi công thủ công tỉ mỉ theo từng xe.',
    seo: {
      title: 'Nội Thất Ô Tô Đà Nẵng – Bọc Ghế Da | SaiGon Auto Art',
      description: 'Nội thất ô tô tại Đà Nẵng: bọc ghế da Nappa, sàn Limousine cắt CNC, ghế thương gia, trần sao LED, đèn viền. Thi công tỉ mỉ theo xe. Hotline 0935790790.',
      h1: 'Nội Thất Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80',
    intro: `Nội thất là không gian bạn tiếp xúc trực tiếp mỗi ngày — và chất lượng thi công nội thất thể hiện rõ nhất qua những chi tiết nhỏ: đường chỉ may thẳng hay lệch, da bọc có căng đều hay nhăn tại góc, thảm sàn có khớp chuẩn hay bị nhô lên ở mép.

Tại SaiGon Auto Art, mỗi hạng mục nội thất đều được thực hiện thủ công bởi thợ có kinh nghiệm — không dùng súng bắn keo ẩu, không bỏ qua công đoạn căn chỉnh. Trước khi bọc ghế da, chúng tôi kiểm tra kỹ hệ thống sưởi, massage và điều chỉnh điện của ghế để đảm bảo giữ nguyên toàn bộ tính năng gốc sau khi bọc xong.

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
    priceNote: PRICE_NOTE,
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
    label: 'Ngoại Thất',
    labelEn: 'Exterior',
    description: 'Độ ngoại thất ô tô tại Đà Nẵng: body kit, cản thể thao, mâm lốp, độ đèn LED, ống xả, bệ bước điện, cửa hít — kiểm tra fit thực tế trước khi thi công.',
    seo: {
      title: 'Độ Ngoại Thất Ô Tô Đà Nẵng – Body Kit, Đèn | SaiGon Auto Art',
      description: 'Nâng cấp ngoại thất ô tô tại Đà Nẵng: body kit, cản thể thao, mâm forged, độ đèn Bi-LED, ống xả, bệ bước điện, cửa hít. Kiểm tra fit. Hotline 0935790790.',
      h1: 'Độ Ngoại Thất Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1400&q=80',
    intro: `Nâng cấp ngoại thất là cách thay đổi diện mạo chiếc xe rõ rệt nhất mà không ảnh hưởng đến sơn gốc hay kết cấu thân xe. Từ body kit, cản thể thao, mâm lốp đến hệ thống đèn, ống xả và các tiện ích như bệ bước điện, cửa hít — mỗi hạng mục đều tác động trực tiếp đến vẻ ngoài và trải nghiệm sử dụng xe.

Tại SaiGon Auto Art, với body kit và mâm xe, chúng tôi kiểm tra khả năng lắp vừa của từng bộ phận trên xe thực tế trước khi khách chốt đơn — tránh tình trạng mua về không lắp được hoặc phải chỉnh sửa thêm phát sinh chi phí. Mẫu mã, màu sắc và bề mặt được tư vấn theo phong cách riêng của từng chủ xe.

Với đèn và ống xả, kỹ thuật viên đấu nối đúng chuẩn, đảm bảo ánh sáng đạt yêu cầu và âm thanh thể thao mà vẫn giữ được độ bền của hệ thống. Toàn bộ chi phí được thống nhất trước khi thi công, không phát sinh.`,
    benefits: [
      'Kiểm tra khả năng fit của body kit trên xe thực tế trước khi chốt',
      'Tư vấn mẫu mã, màu sắc phù hợp phong cách từng dòng xe',
      'Sản phẩm chính hãng từ thương hiệu uy tín, có xuất xứ rõ ràng',
      'Thi công đúng chuẩn, căn chỉnh gọn gàng từng chi tiết',
      'Thợ có kinh nghiệm thực tế với nhiều dòng xe khác nhau',
      'Bảo hành công lắp đặt, hỗ trợ điều chỉnh sau bàn giao',
    ],
    target: 'Phù hợp cho chủ xe muốn thay đổi diện mạo, cá nhân hóa phong cách hoặc nâng cấp trang thiết bị ngoại thất cho xe.',
    products: [
      {
        id: 'body-kit',
        brand: 'Body Kit & Mâm Xe',
        name: 'Body Kit, Spoiler, Mâm',
        image: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
        description: 'Body kit thể thao, cánh gió spoiler và mâm xe forged/cast từ BBS, Rays, Work, Enkei. Kiểm tra fit thực tế trên xe trước khi chốt đơn — không để khách mua hàng rồi phát sinh chi phí chỉnh sửa.',
        highlight: 'Kiểm tra fit trước khi chốt',
      },
      {
        id: 'den-do',
        brand: 'Độ Đèn',
        name: 'Đèn LED, Bi-LED, Angel Eyes',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
        description: 'Nâng cấp đèn Bi-LED, đèn trợ sáng, bóng LED Bulbtek và Angel Eyes — ánh sáng trắng chuẩn, đấu dây an toàn, không ảnh hưởng hệ thống điện gốc.',
        highlight: 'Ánh sáng chuẩn, đấu dây an toàn',
      },
      {
        id: 'ong-xa',
        brand: 'Ống Xả',
        name: 'Ống xả thể thao',
        image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        description: 'Pô on/off thể thao, ống xả catback và đuôi xả 2/4 nòng — âm thanh trầm ấm đúng chất, lắp đúng fit theo từng dòng xe.',
        highlight: 'Âm trầm, đúng fit',
      },
    ],
    priceNote: PRICE_NOTE,
    prices: [
      { item: 'Lắp body kit (công lắp)', price: 'Liên hệ' },
      { item: 'Thay mâm xe (4 cái, không tính mâm)', price: 'Liên hệ' },
      { item: 'Độ đèn Bi-LED (1 cặp)', price: 'Liên hệ' },
      { item: 'Ống xả thể thao / catback', price: 'Liên hệ' },
      { item: 'Bệ bước điện', price: 'Liên hệ' },
      { item: 'Cửa hít', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80',
      'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=800&q=80',
    ],
  },

  {
    id: 'khung-gam',
    slug: 'khung-gam',
    label: 'Khung Gầm',
    labelEn: 'Chassis',
    description: 'Nâng cấp khung gầm ô tô tại Đà Nẵng: thanh giằng, phuộc coilover, phanh hiệu suất, phủ gầm, hóa nhựa lồng vè — tư vấn kỹ thuật, cân bằng thước lái sau lắp đặt.',
    seo: {
      title: 'Nâng Cấp Khung Gầm Ô Tô Đà Nẵng | SaiGon Auto Art',
      description: 'Nâng cấp khung gầm ô tô tại Đà Nẵng: thanh giằng, phuộc coilover, phanh hiệu suất, phủ gầm, hóa nhựa lồng vè. Cân bằng thước lái. Hotline 0935790790.',
      h1: 'Nâng Cấp Khung Gầm Ô Tô',
    },
    bannerImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=80',
    intro: `Nâng cấp khung gầm không chỉ là thay đổi cảm giác lái — một số hạng mục ảnh hưởng trực tiếp đến an toàn và khả năng vận hành của xe. Chính vì vậy, chúng tôi không thi công theo kiểu "khách yêu cầu gì làm nấy" mà luôn tư vấn kỹ về tính phù hợp với từng dòng xe và mục đích sử dụng thực tế.

Với phuộc nâng cấp, chúng tôi kiểm tra độ mòn của phuộc gốc, tư vấn loại phuộc phù hợp (nâng cứng, coilover điều chỉnh, hay chỉ cần thay lò xo) và cân bằng thước lái (wheel alignment) sau khi lắp đặt — đây là bước thường bị bỏ qua nhưng bắt buộc để xe chạy thẳng và không ăn lốp lệch.

Với thanh giằng, phanh hiệu suất, phủ gầm và hóa nhựa lồng vè, mỗi hạng mục đều được lựa chọn theo nhu cầu vận hành thực tế: tăng độ cứng thân xe khi vào cua, cải thiện khả năng dừng, bảo vệ gầm khỏi đá bắn và hóa chất. Sản phẩm chính hãng, thi công đúng tiêu chuẩn và bảo hành công lắp đặt rõ ràng.`,
    benefits: [
      'Tư vấn kỹ thuật trung thực — không lắp những gì không phù hợp với xe',
      'Cân bằng thước lái (wheel alignment) sau khi thay phuộc — bắt buộc, không bỏ qua',
      'Kiểm tra độ mòn phuộc gốc, tư vấn đúng loại phuộc phù hợp',
      'Sản phẩm chính hãng từ thương hiệu uy tín, có xuất xứ rõ ràng',
      'Thợ có kinh nghiệm thực tế với nhiều dòng xe khác nhau',
      'Bảo hành công lắp đặt, hỗ trợ điều chỉnh sau bàn giao',
    ],
    target: 'Phù hợp cho người yêu thích lái xe thể thao, muốn nâng cao khả năng vận hành, độ bền và an toàn của hệ thống gầm.',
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
        id: 'phanh',
        brand: 'Phanh',
        name: 'Phanh hiệu suất / Big Brake Kit',
        image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        imageBefore: 'https://images.unsplash.com/photo-1569008396030-54efb8b0df1d?w=600&q=75',
        imageAfter: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
        description: 'Má phanh hiệu suất, đĩa phanh khoan rãnh và big brake kit Brembo — lực dừng ổn định, kiểm soát tốt hơn khi chạy nhanh hoặc đường đèo.',
        highlight: 'Dừng chắc, kiểm soát tốt',
      },
    ],
    priceNote: PRICE_NOTE,
    prices: [
      { item: 'Lắp thanh giằng tháp phuộc trước', price: 'Liên hệ' },
      { item: 'Lắp bộ phuộc nâng cấp (4 cái + alignment)', price: 'Liên hệ' },
      { item: 'Lắp bộ coilover + chỉnh thước lái', price: 'Liên hệ' },
      { item: 'Phủ gầm cao su non + bảo vệ pô', price: 'Liên hệ' },
      { item: 'Hóa nhựa lồng vè', price: 'Liên hệ' },
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    ],
  },
]
