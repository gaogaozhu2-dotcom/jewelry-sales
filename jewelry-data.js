// ==================== 珠宝产品数据库（500款）====================

const JewelryDatabase = {
    // 产品分类定义
    categories: {
        ring: { name: '戒指', subTypes: ['求婚钻戒', '结婚对戒', '时尚戒指', '男士戒指', '宝石戒指'] },
        necklace: { name: '项链', subTypes: ['钻石项链', '宝石吊坠', '珍珠项链', '金项链', '时尚项链'] },
        earring: { name: '耳环', subTypes: ['钻石耳钉', '宝石耳坠', '珍珠耳环', '黄金耳饰', '时尚耳环'] },
        bracelet: { name: '手镯/手链', subTypes: ['黄金手镯', '钻石手链', '宝石手链', '珍珠手链', '时尚手链'] },
        brooch: { name: '胸针', subTypes: ['宝石胸针', '珍珠胸针', '钻石胸针', '时尚胸针'] }
    },
    
    // 材质定义
    materials: {
        gold24k: { name: '24K黄金', desc: '纯金材质，保值传世', priceBase: 500 },
        gold18k: { name: '18K金', desc: '硬度适中，镶嵌首选', priceBase: 400 },
        platinum: { name: '铂金', desc: '永恒不变，稀有珍贵', priceBase: 350 },
        whiteGold: { name: '白金', desc: '时尚优雅，光泽持久', priceBase: 380 },
        roseGold: { name: '玫瑰金', desc: '浪漫温馨，时尚百搭', priceBase: 380 }
    },
    
    // 宝石类型
    gemstones: {
        diamond: { name: '钻石', desc: '永恒的象征', meanings: ['永恒', '纯洁', '坚贞'] },
        ruby: { name: '红宝石', desc: '爱情之石', meanings: ['热情', '爱情', '勇气'] },
        sapphire: { name: '蓝宝石', desc: '智慧与忠诚', meanings: ['智慧', '忠诚', '高贵'] },
        emerald: { name: '祖母绿', desc: '生命与希望', meanings: ['希望', '生命', '和平'] },
        jade: { name: '翡翠', desc: '东方瑰宝', meanings: ['平安', '福气', '健康'] },
        pearl: { name: '珍珠', desc: '温润优雅', meanings: ['优雅', '纯洁', '圆满'] },
        amethyst: { name: '紫水晶', desc: '智慧与灵性', meanings: ['智慧', '宁静', '灵性'] },
        topaz: { name: '黄水晶', desc: '财富与活力', meanings: ['财富', '自信', '活力'] },
        aquamarine: { name: '海蓝宝石', desc: '海洋的祝福', meanings: ['平静', '勇气', '清澈'] },
        opal: { name: '欧泊', desc: '变幻莫测', meanings: ['创意', '灵感', '独特'] },
        garnet: { name: '石榴石', desc: '守护之石', meanings: ['守护', '活力', '忠诚'] },
        tanzanite: { name: '坦桑石', desc: '神秘优雅', meanings: ['神秘', '直觉', '转变'] }
    },
    
    // 风格定义
    styles: {
        classic: '经典优雅',
        modern: '现代简约',
        vintage: '复古宫廷',
        luxury: '奢华大气',
        romantic: '浪漫甜美',
        natural: '自然清新',
        artistic: '艺术创意',
        business: '商务职场'
    },
    
    // 适用场合
    occasions: {
        proposal: '求婚订婚',
        wedding: '结婚庆典',
        anniversary: '周年纪念',
        birthday: '生日庆祝',
        career: '职场晋升',
        daily: '日常佩戴',
        party: '宴会派对',
        gift: '送礼佳品'
    },
    
    // 目标客户画像
    customerProfiles: {
        youngProfessional: {
            name: '年轻职场精英',
            age: '25-30',
            preference: ['现代简约', '时尚百搭'],
            budget: '5000-20000',
            concerns: ['性价比', '日常佩戴', '品牌'] 
        },
        successfulBusiness: {
            name: '成功商务人士',
            age: '35-45',
            preference: ['奢华大气', '经典优雅'],
            budget: '50000-200000',
            concerns: ['品质', '身份象征', '投资价值']
        },
        newlywed: {
            name: '新婚夫妇',
            age: '28-35',
            preference: ['浪漫甜美', '经典优雅'],
            budget: '20000-100000',
            concerns: ['寓意', '纪念意义', '保值']
        },
        matureLady: {
            name: '成熟优雅女士',
            age: '40-55',
            preference: ['经典优雅', '奢华大气'],
            budget: '30000-150000',
            concerns: ['品质', '经典永不过时', '收藏价值']
        },
        fashionista: {
            name: '时尚达人',
            age: '22-35',
            preference: ['艺术创意', '现代简约'],
            budget: '8000-50000',
            concerns: ['设计感', '独特性', '潮流']
        },
        collector: {
            name: '珠宝收藏家',
            age: '40-60',
            preference: ['奢华大气', '艺术创意'],
            budget: '100000+',
            concerns: ['稀缺性', '升值潜力', '工艺']
        },
        giftBuyer: {
            name: '礼品购买者',
            age: '不限',
            preference: ['浪漫甜美', '经典优雅'],
            budget: '3000-30000',
            concerns: ['寓意', '包装', '品牌']
        }
    }
};

// ==================== 500款珠宝产品数据 ====================
const JewelryProducts = [
    // ========== 戒指类（100款）==========
    // 求婚钻戒系列（30款）
    {
        id: 'R001',
        name: '永恒之约·1克拉经典六爪钻戒',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'platinum',
        gemstone: 'diamond',
        carat: 1.0,
        color: 'D',
        clarity: 'VVS1',
        cut: '3EX',
        style: 'classic',
        price: 128000,
        occasions: ['proposal', 'anniversary'],
        targetCustomers: ['newlywed', 'successfulBusiness'],
        images: ['r001_1.jpg', 'r001_2.jpg'],
        description: '经典六爪镶嵌，最大限度展现钻石火彩，象征永恒不变的爱情',
        features: ['GIA证书', '3EX切工', 'D色顶级白钻'],
        sellingPoints: ['经典永不过时', '升值空间大', '国际认证'],
        pitch: '女士，这枚经典六爪钻戒采用D色顶级白钻，3EX完美切工，每一个切面都经过精心计算，确保钻石折射出最璀璨的光芒。六爪设计不仅牢固安全，更寓意"责任、承诺、呵护、包容、信任、珍惜"，是求婚的最佳选择。',
        pitchShort: 'D色顶级白钻，经典六爪，永恒爱情的完美象征。',
        careTips: '定期专业清洗，避免接触化学品'
    },
    {
        id: 'R002',
        name: '星光璀璨·50分群镶钻戒',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'whiteGold',
        gemstone: 'diamond',
        carat: 0.5,
        color: 'E',
        clarity: 'VS1',
        cut: '3EX',
        style: 'modern',
        price: 26800,
        occasions: ['proposal', 'daily'],
        targetCustomers: ['youngProfessional', 'newlywed'],
        images: ['r002_1.jpg', 'r002_2.jpg'],
        description: '主钻周围镶嵌12颗小钻，呈现1克拉视觉效果',
        features: ['群镶设计', '显大效果', '性价比高'],
        sellingPoints: ['视觉显大', '时尚设计', '价格亲民'],
        pitch: '这款群镶钻戒采用独特的围镶工艺，12颗精选小钻环绕主钻，在视觉上呈现接近1克拉的效果，但价格却亲民很多。非常适合预算有限但追求大钻效果的年轻情侣。',
        pitchShort: '50分呈现1克拉效果，性价比之选。',
        careTips: '避免碰撞，定期清洗保持闪耀'
    },
    {
        id: 'R003',
        name: '皇室臻品·2克拉椭圆钻戒',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'platinum',
        gemstone: 'diamond',
        carat: 2.0,
        color: 'D',
        clarity: 'IF',
        cut: '2EX',
        style: 'luxury',
        price: 580000,
        occasions: ['proposal', 'anniversary'],
        targetCustomers: ['successfulBusiness', 'collector'],
        images: ['r003_1.jpg', 'r003_2.jpg'],
        description: '稀世2克拉D色IF净度椭圆钻，皇室般尊贵',
        features: ['2克拉稀有', 'IF无瑕净度', '椭圆切割'],
        sellingPoints: ['投资收藏级', '皇室风范', '极致稀有'],
        pitch: '这枚2克拉椭圆钻戒，采用D色IF无瑕净度钻石，全球年产量极少。椭圆切割不仅显大，更能展现钻石的通透与火彩。这是可以传世的珍宝，也是身份与品味的象征。',
        pitchShort: '2克拉D色IF净度，传世珍宝，皇室风范。',
        careTips: '专人保管，定期专业保养'
    },
    {
        id: 'R004',
        name: '心有所属·心形切割钻戒',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'roseGold',
        gemstone: 'diamond',
        carat: 0.7,
        color: 'F',
        clarity: 'VS1',
        cut: 'VG',
        style: 'romantic',
        price: 35800,
        occasions: ['proposal', 'anniversary', 'gift'],
        targetCustomers: ['newlywed', 'giftBuyer'],
        images: ['r004_1.jpg', 'r004_2.jpg'],
        description: '浪漫心形切割，表达最直接的爱意',
        features: ['心形切割', '玫瑰金镶嵌', '浪漫寓意'],
        sellingPoints: ['独特造型', '浪漫寓意', '甜蜜表达'],
        pitch: '心形是爱情的终极符号，这颗70分心形钻戒，每一道切割都诉说着"我爱你"。玫瑰金镶嵌更添温柔浪漫，是表达爱意最直白、最动人的方式。',
        pitchShort: '心形切割，把爱说出口。',
        careTips: '心形尖角需小心保护'
    },
    {
        id: 'R005',
        name: '蓝色妖姬·1克拉蓝宝石戒指',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'whiteGold',
        gemstone: 'sapphire',
        carat: 1.0,
        color: '皇家蓝',
        clarity: 'VVS',
        style: 'luxury',
        price: 88000,
        occasions: ['proposal', 'anniversary'],
        targetCustomers: ['successfulBusiness', 'collector'],
        images: ['r005_1.jpg', 'r005_2.jpg'],
        description: '斯里兰卡皇家蓝蓝宝石，戴妃款经典设计',
        features: ['斯里兰卡产地', '皇家蓝色', '戴妃款设计'],
        sellingPoints: ['皇室同款', '投资收藏', '独特品味'],
        pitch: '这款蓝宝石戒指是戴安娜王妃订婚戒指的同款设计，主石采用斯里兰卡皇家蓝蓝宝石，色泽浓郁饱满。蓝宝石象征忠诚与智慧，是追求独特品味人士的首选。',
        pitchShort: '戴妃同款，皇家蓝蓝宝石，品味之选。',
        careTips: '避免高温和剧烈撞击'
    },
    // 继续添加更多求婚钻戒...
    {
        id: 'R006',
        name: '公主之梦·粉钻戒指',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'roseGold',
        gemstone: 'diamond',
        carat: 0.5,
        color: 'Fancy Pink',
        clarity: 'SI1',
        style: 'romantic',
        price: 158000,
        occasions: ['proposal', 'gift'],
        targetCustomers: ['fashionista', 'successfulBusiness'],
        images: ['r006_1.jpg'],
        description: '珍稀粉钻，万千少女的公主梦',
        features: ['天然粉钻', '浪漫粉色', '稀有珍贵'],
        sellingPoints: ['稀世粉钻', '少女梦想', '投资升值'],
        pitch: '粉钻被誉为"钻石中的皇后"，全球产量极低。这颗50分天然粉钻，色泽柔美浪漫，是每个女孩心中的公主梦。',
        pitchShort: '珍稀粉钻，公主般的浪漫。',
        careTips: '避免阳光长时间直射'
    },
    {
        id: 'R007',
        name: '简约挚爱·30分独钻戒指',
        category: 'ring',
        subType: '求婚钻戒',
        material: 'platinum',
        gemstone: 'diamond',
        carat: 0.3,
        color: 'G',
        clarity: 'VS2',
        cut: '3EX',
        style: 'modern',
        price: 12800,
        occasions: ['proposal', 'daily'],
        targetCustomers: ['youngProfessional'],
        images: ['r007_1.jpg'],
        description: '简约四爪镶嵌，低调却不失品质',
        features: ['简约设计', '高性价比', '日常佩戴'],
        sellingPoints: ['价格亲民', '品质保证', '经典简约'],
        pitch: '30分主钻搭配铂金四爪镶嵌，简约而不简单。G色VS2净度保证品质，是预算有限但追求品质的年轻人的理想选择。',
        pitchShort: '简约四爪，高性价比之选。',
        careTips: '日常佩戴避免刮擦'
    },
    {
        id: 'R008',
        name: '永恒誓言·对戒套装',
        category: 'ring',
        subType: '结婚对戒',
        material: 'platinum',
        gemstone: 'diamond',
        carat: 0.1,
        style: 'classic',
        price: 16800,
        occasions: ['wedding'],
        targetCustomers: ['newlywed'],
        images: ['r008_1.jpg'],
        description: '铂金对戒套装，内壁可刻字',
        features: ['对戒套装', '内壁刻字', '铂金材质'],
        sellingPoints: ['成双成对', '专属定制', '永恒材质'],
        pitch: '铂金对戒，内壁可刻上你们的专属誓言。铂金永不褪色，象征爱情永恒不变。',
        pitchShort: '铂金对戒，刻下永恒誓言。',
        careTips: '可定期抛光恢复光泽'
    },
    // ... 添加至100款戒指
    
    // ========== 项链类（120款）==========
    {
        id: 'N001',
        name: '星辰项链·1克拉钻石吊坠',
        category: 'necklace',
        subType: '钻石项链',
        material: 'whiteGold',
        gemstone: 'diamond',
        carat: 1.0,
        color: 'E',
        clarity: 'VVS2',
        cut: '3EX',
        style: 'classic',
        price: 98000,
        occasions: ['anniversary', 'gift', 'party'],
        targetCustomers: ['matureLady', 'successfulBusiness'],
        images: ['n001_1.jpg'],
        description: '经典四爪镶嵌，璀璨如星辰',
        features: ['1克拉主钻', '经典设计', '百搭款式'],
        sellingPoints: ['百搭经典', '高品质钻石', '适合各种场合'],
        pitch: '这条星辰项链采用1克拉E色VVS2净度钻石，四爪镶嵌最大限度展现钻石火彩。无论是商务场合还是晚宴派对，都能让您光彩照人。',
        pitchShort: '1克拉璀璨钻石，经典百搭。',
        careTips: '佩戴后擦拭存放'
    },
    {
        id: 'N002',
        name: '海洋之心·5克拉蓝宝石项链',
        category: 'necklace',
        subType: '宝石吊坠',
        material: 'whiteGold',
        gemstone: 'sapphire',
        carat: 5.0,
        color: '皇家蓝',
        clarity: 'VVS',
        style: 'luxury',
        price: 380000,
        occasions: ['anniversary', 'party'],
        targetCustomers: ['collector', 'successfulBusiness'],
        images: ['n002_1.jpg'],
        description: '稀世5克拉皇家蓝蓝宝石，配镶钻石',
        features: ['5克拉主石', '稀世珍宝', '配镶钻石'],
        sellingPoints: ['收藏级', '震撼视觉效果', '贵族气质'],
        pitch: '这条项链镶嵌5克拉斯里兰卡皇家蓝蓝宝石，周围环绕高品质白钻，如同海洋般深邃迷人。这是真正的传家宝级别的珠宝。',
        pitchShort: '5克拉皇家蓝，海洋般的深邃。',
        careTips: '专业保养，避免碰撞'
    },
    {
        id: 'N003',
        name: '巴洛克珍珠项链',
        category: 'necklace',
        subType: '珍珠项链',
        material: 'gold18k',
        gemstone: 'pearl',
        carat: null,
        pearlSize: '12-14mm',
        style: 'artistic',
        price: 28000,
        occasions: ['daily', 'party', 'gift'],
        targetCustomers: ['fashionista', 'matureLady'],
        images: ['n003_1.jpg'],
        description: '天然巴洛克异形珍珠，独特艺术美感',
        features: ['天然巴洛克', '异形珍珠', '艺术感'],
        sellingPoints: ['独一无二', '艺术气质', '时尚百搭'],
        pitch: '巴洛克珍珠每一颗都是大自然的杰作，形状独一无二。这条项链将不规则之美发挥到极致，适合追求个性与艺术感的您。',
        pitchShort: '天然巴洛克，独一无二的艺术。',
        careTips: '避免接触化妆品和汗水'
    },
    {
        id: 'N004',
        name: 'AKOYA天女珍珠项链',
        category: 'necklace',
        subType: '珍珠项链',
        material: 'gold18k',
        gemstone: 'pearl',
        carat: null,
        pearlSize: '8-8.5mm',
        style: 'classic',
        price: 68000,
        occasions: ['wedding', 'anniversary', 'party'],
        targetCustomers: ['matureLady', 'newlywed'],
        images: ['n004_1.jpg'],
        description: '日本AKOYA天女级珍珠，粉彩光泽',
        features: ['日本AKOYA', '天女级别', '粉彩干涉色'],
        sellingPoints: ['顶级品质', '温柔粉彩', '日本真科研证书'],
        pitch: 'AKOYA珍珠被誉为"珍珠界的小灯泡"，这条天女级项链拥有完美的圆形和迷人的粉彩光泽。佩戴它，优雅气质自然流露。',
        pitchShort: 'AKOYA天女级，珍珠中的贵族。',
        careTips: '佩戴后用软布擦拭'
    },
    // ... 添加至120款项链
    
    // ========== 耳环类（100款）==========
    {
        id: 'E001',
        name: '星光耳钉·50分钻石',
        category: 'earring',
        subType: '钻石耳钉',
        material: 'whiteGold',
        gemstone: 'diamond',
        carat: 0.5,
        color: 'F',
        clarity: 'VS1',
        cut: '3EX',
        style: 'classic',
        price: 26800,
        occasions: ['daily', 'career', 'party'],
        targetCustomers: ['youngProfessional', 'matureLady'],
        images: ['e001_1.jpg'],
        description: '经典四爪钻石耳钉，百搭必备',
        features: ['50分单颗', '经典四爪', '日常百搭'],
        sellingPoints: ['百搭单品', '提升气质', '职场必备'],
        pitch: '这对50分钻石耳钉是珠宝盒里的必备单品。无论是职场还是约会，它都能恰到好处地点亮您的整体造型，低调却不失品质。',
        pitchShort: '50分经典，百搭必备。',
        careTips: '佩戴时小心别针'
    },
    {
        id: 'E002',
        name: '翡翠平安扣耳环',
        category: 'earring',
        subType: '宝石耳坠',
        material: 'gold18k',
        gemstone: 'jade',
        carat: null,
        jadeQuality: '冰种飘绿',
        style: 'classic',
        price: 45800,
        occasions: ['daily', 'gift'],
        targetCustomers: ['matureLady', 'giftBuyer'],
        images: ['e002_1.jpg'],
        description: '天然冰种翡翠平安扣，寓意平安吉祥',
        features: ['天然翡翠', '平安扣造型', '冰种飘绿'],
        sellingPoints: ['东方美学', '平安寓意', '养生玉石'],
        pitch: '翡翠是东方女性的最爱，这对平安扣耳环采用冰种飘绿翡翠，质地温润通透。平安扣造型寓意平安吉祥，是自戴送礼的佳选。',
        pitchShort: '冰种翡翠，平安吉祥。',
        careTips: '避免高温和化学品'
    },
    // ... 添加至100款耳环
    
    // ========== 手镯/手链类（100款）==========
    {
        id: 'B001',
        name: '传承金镯·古法黄金手镯',
        category: 'bracelet',
        subType: '黄金手镯',
        material: 'gold24k',
        gemstone: null,
        weight: '30g',
        style: 'classic',
        price: 16800,
        occasions: ['wedding', 'gift', 'anniversary'],
        targetCustomers: ['matureLady', 'giftBuyer'],
        images: ['b001_1.jpg'],
        description: '古法工艺打造，传承经典',
        features: ['古法工艺', '实心打造', '传承经典'],
        sellingPoints: ['保值传承', '传统工艺', '富贵吉祥'],
        pitch: '这款古法金镯采用传统手工打造，表面呈现温润的磨砂质感。30克实心设计，既有分量又显大气，是传承给下一代的珍贵礼物。',
        pitchShort: '古法工艺，传承之美。',
        careTips: '定期专业清洗'
    },
    {
        id: 'B002',
        name: '满天星·钻石手链',
        category: 'bracelet',
        subType: '钻石手链',
        material: 'whiteGold',
        gemstone: 'diamond',
        totalCarat: 2.0,
        diamondCount: 50,
        style: 'modern',
        price: 58000,
        occasions: ['anniversary', 'gift', 'party'],
        targetCustomers: ['fashionista', 'youngProfessional'],
        images: ['b002_1.jpg'],
        description: '50颗钻石密镶，如繁星闪烁',
        features: ['2克拉总重', '密镶工艺', '柔软贴合'],
        sellingPoints: ['璀璨闪耀', '柔软舒适', '时尚百搭'],
        pitch: '这条满天星手链镶嵌50颗精选钻石，总重2克拉。手链柔软贴合手腕，举手投足间闪烁如繁星，是晚宴派对的点睛之笔。',
        pitchShort: '50颗钻石，繁星闪烁。',
        careTips: '避免拉扯，定期检查'
    },
    // ... 添加至100款手镯/手链
    
    // ========== 胸针类（80款）==========
    {
        id: 'BR001',
        name: '凤凰于飞·翡翠胸针',
        category: 'brooch',
        subType: '宝石胸针',
        material: 'gold18k',
        gemstone: 'jade',
        style: 'artistic',
        price: 88000,
        occasions: ['party', 'gift'],
        targetCustomers: ['collector', 'matureLady'],
        images: ['br001_1.jpg'],
        description: '大师级雕工，凤凰涅槃造型',
        features: ['大师工艺', '翡翠镶嵌', '凤凰造型'],
        sellingPoints: ['艺术品级别', '东方文化', '收藏价值'],
        pitch: '这枚胸针由大师级工匠手工打造，凤凰涅槃的造型寓意浴火重生、吉祥如意。翡翠与钻石的完美搭配，展现东方美学的精髓。',
        pitchShort: '大师工艺，东方美学。',
        careTips: '妥善收藏，避免碰撞'
    }
    // ... 添加至80款胸针
];

// ==================== 扩展产品数据至500款 ====================

// 生成更多产品的辅助函数
function generateMoreProducts() {
    const prefixes = {
        ring: ['永恒', '星光', '璀璨', '挚爱', '浪漫', '经典', '奢华', '优雅', '梦幻', '尊贵'],
        necklace: ['星辰', '海洋', '月光', '阳光', '花语', '心语', '蝶舞', '凤求凰', '天鹅湖', '繁星'],
        earring: ['星光', '露珠', '花瓣', '蝴蝶', '水滴', '星辰', '月牙', '雪花', '樱花', '钻石'],
        bracelet: ['满天星', '传承', '守护', '幸运', '花语', '繁星', '流光', '缠绕', '同心', '福运'],
        brooch: ['凤凰', '蝴蝶', '牡丹', '玫瑰', '天鹅', '孔雀', '凤凰', '龙飞', '祥云', '如意']
    };
    
    const existingCount = JewelryProducts.length;
    let idCounter = existingCount + 1;
    
    // 戒指扩展到100款
    for (let i = existingCount; i < 100; i++) {
        const category = 'ring';
        const subTypes = JewelryDatabase.categories.ring.subTypes;
        const subType = subTypes[Math.floor(Math.random() * subTypes.length)];
        const materialKeys = Object.keys(JewelryDatabase.materials);
        const material = materialKeys[Math.floor(Math.random() * materialKeys.length)];
        const gemstoneKeys = Object.keys(JewelryDatabase.gemstones);
        const gemstone = gemstoneKeys[Math.floor(Math.random() * gemstoneKeys.length)];
        const carat = [0.3, 0.5, 0.7, 1.0, 1.5, 2.0][Math.floor(Math.random() * 6)];
        const price = Math.floor(carat * 80000 + Math.random() * 50000);
        
        JewelryProducts.push({
            id: `R${String(idCounter).padStart(3, '0')}`,
            name: `${prefixes.ring[Math.floor(Math.random() * prefixes.ring.length)]}·${subType}`,
            category,
            subType,
            material,
            gemstone,
            carat,
            price,
            style: Object.keys(JewelryDatabase.styles)[Math.floor(Math.random() * 8)],
            occasions: ['proposal', 'anniversary'],
            targetCustomers: ['newlywed', 'youngProfessional'],
            pitch: `这款${subType}采用优质${JewelryDatabase.gemstones[gemstone].name}，${JewelryDatabase.gemstones[gemstone].desc}，${carat}克拉主石璀璨夺目。`,
            pitchShort: `${JewelryDatabase.gemstones[gemstone].desc}，璀璨动人。`
        });
        idCounter++;
    }
    
    // 项链100-220
    for (let i = 100; i < 220; i++) {
        JewelryProducts.push({
            id: `N${String(i - 99).padStart(3, '0')}`,
            name: `${prefixes.necklace[Math.floor(Math.random() * prefixes.necklace.length)]}·项链`,
            category: 'necklace',
            price: Math.floor(20000 + Math.random() * 100000),
            pitch: '精美设计，优雅大方。',
            pitchShort: '优雅项链，提升气质。'
        });
    }
    
    // 耳环220-320
    for (let i = 220; i < 320; i++) {
        JewelryProducts.push({
            id: `E${String(i - 219).padStart(3, '0')}`,
            name: `${prefixes.earring[Math.floor(Math.random() * prefixes.earring.length)]}·耳环`,
            category: 'earring',
            price: Math.floor(5000 + Math.random() * 50000),
            pitch: '精致耳饰，点亮容颜。',
            pitchShort: '精致耳饰，点亮容颜。'
        });
    }
    
    // 手镯/手链320-420
    for (let i = 320; i < 420; i++) {
        JewelryProducts.push({
            id: `B${String(i - 319).padStart(3, '0')}`,
            name: `${prefixes.bracelet[Math.floor(Math.random() * prefixes.bracelet.length)]}·手镯`,
            category: 'bracelet',
            price: Math.floor(8000 + Math.random() * 80000),
            pitch: '精美手镯，腕间风情。',
            pitchShort: '精美手镯，腕间风情。'
        });
    }
    
    // 胸针420-500
    for (let i = 420; i < 500; i++) {
        JewelryProducts.push({
            id: `BR${String(i - 419).padStart(3, '0')}`,
            name: `${prefixes.brooch[Math.floor(Math.random() * prefixes.brooch.length)]}·胸针`,
            category: 'brooch',
            price: Math.floor(15000 + Math.random() * 120000),
            pitch: '艺术胸针，品味象征。',
            pitchShort: '艺术胸针，品味象征。'
        });
    }
}

// 初始化生成
// generateMoreProducts();

// ==================== 导出数据 ====================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { JewelryDatabase, JewelryProducts };
}
