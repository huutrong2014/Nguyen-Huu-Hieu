import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'pho-nhi-song-ha-giang-banh-357g',
    category: 'TraLenMen',
    type: 'fermented',
    fermentationGroup: 'raw',
    form: 'cake',
    name: {
      vi: 'Phổ nhĩ sống Hà Giang bánh 357g',
      en: 'Ha Giang Raw Pu-erh Style Tea Cake 357g',
      zh: '河江生普风格茶饼 357g'
    },
    shortDescription: {
      vi: 'Được ép từ những búp chè Shan Tuyết cổ thụ hoang dã, lưu giữ hương vị tinh khôi của sương ngàn và khả năng biến đổi hương vị theo thời gian.',
      en: 'Pressed from wild ancient Shan Tuyet tea buds, preserving the pristine flavor of mist and the ability to age beautifully over time.',
      zh: '由野生古树雪山茶芽压制而成，保留了云雾的纯洁风味和随时间陈化的能力。'
    },
    price: 1250000,
    unit: 'bánh',
    weight: 357,
    origin: 'Hà Giang, Việt Nam',
    harvestYear: 2021,
    pressingYear: 2022,
    flavorNotes: {
      vi: ['Hương hoa phong lan', 'Vị chát dịu', 'Hậu ngọt sâu', 'Hương rừng nguyên sinh'],
      en: ['Orchid aroma', 'Mild astringency', 'Deep sweet aftertaste', 'Primeval forest scent'],
      zh: ['兰花香', '微涩', '回甘深邃', '原始森林气息']
    },
    brewingGuide: {
      vi: 'Nhiệt độ nước 90-95°C, tráng trà nhanh 5 giây, các tuần trà sau mỗi lần hãm 10-15 giây.',
      en: 'Water temperature 90-95°C, quick rinse for 5s, steep subsequent infusions for 10-15s.',
      zh: '水温 90-95°C，快速洗茶 5 秒，随后每次冲泡 10-15 秒。'
    },
    storageGuide: {
      vi: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và mùi lạ.',
      en: 'Store in a dry, cool place away from direct sunlight and strong odors.',
      zh: '存放在干燥凉爽的地方，避免阳光直射和异味。'
    },
    images: ['https://images.unsplash.com/photo-1576092762791-dd9e2220abd4?auto=format&fit=crop&q=80&w=800'],
    tags: ['raw', 'cake', 'premium'],
    isFeatured: true,
    isWholesaleAvailable: true,
    isExportAvailable: true
  },
  {
    id: 'p2',
    slug: 'pho-nhi-chin-ha-giang-banh-357g',
    category: 'TraLenMen',
    type: 'fermented',
    fermentationGroup: 'ripe',
    form: 'cake',
    name: {
      vi: 'Phổ nhĩ chín Hà Giang bánh 357g',
      en: 'Ha Giang Ripe Pu-erh Style Tea Cake 357g',
      zh: '河江熟普风格茶饼 357g'
    },
    shortDescription: {
      vi: 'Lên men hoàn toàn, mang đến sắc nước nâu đỏ óng ánh, vị êm dịu gọt ngào, không chát, phù hợp thưởng thức bất kỳ lúc nào.',
      en: 'Fully fermented, yielding a deep red liquor with a smooth, sweet taste free of astringency, perfect for anytime enjoyment.',
      zh: '完全发酵，汤色红褐透亮，口感顺滑甘甜不涩，适合随时品饮。'
    },
    price: 950000,
    unit: 'bánh',
    weight: 357,
    origin: 'Hà Giang, Việt Nam',
    harvestYear: 2020,
    pressingYear: 2021,
    flavorNotes: {
      vi: ['Hương gỗ mộc', 'Vị ngọt êm', 'Mùi trầm thổ', 'Chất nước dày'],
      en: ['Woody notes', 'Smooth sweetness', 'Earthy aroma', 'Thick texture'],
      zh: ['木香', '顺滑回甜', '陈香', '汤感厚实']
    },
    brewingGuide: {
      vi: 'Nhiệt độ nước 95-100°C, tráng trà 10s. Hãm các lần đầu 15s, có thể pha kéo dài qua nhiều nước.',
      en: 'Water 95-100°C, rinse for 10s. Steep first few infusions for 15s. Enjoy through multiple steeps.',
      zh: '水温 95-100°C，洗茶 10 秒。初次冲泡 15 秒，耐泡。'
    },
    storageGuide: {
      vi: 'Để nơi khô ráo, thoáng mát, tiếp xúc nhẹ với không khí để trà tiếp tục chuyển hóa.',
      en: 'Keep dry and cool, with slight air exposure to allow natural aging.',
      zh: '保持干燥凉爽，轻微接触空气以助于自然转化。'
    },
    images: ['https://images.unsplash.com/photo-1596781216503-4cacaab07212?auto=format&fit=crop&q=80&w=800'],
    tags: ['ripe', 'cake', 'daily'],
    isFeatured: true,
    isWholesaleAvailable: true,
    isExportAvailable: true
  },
  {
    id: 'p3',
    slug: 'tra-len-men-ha-giang-dang-roi-200g',
    category: 'TraLenMen',
    type: 'fermented',
    fermentationGroup: 'ripe',
    form: 'loose',
    name: {
      vi: 'Trà lên men Hà Giang dạng rời 200g',
      en: 'Ha Giang Fermented Loose Leaf Tea 200g',
      zh: '河江散装发酵茶 200g'
    },
    shortDescription: {
      vi: 'Dạng trà rời tiện dụng cho người mới tiếp cận trà lên men. Nước trà nâu đỏ, hậu ngọt trầm buồn của núi rừng.',
      en: 'Convenient loose leaf form for newcomers. Deep red liquor with a profound sweetness echoing the mountains.',
      zh: '方便的散茶形式，适合发酵茶新手。红褐汤色，带有高山的深沉回甘。'
    },
    price: 450000,
    unit: 'hộp',
    weight: 200,
    origin: 'Hà Giang, Việt Nam',
    harvestYear: 2022,
    flavorNotes: {
      vi: ['Vị êm', 'Hậu ngọt', 'Dễ pha', 'Mộc mạc'],
      en: ['Smooth', 'Sweet aftertaste', 'Easy to brew', 'Rustic'],
      zh: ['顺滑', '回甜', '易冲泡', '质朴']
    },
    brewingGuide: {
      vi: 'Nước 95°, hãm 15-20s. Rất dễ pha ngay cả trong môi trường văn phòng.',
      en: 'Water 95°C, steep 15-20s. Easy to brew, even in an office setting.',
      zh: '水温 95°C，冲泡 15-20 秒。非常适合办公室冲泡。'
    },
    storageGuide: {
      vi: 'Đóng kỹ nắp hộp sau khi dùng.',
      en: 'Seal the container tightly after use.',
      zh: '使用后请盖紧包装。'
    },
    images: ['https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&q=80&w=800'],
    tags: ['loose', 'convenient'],
    isFeatured: false,
    isWholesaleAvailable: true,
    isExportAvailable: true
  },
  {
    id: 'p4',
    slug: 'tra-banh-shan-tuyet-co-thu-100g',
    category: 'TraLenMen',
    type: 'fermented',
    fermentationGroup: 'raw',
    form: 'cake',
    name: {
      vi: 'Trà bánh Shan Tuyết cổ thụ 100g',
      en: 'Ancient Shan Tuyet Tea Mini Cake 100g',
      zh: '古树雪山茶小饼 100g'
    },
    shortDescription: {
      vi: 'Bánh trà nhỏ tinh tế, phù hợp làm quà tặng nhỏ hoặc thử nghiệm hương vị trà sống.',
      en: 'Exquisite mini tea cake, perfect as a small gift or to sample raw style tea flavors.',
      zh: '精致的小茶饼，适合作为小礼品或品尝生茶风味。'
    },
    price: 380000,
    unit: 'bánh',
    weight: 100,
    origin: 'Hà Giang, Việt Nam',
    harvestYear: 2023,
    pressingYear: 2023,
    flavorNotes: {
      vi: ['Tươi mới', 'Hoa dại', 'Thanh mát'],
      en: ['Fresh', 'Wildflower', 'Cool & refreshing'],
      zh: ['鲜爽', '野花', '清凉']
    },
    brewingGuide: {
      vi: 'Nước 90°, hãm 10s.',
      en: 'Water 90°C, steep 10s.',
      zh: '水温 90°C，冲泡 10 秒。'
    },
    storageGuide: {
      vi: 'Bảo quản nơi thoáng mát.',
      en: 'Store in a cool, ventilated place.',
      zh: '存放于阴凉通风处。'
    },
    images: ['https://images.unsplash.com/photo-1563822249548-9a72b6353d2e?auto=format&fit=crop&q=80&w=800'],
    tags: ['mini', 'raw', 'gift'],
    isFeatured: true,
    isWholesaleAvailable: true,
    isExportAvailable: true
  },
  {
    id: 'p5',
    slug: 'hop-qua-tra-len-men-ha-giang',
    category: 'QuaTang',
    type: 'fermented',
    form: 'box',
    name: {
      vi: 'Hộp quà Trà Lên Men Hà Giang Cao Cấp',
      en: 'Premium Ha Giang Fermented Tea Gift Box',
      zh: '高级河江发酵茶礼盒'
    },
    shortDescription: {
      vi: 'Lựa chọn tinh tế thay lời tri ân, thiết kế mộc mạc mang dấu ấn văn hóa vùng cao.',
      en: 'An elegant selection as a token of gratitude, featuring a rustic design that embodies highland culture.',
      zh: '表达感激之情的精美之选，质朴的设计体现了高山文化印记。'
    },
    price: 1850000,
    unit: 'hộp',
    weight: 714, // 2 cakes
    origin: 'Hà Giang, Việt Nam',
    flavorNotes: {
      vi: ['Tinh tế', 'Đa dạng', 'Sang trọng'],
      en: ['Elegant', 'Diverse', 'Luxurious'],
      zh: ['优雅', '多样的', '奢华']
    },
    brewingGuide: {
      vi: 'Xem chi tiết trong sổ tay thưởng trà đi kèm.',
      en: 'See instructions in the included tea tasting guide.',
      zh: '请参阅随附的品茶指南。'
    },
    storageGuide: {
      vi: 'Bảo quản nguyên trong hộp ở nhiệt độ phòng.',
      en: 'Store in the original box at room temperature.',
      zh: '将茶叶原样保存在室温下的礼盒中。'
    },
    images: ['https://images.unsplash.com/photo-1549646549-b3a164f7b6d1?auto=format&fit=crop&q=80&w=800'],
    tags: ['gift', 'premium'],
    isFeatured: true,
    isWholesaleAvailable: true,
    isExportAvailable: false
  },
  {
    id: 'p6',
    slug: 'combo-truyen-thong-song-chin',
    category: 'Combo',
    type: 'fermented',
    form: 'combo',
    name: {
      vi: 'Combo Tinh Hoa: Sống & Chín',
      en: 'Essence Combo: Raw & Ripe',
      zh: '精华组合：生普与熟普'
    },
    shortDescription: {
      vi: 'Trải nghiệm trọn vẹn 2 sắc thái của trà lên men Hà Giang trong cùng 1 gói sản phẩm.',
      en: 'Experience both facets of Ha Giang fermented tea in one package.',
      zh: '在一个包装中完整体验河江发酵茶的两种风貌。'
    },
    price: 2100000,
    oldPrice: 2200000,
    unit: 'combo',
    weight: 714,
    origin: 'Hà Giang, Việt Nam',
    flavorNotes: {
      vi: ['Hoà quyện', 'Phong phú'],
      en: ['Harmonious', 'Rich'],
      zh: ['和谐', '丰富']
    },
    brewingGuide: {
      vi: 'Nên dùng 2 ấm trà riêng biệt để pha trà sống và chín.',
      en: 'We recommend using separate teapots for raw and ripe teas.',
      zh: '建议使用单独的茶壶冲泡生茶和熟茶。'
    },
    storageGuide: {
      vi: 'Có thể lưu trữ cùng nhau trong môi trường khô ráo.',
      en: 'Can be stored together in a dry environment.',
      zh: '可以一起存放在干燥的环境中。'
    },
    images: ['https://images.unsplash.com/photo-1594631252845-29fc4cc8cbf9?auto=format&fit=crop&q=80&w=800'],
    tags: ['combo', 'value'],
    isFeatured: false,
    isWholesaleAvailable: false,
    isExportAvailable: false
  },
  {
    id: 'p7',
    slug: 'tra-shan-tuyet-xanh',
    category: 'TraXanh',
    type: 'green',
    form: 'loose',
    name: {
      vi: 'Trà Shan Tuyết Xanh Lục',
      en: 'Shan Tuyet Green Tea',
      zh: '雪山绿茶'
    },
    shortDescription: {
      vi: 'Dòng trà xanh truyền thống, sao chảo thủ công, lưu giữ trọn vẹn vị chát êm và hương cốm ngọc.',
      en: 'Traditional hand-pan-fired green tea, preserving full mild astringency and young rice aroma.',
      zh: '传统的手工炒青绿茶，完整保留了温和的收敛感和糯米香。'
    },
    price: 350000,
    unit: 'túi',
    weight: 100,
    origin: 'Hà Giang, Việt Nam',
    flavorNotes: {
      vi: ['Hương cốm', 'Chát êm', 'Thơm lừng'],
      en: ['Young rice aroma', 'Mild astringency', 'Fragrant'],
      zh: ['糯米香', '微涩', '浓香']
    },
    brewingGuide: {
      vi: 'Nước 85°C, hãm 15s.',
      en: 'Water 85°C, steep 15s.',
      zh: '水温 85°C，冲泡 15 秒。'
    },
    storageGuide: {
      vi: 'Bọc kín, có thể bảo quản ngăn mát tủ lạnh.',
      en: 'Seal well, can be kept in the refrigerator.',
      zh: '密封好，可存放在冰箱中。'
    },
    images: ['https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800'],
    tags: ['green', 'traditional'],
    isFeatured: false,
    isWholesaleAvailable: true,
    isExportAvailable: true
  },
  {
    id: 'p8',
    slug: 'hong-tra-shan-tuyet',
    category: 'HongTra',
    type: 'black',
    form: 'loose',
    name: {
      vi: 'Hồng Trà Shan Tuyết',
      en: 'Shan Tuyet Black Tea',
      zh: '雪山红茶'
    },
    shortDescription: {
      vi: 'Lên men oxy hoá hoàn toàn, mang đến sắc nước hổ phách, hương mật ong tự nhiên ngọt ngào.',
      en: 'Fully oxidized, yielding an amber liquor and natural sweet honey aroma.',
      zh: '全发酵，汤色琥珀，散发天然甜美的蜂蜜香。'
    },
    price: 420000,
    unit: 'túi',
    weight: 100,
    origin: 'Hà Giang, Việt Nam',
    flavorNotes: {
      vi: ['Mật ong', 'Hoa quả chín', 'Ngọt ngào'],
      en: ['Honey', 'Ripe fruit', 'Sweet'],
      zh: ['蜂蜜', '熟果香', '香甜']
    },
    brewingGuide: {
      vi: 'Nước 90-95°C, hãm 20-30s.',
      en: 'Water 90-95°C, steep 20-30s.',
      zh: '水温 90-95°C，冲泡 20-30 秒。'
    },
    storageGuide: {
      vi: 'Bảo quản nhiệt độ phòng, tránh ánh sáng trực tiếp.',
      en: 'Store at room temperature away from direct light.',
      zh: '室温保存，避免直射光。'
    },
    images: ['https://images.unsplash.com/photo-1610636287903-82098696ecdd?auto=format&fit=crop&q=80&w=800'],
    tags: ['black', 'sweet'],
    isFeatured: true,
    isWholesaleAvailable: true,
    isExportAvailable: true
  }
];
