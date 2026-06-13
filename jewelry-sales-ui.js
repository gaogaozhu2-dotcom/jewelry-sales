// ==================== 珠宝销售顾问UI交互 ====================

// 初始化
let consultant = new JewelrySalesConsultant();
let selectedStyles = new Set();
let selectedCategory = null;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    loadSessionCount();
});

// ==================== 事件监听 ====================

function initEventListeners() {
    // 表单提交
    document.getElementById('customerForm').addEventListener('submit', handleFormSubmit);
    
    // 风格偏好标签
    document.querySelectorAll('#stylePreferences .tag').forEach(tag => {
        tag.addEventListener('click', () => toggleStyleTag(tag));
    });
    
    // 产品类别选择
    document.querySelectorAll('#categorySelection .category-card').forEach(card => {
        card.addEventListener('click', () => selectCategory(card));
    });
    
    // 购买目的变化时显示/隐藏收礼人关系
    document.getElementById('purchasePurpose').addEventListener('change', handlePurposeChange);
}

// ==================== UI交互函数 ====================

function toggleStyleTag(tag) {
    const value = tag.dataset.value;
    if (selectedStyles.has(value)) {
        selectedStyles.delete(value);
        tag.classList.remove('active');
    } else {
        selectedStyles.add(value);
        tag.classList.add('active');
    }
}

function selectCategory(card) {
    document.querySelectorAll('#categorySelection .category-card').forEach(c => {
        c.classList.remove('active');
    });
    card.classList.add('active');
    selectedCategory = card.dataset.category;
}

function handlePurposeChange(e) {
    const giftSection = document.getElementById('giftRecipientSection');
    if (e.target.value === 'gift') {
        giftSection.style.display = 'block';
    } else {
        giftSection.style.display = 'none';
    }
}

// ==================== 表单处理 ====================

function handleFormSubmit(e) {
    e.preventDefault();
    
    // 收集客户信息
    const customerInfo = {
        name: document.getElementById('customerName').value,
        age: parseInt(document.getElementById('customerAge').value) || 30,
        gender: document.getElementById('customerGender').value,
        occupation: document.getElementById('customerOccupation').value,
        purpose: document.getElementById('purchasePurpose').value,
        relationship: document.getElementById('giftRelationship').value,
        budget: document.getElementById('budgetRange').value,
        timeline: document.getElementById('purchaseTimeline').value,
        preferences: Array.from(selectedStyles),
        category: selectedCategory,
        specialNeeds: document.getElementById('specialNeeds').value
    };
    
    // 验证必填项
    if (!customerInfo.name) {
        alert('请输入客户姓名');
        return;
    }
    if (!customerInfo.purpose) {
        alert('请选择购买目的');
        return;
    }
    
    // 开始分析流程
    startAnalysis(customerInfo);
}

async function startAnalysis(customerInfo) {
    // 隐藏欢迎页面，显示分析中
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('recommendationResult').style.display = 'none';
    document.getElementById('analyzingScreen').style.display = 'flex';
    
    // 动画步骤
    const steps = ['step1', 'step2', 'step3', 'step4'];
    for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 600));
        if (i > 0) {
            document.getElementById(steps[i-1]).classList.remove('active');
            document.getElementById(steps[i-1]).classList.add('completed');
        }
        document.getElementById(steps[i]).classList.add('active');
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 执行推荐
    const result = consultant.recommendProducts(customerInfo, 3);
    
    // 更新会话计数
    incrementSessionCount();
    
    // 显示结果
    displayResults(result, customerInfo);
}

// ==================== 显示结果 ====================

function displayResults(result, customerInfo) {
    document.getElementById('analyzingScreen').style.display = 'none';
    document.getElementById('recommendationResult').style.display = 'block';
    
    // 设置分析时间
    document.getElementById('analysisTime').textContent = new Date().toLocaleString('zh-CN');
    
    // 显示客户分析
    displayCustomerAnalysis(result.analysis, customerInfo);
    
    // 显示推荐产品
    displayRecommendedProducts(result.recommendations);
    
    // 显示销售策略
    displaySalesStrategy(result.analysis);
}

function displayCustomerAnalysis(analysis, customerInfo) {
    const container = document.getElementById('customerAnalysisContent');
    
    const purposeLabels = {
        proposal: '求婚订婚',
        wedding: '结婚庆典',
        anniversary: '周年纪念',
        birthday: '生日礼物',
        selfReward: '自我奖励',
        investment: '投资收藏',
        daily: '日常佩戴',
        gift: '馈赠礼品',
        business: '商务场合'
    };
    
    const budgetLabels = {
        '5000以下': '入门级 (5K以下)',
        '5000-20000': '中端 (5K-20K)',
        '20000-50000': '高端 (20K-50K)',
        '50000-100000': '奢华 (50K-100K)',
        '100000以上': '收藏级 (100K+)',
        '未确定': '预算未定'
    };
    
    container.innerHTML = `
        <div class="analysis-grid">
            <div class="analysis-item">
                <div class="label">客户类型</div>
                <div class="value">${analysis.ageGroup.label}</div>
                <div class="tags">
                    ${analysis.ageGroup.characteristics.map(c => `<span class="tag">${c}</span>`).join('')}
                </div>
            </div>
            <div class="analysis-item">
                <div class="label">消费层级</div>
                <div class="value">${analysis.budgetLevel.label}</div>
                <div class="tags">
                    <span class="tag">预算 ${budgetLabels[customerInfo.budget] || '待定'}</span>
                </div>
            </div>
            <div class="analysis-item">
                <div class="label">购买目的</div>
                <div class="value">${purposeLabels[analysis.purchasePurpose.type] || '其他'}</div>
                <div class="tags">
                    ${analysis.purchasePurpose.emotional ? '<span class="tag">情感驱动</span>' : ''}
                    ${analysis.purchasePurpose.urgency === 'high' ? '<span class="tag">高紧迫</span>' : ''}
                </div>
            </div>
            <div class="analysis-item">
                <div class="label">风格偏好</div>
                <div class="value">${JewelryDatabase.styles[analysis.stylePreference.primary] || '综合'}</div>
                <div class="tags">
                    ${customerInfo.preferences.map(p => `<span class="tag">${p}</span>`).join('')}
                </div>
            </div>
            <div class="analysis-item">
                <div class="label">性格特征</div>
                <div class="value">${analysis.personality.traits.join(' + ')}</div>
                <div class="tags">
                    <span class="tag">${analysis.decisionType.label}</span>
                </div>
            </div>
            <div class="analysis-item">
                <div class="label">决策特点</div>
                <div class="value">${analysis.decisionType.label}</div>
                <div class="tags">
                    ${Object.entries(analysis.decisionType.scores)
                        .filter(([_, score]) => score > 0)
                        .map(([type, _]) => `<span class="tag">${type === 'priceSensitive' ? '关注价格' : type === 'qualityFocused' ? '注重品质' : type === 'brandLoyal' ? '品牌导向' : type === 'designOriented' ? '追求设计' : '重视寓意'}</span>`)
                        .join('')}
                </div>
            </div>
        </div>
    `;
}

function displayRecommendedProducts(products) {
    const container = document.getElementById('recommendedProducts');
    
    container.innerHTML = products.map((product, index) => `
        <div class="product-card">
            <div class="product-badge">${['🥇 首选', '🥈 备选', '🥉 推荐'][index]}</div>
            <div class="product-match-score">
                <span class="score">${product.matchScore}</span>
                <span>匹配</span>
            </div>
            <div class="product-image">
                ${getProductEmoji(product.category)}
            </div>
            <div class="product-info">
                <div class="product-category">${JewelryDatabase.categories[product.category]?.name || product.category} · ${product.subType || ''}</div>
                <h4 class="product-name">${product.name}</h4>
                <div class="product-features">
                    ${(product.features || []).slice(0, 3).map(f => `<span class="product-feature">${f}</span>`).join('')}
                </div>
                <div class="product-price">¥${product.price.toLocaleString()}</div>
                <div class="product-reasons">
                    ${(product.matchReasons || []).slice(0, 3).map(r => `<div class="reason">${r}</div>`).join('')}
                </div>
                <div class="product-pitch">
                    <strong>💡 推荐话术：</strong>${product.pitchShort}
                </div>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="viewProductDetail('${product.id}')">
                        <span>📋 详情</span>
                    </button>
                    <button class="btn btn-primary" onclick="copyPitch('${product.id}')">
                        <span>📋 话术</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getProductEmoji(category) {
    const emojis = {
        ring: '💍',
        necklace: '📿',
        earring: '💎',
        bracelet: '✨',
        brooch: '🌸'
    };
    return emojis[category] || '💎';
}

function displaySalesStrategy(analysis) {
    const container = document.getElementById('salesStrategyContent');
    
    const approach = analysis.personality.salesApproach;
    const urgency = analysis.purchasePurpose.urgency;
    const decisionType = analysis.decisionType.label;
    
    container.innerHTML = `
        <div class="strategy-item">
            <h4>🎭 沟通策略</h4>
            <p>${approach}</p>
        </div>
        <div class="strategy-item">
            <h4>⏰ 紧迫程度</h4>
            <p>${urgency === 'high' ? '高紧迫 - 客户有明确时间节点，建议尽快跟进促成' : urgency === 'medium' ? '中等紧迫 - 保持联系，适时推进' : '低紧迫 - 长期培养，建立信任关系'}</p>
        </div>
        <div class="strategy-item">
            <h4>💬 重点话术</h4>
            <p>${getKeySellingPoints(analysis)}</p>
        </div>
        <div class="strategy-item">
            <h4>⚠️ 注意事项</h4>
            <p>${getAttentionPoints(analysis)}</p>
        </div>
    `;
}

function getKeySellingPoints(analysis) {
    const purpose = analysis.purchasePurpose.type;
    const points = {
        proposal: '强调永恒、独特的爱情寓意；突出钻石的品质和火彩；提及定制服务增加专属感',
        wedding: '强调成双成对、百年好合的寓意；介绍对戒的设计理念；提及售后保养服务',
        anniversary: '强调岁月沉淀的价值；推荐有收藏意义的款式；提及刻字等个性化服务',
        gift: '强调包装和仪式感；推荐有吉祥寓意的款式；提供礼品卡代写服务',
        investment: '强调宝石的稀缺性和升值潜力；展示证书和品质保证；介绍回购政策',
        daily: '强调百搭性和耐用性；推荐经典不过时的款式；介绍日常保养技巧',
        business: '强调品味和档次；推荐低调奢华的款式；提及品牌背书',
        selfReward: '强调自我关爱的重要性；推荐能提升气质的款式；鼓励犒劳自己的理念'
    };
    return points[purpose] || '根据客户关注点灵活调整话术，强调品质和服务';
}

function getAttentionPoints(analysis) {
    const points = [];
    
    if (analysis.decisionType.type === 'priceSensitive') {
        points.push('对价格敏感，多强调性价比和价值');
    }
    if (analysis.decisionType.type === 'qualityFocused') {
        points.push('注重品质，多展示证书和工艺细节');
    }
    if (analysis.personality.traits.includes('谨慎型')) {
        points.push('决策谨慎，给予充足考虑时间，不要催促');
    }
    if (analysis.personality.traits.includes('果断型')) {
        points.push('决策果断，快速展示核心卖点');
    }
    if (analysis.purchasePurpose.budgetFlexible) {
        points.push('预算有弹性，可适当推荐升级选项');
    }
    
    return points.length > 0 ? points.join('；') : '观察客户反应，灵活调整销售策略';
}

// ==================== 产品详情弹窗 ====================

function viewProductDetail(productId) {
    const product = JewelryProducts.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modalProductName').textContent = product.name;
    
    const gemstoneInfo = product.gemstone ? `
        <div class="spec-item">
            <div class="spec-label">主石</div>
            <div class="spec-value">${JewelryDatabase.gemstones[product.gemstone]?.name || product.gemstone}</div>
        </div>
        ${product.carat ? `
        <div class="spec-item">
            <div class="spec-label">克拉</div>
            <div class="spec-value">${product.carat}ct</div>
        </div>
        ` : ''}
        ${product.color ? `
        <div class="spec-item">
            <div class="spec-label">颜色</div>
            <div class="spec-value">${product.color}</div>
        </div>
        ` : ''}
        ${product.clarity ? `
        <div class="spec-item">
            <div class="spec-label">净度</div>
            <div class="spec-value">${product.clarity}</div>
        </div>
        ` : ''}
    ` : '';
    
    document.getElementById('modalProductContent').innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                ${getProductEmoji(product.category)}
            </div>
            <div class="product-detail-info">
                <h4>${JewelryDatabase.categories[product.category]?.name} · ${product.subType || ''}</h4>
                <h2>${product.name}</h2>
                <div class="product-specs">
                    <div class="spec-item">
                        <div class="spec-label">材质</div>
                        <div class="spec-value">${JewelryDatabase.materials[product.material]?.name || product.material}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">风格</div>
                        <div class="spec-value">${JewelryDatabase.styles[product.style] || product.style}</div>
                    </div>
                    ${gemstoneInfo}
                </div>
                <div class="product-detail-price">¥${product.price.toLocaleString()}</div>
                <div class="product-full-pitch">
                    <h4>💎 完整推荐话术</h4>
                    <p>${product.pitch}</p>
                </div>
                ${product.careTips ? `
                <div class="spec-item" style="margin-top: 16px;">
                    <div class="spec-label">💡 保养提示</div>
                    <div class="spec-value">${product.careTips}</div>
                </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.getElementById('productModal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// ==================== 工具函数 ====================

function copyPitch(productId) {
    const product = JewelryProducts.find(p => p.id === productId);
    if (!product) return;
    
    const fullPitch = `${product.name}\n价格：¥${product.price.toLocaleString()}\n\n推荐话术：\n${product.pitch}`;
    
    navigator.clipboard.writeText(fullPitch).then(() => {
        showToast('话术已复制到剪贴板');
    }).catch(() => {
        showToast('复制失败，请手动复制');
    });
}

function resetRecommendation() {
    document.getElementById('recommendationResult').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'flex';
    document.getElementById('customerForm').reset();
    
    // 重置选择状态
    selectedStyles.clear();
    selectedCategory = null;
    document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
    
    // 重置分析步骤
    document.querySelectorAll('.step').forEach(s => {
        s.classList.remove('active', 'completed');
    });
}

function exportReport() {
    window.print();
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 2000;
        animation: fadeInUp 0.3s;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// ==================== 会话计数 ====================

function loadSessionCount() {
    const count = parseInt(localStorage.getItem('jewelrySessionCount') || '0');
    document.getElementById('sessionCount').textContent = count;
}

function incrementSessionCount() {
    const count = parseInt(localStorage.getItem('jewelrySessionCount') || '0') + 1;
    localStorage.setItem('jewelrySessionCount', count);
    document.getElementById('sessionCount').textContent = count;
}

// ==================== 填充示例数据 ====================

function fillDemoCustomer() {
    const demos = [
        {
            name: '张先生',
            age: 30,
            gender: 'male',
            occupation: '企业高管',
            purpose: 'proposal',
            budget: '20000-50000',
            timeline: 'month',
            preferences: ['经典', '奢华'],
            category: 'ring',
            specialNeeds: '希望能在戒指内壁刻上我和女友的名字缩写'
        },
        {
            name: '李女士',
            age: 35,
            gender: 'female',
            occupation: '专业人士',
            purpose: 'selfReward',
            budget: '5000-20000',
            timeline: 'week',
            preferences: ['简约', '现代'],
            category: 'necklace',
            specialNeeds: '日常通勤佩戴，不要太夸张'
        },
        {
            name: '王先生',
            age: 45,
            gender: 'male',
            occupation: '企业主',
            purpose: 'anniversary',
            budget: '50000-100000',
            timeline: 'month',
            preferences: ['奢华', '经典'],
            category: 'necklace',
            specialNeeds: '结婚十周年纪念，希望有收藏价值'
        }
    ];
    
    const demo = demos[Math.floor(Math.random() * demos.length)];
    
    // 填充表单
    document.getElementById('customerName').value = demo.name;
    document.getElementById('customerAge').value = demo.age;
    document.getElementById('customerGender').value = demo.gender;
    document.getElementById('customerOccupation').value = demo.occupation;
    document.getElementById('purchasePurpose').value = demo.purpose;
    document.getElementById('budgetRange').value = demo.budget;
    document.getElementById('purchaseTimeline').value = demo.timeline;
    document.getElementById('specialNeeds').value = demo.specialNeeds || '';
    
    // 设置风格偏好
    selectedStyles = new Set(demo.preferences);
    document.querySelectorAll('#stylePreferences .tag').forEach(tag => {
        if (selectedStyles.has(tag.dataset.value)) {
            tag.classList.add('active');
        } else {
            tag.classList.remove('active');
        }
    });
    
    // 设置产品类别
    selectedCategory = demo.category;
    document.querySelectorAll('#categorySelection .category-card').forEach(card => {
        if (card.dataset.category === demo.category) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    
    showToast('已填充示例客户数据');
}

// 点击弹窗外部关闭
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});
