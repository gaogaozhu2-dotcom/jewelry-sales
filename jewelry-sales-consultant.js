// ==================== 智能珠宝销售顾问系统 ====================

/**
 * 珠宝销售顾问类
 * 负责客户分析、需求挖掘和产品推荐
 */
class JewelrySalesConsultant {
    constructor() {
        this.currentCustomer = null;
        this.conversationHistory = [];
        this.recommendedProducts = [];
        this.customerAnalysis = null;
    }

    // ==================== 客户信息收集与分析 ====================
    
    /**
     * 分析客户基本信息
     */
    analyzeCustomerProfile(customerInfo) {
        const analysis = {
            // 年龄段分析
            ageGroup: this.determineAgeGroup(customerInfo.age),
            
            // 消费能力评估
            budgetLevel: this.assessBudgetLevel(customerInfo.budget, customerInfo.occupation),
            
            // 购买目的
            purchasePurpose: this.identifyPurchasePurpose(customerInfo.purpose, customerInfo.occasion),
            
            // 风格偏好
            stylePreference: this.determineStylePreference(customerInfo.preferences),
            
            // 性格特征
            personality: this.analyzePersonality(customerInfo.behavior, customerInfo.communicationStyle),
            
            // 决策特点
            decisionType: this.identifyDecisionType(customerInfo.questions, customerInfo.concerns),
            
            // 推荐优先级
            recommendationPriority: []
        };
        
        this.customerAnalysis = analysis;
        return analysis;
    }

    /**
     * 确定年龄段
     */
    determineAgeGroup(age) {
        if (age < 25) return { group: 'young', label: '年轻新锐', characteristics: ['追求时尚', '预算敏感', '注重个性'] };
        if (age < 35) return { group: 'youngProfessional', label: '职场新锐', characteristics: ['品质追求', '品牌意识', '投资意识'] };
        if (age < 45) return { group: 'mature', label: '成熟精英', characteristics: ['注重品质', '追求经典', '有收藏意识'] };
        if (age < 55) return { group: 'established', label: '事业有成', characteristics: ['追求品味', '注重传承', '高端消费'] };
        return { group: 'senior', label: '睿智长者', characteristics: ['收藏为主', '注重寓意', '品质至上'] };
    }

    /**
     * 评估消费能力
     */
    assessBudgetLevel(budget, occupation) {
        const budgetMap = {
            '5000以下': { level: 'entry', label: '入门级', range: [1000, 5000] },
            '5000-20000': { level: 'mid', label: '中端', range: [5000, 20000] },
            '20000-50000': { level: 'high', label: '高端', range: [20000, 50000] },
            '50000-100000': { level: 'luxury', label: '奢华', range: [50000, 100000] },
            '100000以上': { level: 'collector', label: '收藏级', range: [100000, 1000000] }
        };
        
        const baseLevel = budgetMap[budget] || budgetMap['5000-20000'];
        
        // 根据职业调整
        const occupationMultiplier = {
            '企业高管': 1.5,
            '企业主': 2.0,
            '专业人士': 1.3,
            '公务员': 1.0,
            '教师': 0.8,
            '学生': 0.5,
            '自由职业': 1.0
        };
        
        const multiplier = occupationMultiplier[occupation] || 1.0;
        baseLevel.range = baseLevel.range.map(v => v * multiplier);
        
        return baseLevel;
    }

    /**
     * 识别购买目的
     */
    identifyPurchasePurpose(purpose, occasion) {
        const purposes = {
            '求婚': { type: 'proposal', urgency: 'high', emotional: true, budgetFlexible: true },
            '结婚': { type: 'wedding', urgency: 'medium', emotional: true, budgetFlexible: false },
            '纪念日': { type: 'anniversary', urgency: 'medium', emotional: true, budgetFlexible: true },
            '生日礼物': { type: 'birthday', urgency: 'medium', emotional: true, budgetFlexible: false },
            '自我奖励': { type: 'selfReward', urgency: 'low', emotional: true, budgetFlexible: true },
            '投资收藏': { type: 'investment', urgency: 'low', emotional: false, budgetFlexible: false },
            '日常佩戴': { type: 'daily', urgency: 'low', emotional: false, budgetFlexible: false },
            '商务场合': { type: 'business', urgency: 'low', emotional: false, budgetFlexible: true }
        };
        
        return purposes[purpose] || { type: 'general', urgency: 'low', emotional: false, budgetFlexible: false };
    }

    /**
     * 确定风格偏好
     */
    determineStylePreference(preferences) {
        const styleKeywords = {
            classic: ['经典', '优雅', '传统', '保守', '大方'],
            modern: ['简约', '现代', '时尚', '潮流', '个性'],
            luxury: ['奢华', '大气', '高贵', '精致', '华丽'],
            romantic: ['浪漫', '甜美', '可爱', '温馨', '梦幻'],
            artistic: ['艺术', '独特', '创意', '设计', '特别'],
            natural: ['自然', '清新', '简约', '素雅', '低调']
        };
        
        const scores = {};
        Object.keys(styleKeywords).forEach(style => scores[style] = 0);
        
        if (preferences) {
            Object.keys(styleKeywords).forEach(style => {
                styleKeywords[style].forEach(keyword => {
                    if (preferences.includes(keyword)) scores[style]++;
                });
            });
        }
        
        const topStyle = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
        return { primary: topStyle, scores };
    }

    /**
     * 分析客户性格
     */
    analyzePersonality(behavior, communicationStyle) {
        const traits = [];
        
        // 根据沟通方式判断
        if (communicationStyle?.includes('直接')) traits.push('果断型');
        if (communicationStyle?.includes('谨慎')) traits.push('谨慎型');
        if (communicationStyle?.includes('热情')) traits.push('外向型');
        if (communicationStyle?.includes('温和')) traits.push('温和型');
        if (communicationStyle?.includes('理性')) traits.push('理性型');
        
        // 根据行为判断
        if (behavior?.includes('快速决策')) traits.push('决策快');
        if (behavior?.includes('多方比较')) traits.push('比较型');
        if (behavior?.includes('注重细节')) traits.push('细节控');
        if (behavior?.includes('品牌导向')) traits.push('品牌控');
        
        return {
            traits: traits.length > 0 ? traits : ['均衡型'],
            salesApproach: this.getSalesApproach(traits)
        };
    }

    /**
     * 获取对应销售策略
     */
    getSalesApproach(traits) {
        if (traits.includes('果断型')) return '直接介绍重点，快速进入主题';
        if (traits.includes('谨慎型')) return '详细介绍证书、品质，提供充足信息';
        if (traits.includes('外向型')) return '营造轻松氛围，多互动交流';
        if (traits.includes('理性型')) return '强调数据、证书、性价比';
        return '平衡介绍，观察客户反应调整';
    }

    /**
     * 识别决策类型
     */
    identifyDecisionType(questions, concerns) {
        const decisionTypes = {
            priceSensitive: { label: '价格敏感型', indicators: ['便宜', '折扣', '优惠', '性价比'] },
            qualityFocused: { label: '品质导向型', indicators: ['证书', '品质', '工艺', '切工'] },
            brandLoyal: { label: '品牌忠诚型', indicators: ['品牌', '知名', '口碑', '排名'] },
            designOriented: { label: '设计导向型', indicators: ['设计', '款式', '独特', '好看'] },
            meaningSeeker: { label: '寓意追求型', indicators: ['寓意', '象征', '意义', '代表'] }
        };
        
        const combined = (questions || '') + ' ' + (concerns || '');
        const scores = {};
        
        Object.keys(decisionTypes).forEach(type => {
            scores[type] = 0;
            decisionTypes[type].indicators.forEach(indicator => {
                if (combined.includes(indicator)) scores[type]++;
            });
        });
        
        const topType = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
        return { type: topType, label: decisionTypes[topType].label, scores };
    }

    // ==================== 智能对话与需求挖掘 ====================

    /**
     * 生成开场白
     */
    generateGreeting(customerInfo) {
        const greetings = {
            proposal: '欢迎光临！见证爱情的美好时刻，我很荣幸能为您服务。请问您心中已经有理想的款式了吗？',
            wedding: '恭喜两位！挑选结婚珠宝是人生中的重要时刻，我会帮您找到最适合的那一款。',
            anniversary: '周年纪念日是爱情最美好的见证，让我帮您挑选一份能承载这份珍贵的礼物。',
            birthday: '生日是特别的日子，一份精心挑选的珠宝能让它更加难忘。',
            selfReward: '懂得宠爱自己是一种智慧，让我为您推荐最适合您的珠宝。',
            investment: '您对珠宝投资很有眼光，我可以为您介绍一些具有升值潜力的收藏级珠宝。',
            daily: '日常佩戴的珠宝既要美观又要实用，我来帮您挑选最适合的款式。',
            gift: '送礼最重要的是心意，我会帮您找到既有品位又能表达心意的珠宝。'
        };
        
        return greetings[customerInfo.purpose] || '欢迎光临！我是您的专属珠宝顾问，很高兴为您服务。请问今天想挑选什么样的珠宝呢？';
    }

    /**
     * 生成需求挖掘问题
     */
    generateDiscoveryQuestions(analysis) {
        const questions = [];
        
        // 基于购买目的
        if (analysis.purchasePurpose.type === 'proposal') {
            questions.push('您和未婚妻/夫平时更喜欢什么风格的珠宝？');
            questions.push('她有提到过喜欢的款式或品牌吗？');
            questions.push('求婚的场景您有规划吗？是浪漫私密还是隆重盛大？');
        } else if (analysis.purchasePurpose.type === 'wedding') {
            questions.push('你们的婚礼是什么风格？中式传统还是西式浪漫？');
            questions.push('平时工作和生活场合，你们更常佩戴什么类型的珠宝？');
        } else if (analysis.purchasePurpose.type === 'gift') {
            questions.push('收礼人的年龄和职业方便透露吗？');
            questions.push('您希望这份礼物传达什么样的心意？');
            questions.push('收礼人平时的穿衣风格是怎样的？');
        }
        
        // 基于预算
        if (analysis.budgetLevel.level === 'entry') {
            questions.push('我们有一些性价比很高的款式，您更看重品质还是大小呢？');
        } else if (analysis.budgetLevel.level === 'collector') {
            questions.push('您对珠宝投资有经验吗？偏向收藏裸石还是成品？');
        }
        
        questions.push('您大概什么时候需要这件珠宝？');
        questions.push('除了款式，您还有什么特别在意的地方吗？');
        
        return questions;
    }

    /**
     * 分析客户回答，更新客户画像
     */
    analyzeResponse(question, answer) {
        const insights = [];
        
        // 关键词分析
        const keywords = {
            price: ['便宜', '贵', '价格', '预算', '折扣', '优惠', '划算'],
            quality: ['品质', '证书', '真', '假', '保值', '质量', '做工'],
            design: ['好看', '漂亮', '设计', '款式', '独特', '特别', '时尚'],
            meaning: ['意义', '寓意', '代表', '象征', '纪念', '传家'],
            brand: ['品牌', '知名', '大牌', '口碑', '排名'],
            size: ['大', '小', '克拉', '分量', '显大', '霸气']
        };
        
        Object.keys(keywords).forEach(category => {
            keywords[category].forEach(keyword => {
                if (answer.includes(keyword)) {
                    insights.push({ category, keyword, sentiment: 'positive' });
                }
            });
        });
        
        this.conversationHistory.push({ question, answer, insights });
        return insights;
    }

    // ==================== 产品推荐引擎 ====================

    /**
     * 智能推荐产品
     */
    recommendProducts(customerInfo, topN = 3) {
        const analysis = this.analyzeCustomerProfile(customerInfo);
        
        // 筛选符合条件的产品
        let candidates = JewelryProducts.filter(product => {
            // 预算匹配
            const withinBudget = product.price >= analysis.budgetLevel.range[0] * 0.8 && 
                                product.price <= analysis.budgetLevel.range[1] * 1.2;
            
            // 场合匹配
            const occasionMatch = product.occasions?.includes(analysis.purchasePurpose.type) || 
                                 product.occasions?.includes('daily');
            
            // 风格匹配
            const styleMatch = product.style === analysis.stylePreference.primary || 
                              analysis.stylePreference.scores[product.style] > 0;
            
            return withinBudget || occasionMatch || styleMatch;
        });
        
        // 计算每款产品的匹配分数
        candidates = candidates.map(product => {
            let score = 0;
            let reasons = [];
            
            // 预算匹配度 (30%)
            const budgetFit = 1 - Math.abs(product.price - (analysis.budgetLevel.range[0] + analysis.budgetLevel.range[1]) / 2) / 
                               (analysis.budgetLevel.range[1] - analysis.budgetLevel.range[0]);
            score += budgetFit * 30;
            if (budgetFit > 0.8) reasons.push('符合预算范围');
            
            // 场合匹配度 (25%)
            if (product.occasions?.includes(analysis.purchasePurpose.type)) {
                score += 25;
                reasons.push('完美契合用途');
            }
            
            // 风格匹配度 (20%)
            if (product.style === analysis.stylePreference.primary) {
                score += 20;
                reasons.push('符合风格偏好');
            }
            
            // 客户画像匹配 (15%)
            const customerMatch = product.targetCustomers?.some(tc => 
                analysis.ageGroup.group === tc || 
                analysis.budgetLevel.level === tc
            );
            if (customerMatch) {
                score += 15;
                reasons.push('适合您的人群');
            }
            
            // 品质加分 (10%)
            if (product.features?.includes('GIA证书')) {
                score += 5;
                reasons.push('国际认证品质');
            }
            if (product.features?.includes('收藏级')) {
                score += 5;
                reasons.push('收藏投资价值');
            }
            
            return { ...product, matchScore: Math.round(score), matchReasons: reasons };
        });
        
        // 按匹配分数排序
        candidates.sort((a, b) => b.matchScore - a.matchScore);
        
        // 选择前N款，确保多样性
        this.recommendedProducts = this.ensureDiversity(candidates.slice(0, topN * 2), topN);
        
        return {
            analysis,
            recommendations: this.recommendedProducts,
            alternativeOptions: candidates.slice(topN, topN + 3)
        };
    }

    /**
     * 确保推荐产品的多样性
     */
    ensureDiversity(candidates, targetCount) {
        const selected = [];
        const usedStyles = new Set();
        const usedGemstones = new Set();
        
        // 第一轮：选择风格各异的产品
        for (const product of candidates) {
            if (selected.length >= targetCount) break;
            if (!usedStyles.has(product.style)) {
                selected.push(product);
                usedStyles.add(product.style);
                if (product.gemstone) usedGemstones.add(product.gemstone);
            }
        }
        
        // 第二轮：填充剩余位置
        for (const product of candidates) {
            if (selected.length >= targetCount) break;
            if (!selected.includes(product)) {
                selected.push(product);
            }
        }
        
        return selected.slice(0, targetCount);
    }

    /**
     * 生成产品推荐话术
     */
    generateRecommendationSpeech(product, customerAnalysis, index) {
        const position = ['第一款', '第二款', '第三款'][index];
        const purpose = customerAnalysis.purchasePurpose.type;
        
        let speech = `${position}推荐：「${product.name}」\n\n`;
        
        // 开场
        if (index === 0) {
            speech += '基于您的需求分析，我为您精心挑选了以下三款珠宝。每一款都有其独特的魅力：\n\n';
        }
        
        // 产品亮点
        speech += `✨ ${product.pitchShort}\n\n`;
        
        // 为什么适合
        speech += '💎 为什么推荐给您：\n';
        product.matchReasons?.forEach(reason => {
            speech += `   • ${reason}\n`;
        });
        
        // 个性化推荐理由
        speech += '\n🎯 特别契合您的地方：\n';
        
        if (purpose === 'proposal') {
            speech += `   • ${product.gemstone === 'diamond' ? '钻石象征永恒不变的爱情，是求婚的经典之选' : 
                      product.gemstone === 'ruby' ? '红宝石代表热烈的爱情，适合表达炽热的真心' :
                      '独特的宝石选择，让您的求婚与众不同'}`;
        } else if (purpose === 'anniversary') {
            speech += `   • ${product.price > 50000 ? '高品质珠宝是对多年感情的最好纪念' : 
                      '精致的设计象征婚姻生活中的每一个美好瞬间'}`;
        } else if (purpose === 'selfReward') {
            speech += `   • 学会爱自己，从这件精美的${JewelryDatabase.categories[product.category].name}开始`;
        }
        
        // 价格和购买建议
        speech += `\n\n💰 价格：¥${product.price.toLocaleString()}\n`;
        
        if (product.features?.includes('GIA证书')) {
            speech += '📜 附GIA国际证书，品质有保障\n';
        }
        
        if (product.sellingPoints?.includes('升值空间大') || product.sellingPoints?.includes('投资收藏')) {
            speech += '📈 具有收藏投资价值，可代代相传\n';
        }
        
        speech += '\n' + product.pitch;
        
        return speech;
    }

    /**
     * 生成完整推荐方案
     */
    generateFullRecommendation(customerInfo) {
        const { analysis, recommendations } = this.recommendProducts(customerInfo, 3);
        
        let fullReport = `
╔══════════════════════════════════════════════════════════════╗
║           💎 您的专属珠宝推荐方案 💎                          ║
╚══════════════════════════════════════════════════════════════╝

📊 客户画像分析
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• 年龄特征：${analysis.ageGroup.label} - ${analysis.ageGroup.characteristics.join('、')}
• 消费层级：${analysis.budgetLevel.label}（预算区间 ¥${analysis.budgetLevel.range[0].toLocaleString()} - ¥${analysis.budgetLevel.range[1].toLocaleString()}）
• 购买目的：${analysis.purchasePurpose.type === 'proposal' ? '求婚订婚' : 
              analysis.purchasePurpose.type === 'wedding' ? '结婚庆典' : 
              analysis.purchasePurpose.type === 'anniversary' ? '周年纪念' : 
              analysis.purchasePurpose.type === 'gift' ? '馈赠礼品' : '其他'}
• 风格偏好：${JewelryDatabase.styles[analysis.stylePreference.primary]}
• 性格特征：${analysis.personality.traits.join('、')}
• 决策类型：${analysis.decisionType.label}

🎯 销售策略建议
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${analysis.personality.salesApproach}

💍 为您精选的三款珠宝
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

        recommendations.forEach((product, index) => {
            fullReport += '\n' + this.generateRecommendationSpeech(product, analysis, index);
            fullReport += '\n\n' + '─'.repeat(50) + '\n';
        });
        
        fullReport += `
📌 后续跟进建议
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. 邀请客户到店试戴，亲身体验珠宝的质感
2. 准备相关证书和保养说明
3. 根据客户反馈调整推荐策略
4. 提供定制服务选项（如刻字、改款等）

祝您销售成功！🎉
`;
        
        return fullReport;
    }

    // ==================== 异议处理 ====================

    /**
     * 处理客户异议
     */
    handleObjection(objectionType, product) {
        const responses = {
            priceTooHigh: {
                empathy: '我完全理解您的顾虑，毕竟这是一笔不小的投资。',
                explanation: `这款${product.name}采用的是${product.features?.join('、') || '优质材质'}，每一颗宝石都经过严格筛选。珠宝不仅是装饰品，更是一种投资。`,
                solution: '我们现在有分期付款服务，也可以为您推荐同系列性价比更高的款式。',
                valueAdd: '而且我们提供终身免费清洗保养服务，让您的珠宝永远璀璨如新。'
            },
            needToCompare: {
                empathy: '买东西多比较是明智的做法，我支持您的决定。',
                explanation: '不过提醒您，同样的证书级别，切工和镶嵌工艺会有很大差别，这些细节直接影响佩戴效果。',
                solution: '我给您一份详细的产品资料，方便您对比。另外，我们的价格保护政策可以保证您在7天内如果发现同款更低价格，我们退还差价。',
                valueAdd: '同时我可以为您预留这款3天，让您有充足时间考虑。'
            },
            notSure: {
                empathy: '挑选珠宝确实需要慎重，毕竟它承载着特殊的意义。',
                explanation: '根据刚才的沟通，我觉得这款特别适合您，因为它契合您提到的[具体需求]。',
                solution: '要不这样，您可以先付定金保留，回去再考虑几天。如果最终不满意，定金全额退还。',
                valueAdd: '或者我可以安排设计师根据您的想法做一些定制调整。'
            },
            wantDiscount: {
                empathy: '每个客户都希望买到物超所值的珠宝，我完全理解。',
                explanation: '我们的定价已经非常透明，保证同品质下最具竞争力。',
                solution: '虽然价格已经是最优，但我可以为您申请一份精美礼品套装，以及延长保修期至5年。',
                valueAdd: '另外，成为我们VIP客户后，今后购买可享受9折优惠和优先选购限量款的权益。'
            }
        };
        
        const response = responses[objectionType];
        if (!response) return '感谢您的反馈，我会认真考虑您的意见。';
        
        return `${response.empathy}\n\n${response.explanation}\n\n${response.solution}\n\n${response.valueAdd}`;
    }

    // ==================== 成交辅助 ====================

    /**
     * 生成成交促进话术
     */
    generateClosingSpeech(product, customerAnalysis) {
        const urgencyPhrases = {
            proposal: '求婚是人生最重要的时刻之一，不要让犹豫耽误了美好的时机。',
            anniversary: '周年纪念日只有一次，让这份礼物准时送达心意。',
            gift: '礼品讲究时机，早点准备才能从容不迫。',
            investment: '优质的珠宝资源有限，特别是这种级别的，错过就很难再遇到。'
        };
        
        const urgency = urgencyPhrases[customerAnalysis.purchasePurpose.type] || '这款真的很适合您，相信您的选择。';
        
        return `
🎁 成交建议话术：

"[客户姓名]，经过今天的沟通，我能感受到您对[收礼人/自己]的用心。

这款${product.name}不仅符合您的预算，更重要的是它[匹配的具体特点]。

${urgency}

我们今天的优惠活动截止到[时间]，而且这款库存只剩[数量]件了。

我建议您今天就定下来，这样我们可以安排[增值服务，如刻字/定制/礼盒包装]，确保在[日期]前准备好。

您看是刷卡还是转账呢？"
`;
    }
}

// ==================== 导出模块 ====================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JewelrySalesConsultant;
}
