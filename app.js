// ==================== 配置 ====================
const DEEPSEEK_API_KEY = 'sk-d47be7663b894a58874ab5affb94bd3a';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

// ==================== 数据存储 ====================
let customers = JSON.parse(localStorage.getItem('customers')) || [];
let knowledgeBase = JSON.parse(localStorage.getItem('knowledgeBase')) || [];
let pendingImportData = [];

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    renderList();
    updateStats();
    updateKnowledgeStats();
    checkApiStatus();
    
    // 绑定表单提交
    document.getElementById('customerForm').addEventListener('submit', handleSubmit);
    
    // 初始化Excel上传
    initExcelUpload();
});

// ==================== API相关 ====================

// 检查API状态
async function checkApiStatus() {
    const statusDot = document.querySelector('.api-dot');
    const statusText = document.getElementById('apiStatusText');
    
    try {
        const response = await fetch(DEEPSEEK_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
                model: DEEPSEEK_MODEL,
                messages: [{ role: 'user', content: 'Hi' }],
                max_tokens: 5
            })
        });
        
        if (response.ok) {
            statusDot.classList.add('connected');
            statusText.textContent = 'Deepseek API 连接正常';
        } else {
            throw new Error('API响应异常');
        }
    } catch (error) {
        statusDot.classList.add('error');
        statusText.textContent = 'Deepseek API 连接失败，请检查网络或API Key';
    }
}

// 显示/隐藏Loading
function showLoading(show) {
    document.getElementById('loadingOverlay').style.display = show ? 'flex' : 'none';
}

// 调用Deepseek API进行客户评估
async function analyzeCustomerWithDeepseek(customer) {
    const knowledgeContext = buildKnowledgeContext();
    
    const prompt = `你是一位资深的B2B销售专家，现在需要评估一个潜在客户的质量和成交可能性。

## 内部知识库（历史成交/未成交案例参考）
${knowledgeContext || '暂无历史案例'}

## 待评估客户信息
- 姓名：${customer.name || '未知'}
- 公司：${customer.company || '未知'}
- 职位：${customer.position || '未知'}
- 联系方式：${customer.contact || '未知'}
- 客户来源：${customer.source || '未知'}
- 需求描述：${customer.need || '未提供'}
- 预算范围：${customer.budget || '未知'}
- 预计成交时间：${customer.timeline || '未知'}
- 补充备注：${customer.notes || '无'}

## 评估要求
请基于内部知识库中的历史案例经验，对这个客户进行深度分析：

1. **综合评分**（0-100分）：基于成交可能性给出精确评分
2. **优先级判定**：高/中/低
3. **成交概率**：百分比
4. **价值分析**：
   - 客户优势（为什么值得跟进）
   - 风险点（可能存在的问题）
5. **跟进策略**：具体的下一步行动建议
6. **预计成交金额**：估算可能的订单金额

请以JSON格式返回：
{
  "score": 85,
  "priority": "高",
  "probability": "75%",
  "strengths": ["优势1", "优势2"],
  "risks": ["风险1", "风险2"],
  "strategy": "具体的跟进策略建议",
  "estimatedAmount": "20-30万",
  "analysis": "总体分析总结"
}`;

    try {
        const response = await fetch(DEEPSEEK_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
                model: DEEPSEEK_MODEL,
                messages: [
                    {
                        role: 'system',
                        content: '你是专业的B2B客户评估专家，擅长基于历史数据判断客户质量和成交可能性。请给出客观、实用的评估结果。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.3,
                max_tokens: 2000
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'API请求失败');
        }

        const data = await response.json();
        const content = data.choices[0].message.content;
        
        // 解析JSON结果
        return parseDeepseekResponse(content);
        
    } catch (error) {
        console.error('Deepseek API调用失败:', error);
        // API失败时降级使用本地规则评分
        return fallbackLocalScoring(customer);
    }
}

// 解析Deepseek返回的JSON
function parseDeepseekResponse(content) {
    try {
        // 尝试提取JSON部分
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const result = JSON.parse(jsonMatch[0]);
            return {
                score: result.score || 50,
                priority: result.priority || '中',
                probability: result.probability || '50%',
                strengths: result.strengths || [],
                risks: result.risks || [],
                strategy: result.strategy || '建议进一步沟通了解需求',
                estimatedAmount: result.estimatedAmount || '未知',
                analysis: result.analysis || content,
                isAI: true
            };
        }
    } catch (e) {
        console.warn('JSON解析失败，使用文本分析');
    }
    
    // 解析失败时返回原始文本
    return {
        score: 50,
        priority: '中',
        probability: '50%',
        strengths: [],
        risks: [],
        strategy: '建议进一步沟通',
        estimatedAmount: '未知',
        analysis: content,
        isAI: true
    };
}

// 构建知识库上下文
function buildKnowledgeContext() {
    if (knowledgeBase.length === 0) return '';
    
    const successCases = knowledgeBase.filter(k => k.result === 'success');
    const failCases = knowledgeBase.filter(k => k.result === 'fail');
    
    let context = '';
    
    if (successCases.length > 0) {
        context += '\n### 历史成交案例（学习成功模式）：\n';
        successCases.slice(0, 5).forEach((c, i) => {
            context += `案例${i+1}：${c.name}\n`;
            context += `描述：${c.description.substring(0, 200)}...\n`;
            if (c.tags) context += `标签：${c.tags}\n`;
            context += '\n';
        });
    }
    
    if (failCases.length > 0) {
        context += '\n### 历史未成交案例（识别风险信号）：\n';
        failCases.slice(0, 5).forEach((c, i) => {
            context += `案例${i+1}：${c.name}\n`;
            context += `描述：${c.description.substring(0, 200)}...\n`;
            if (c.tags) context += `标签：${c.tags}\n`;
            context += '\n';
        });
    }
    
    return context;
}

// 本地规则评分（降级方案）
function fallbackLocalScoring(customer) {
    let score = 50;
    let priority = '中';
    
    // 简单规则评分
    if (customer.budget && customer.budget.includes('100万')) score += 20;
    else if (customer.budget && customer.budget.includes('50万')) score += 15;
    else if (customer.budget && customer.budget.includes('20万')) score += 10;
    
    if (customer.timeline === '1个月内') score += 15;
    else if (customer.timeline === '1-3个月') score += 10;
    
    if (customer.source === '转介绍') score += 10;
    
    score = Math.min(100, Math.max(0, score));
    
    if (score >= 75) priority = '高';
    else if (score >= 55) priority = '中';
    else priority = '低';
    
    return {
        score,
        priority,
        probability: score + '%',
        strengths: ['系统评估'],
        risks: ['API调用失败，使用规则评分'],
        strategy: '建议重新评估或人工判断',
        estimatedAmount: customer.budget || '未知',
        analysis: '（本地规则评分 - API调用失败）',
        isAI: false
    };
}

// ==================== 客户管理 ====================

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

async function handleSubmit(e) {
    e.preventDefault();
    showLoading(true);
    
    const customer = {
        id: generateId(),
        name: document.getElementById('name').value.trim(),
        company: document.getElementById('company').value.trim(),
        position: document.getElementById('position').value.trim(),
        contact: document.getElementById('contact').value.trim(),
        source: document.getElementById('source').value,
        need: document.getElementById('need').value.trim(),
        budget: document.getElementById('budget').value,
        timeline: document.getElementById('timeline').value,
        notes: document.getElementById('notes').value.trim(),
        createdAt: new Date().toISOString()
    };
    
    // 调用Deepseek分析
    const analysis = await analyzeCustomerWithDeepseek(customer);
    
    customer.score = analysis.score;
    customer.priority = analysis.priority;
    customer.analysis = analysis;
    
    customers.unshift(customer);
    saveCustomers();
    
    e.target.reset();
    renderList();
    updateStats();
    showLoading(false);
    
    showScoreModal(customer);
}

function saveCustomers() {
    localStorage.setItem('customers', JSON.stringify(customers));
}

// ==================== 渲染 ====================

function renderList() {
    const listContainer = document.getElementById('customerList');
    const filterPriority = document.getElementById('filterPriority').value;
    const sortBy = document.getElementById('sortBy').value;
    
    let filtered = customers;
    if (filterPriority !== 'all') {
        filtered = customers.filter(c => c.priority === filterPriority);
    }
    
    filtered = [...filtered].sort((a, b) => {
        switch (sortBy) {
            case 'score': return (b.score || 0) - (a.score || 0);
            case 'time': return new Date(b.createdAt) - new Date(a.createdAt);
            case 'name': return a.name.localeCompare(b.name);
            default: return 0;
        }
    });
    
    if (filtered.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <p>暂无客户数据</p>
                <p class="empty-hint">请在左侧添加客户信息</p>
            </div>`;
        return;
    }
    
    listContainer.innerHTML = filtered.map(customer => renderCustomerItem(customer)).join('');
}

function renderCustomerItem(customer) {
    const priorityClass = customer.priority === '高' ? 'high-priority' : 
                         customer.priority === '中' ? 'medium-priority' : 'low-priority';
    const scoreClass = customer.score >= 75 ? 'score-high' : 
                      customer.score >= 55 ? 'score-medium' : 'score-low';
    const tagClass = customer.priority === '高' ? 'tag-high' : 
                    customer.priority === '中' ? 'tag-medium' : 'tag-low';
    const aiBadge = customer.analysis?.isAI ? '<span class="ai-badge">🤖 AI</span>' : '';
    
    const createdDate = new Date(customer.createdAt).toLocaleDateString('zh-CN');
    
    return `
        <div class="customer-item ${priorityClass}">
            <div class="customer-header">
                <div>
                    <div class="customer-name">${escapeHtml(customer.name)} ${aiBadge}</div>
                    <div class="customer-company">
                        ${customer.company ? escapeHtml(customer.company) : '公司未填写'}
                        ${customer.position ? ` · ${escapeHtml(customer.position)}` : ''}
                    </div>
                </div>
                <div class="score-badge">
                    <div class="score-value ${scoreClass}">${customer.score}</div>
                    <span class="score-label">评分</span>
                </div>
            </div>
            
            <div class="customer-body">
                <div class="customer-need">${escapeHtml(customer.need)}</div>
                <div class="customer-meta">
                    ${customer.budget ? `<span>💰 ${customer.budget}</span>` : ''}
                    ${customer.timeline ? `<span>⏰ ${customer.timeline}</span>` : ''}
                    ${customer.source ? `<span>📍 ${customer.source}</span>` : ''}
                    ${customer.analysis?.probability ? `<span>📊 成交概率 ${customer.analysis.probability}</span>` : ''}
                    <span>📅 ${createdDate}</span>
                </div>
            </div>
            
            <div class="customer-tags">
                <span class="tag ${tagClass}">${customer.priority}优先级</span>
                ${customer.source ? `<span class="tag tag-source">${customer.source}</span>` : ''}
                ${customer.budget && customer.budget !== '不明确' ? `<span class="tag tag-budget">${customer.budget}</span>` : ''}
                ${customer.analysis?.estimatedAmount && customer.analysis.estimatedAmount !== '未知' ? 
                    `<span class="tag tag-amount">预估${customer.analysis.estimatedAmount}</span>` : ''}
            </div>
            
            <div class="customer-footer">
                <div class="customer-actions">
                    <button class="btn btn-primary btn-sm" onclick="viewScore('${customer.id}')">查看分析</button>
                    <button class="btn btn-secondary btn-sm" onclick="deleteCustomer('${customer.id}')">删除</button>
                </div>
                <div>${customer.contact ? `📞 ${escapeHtml(customer.contact)}` : ''}</div>
            </div>
        </div>`;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateStats() {
    document.getElementById('totalCount').textContent = customers.length;
    document.getElementById('highCount').textContent = customers.filter(c => c.priority === '高').length;
    document.getElementById('mediumCount').textContent = customers.filter(c => c.priority === '中').length;
    document.getElementById('lowCount').textContent = customers.filter(c => c.priority === '低').length;
}

// ==================== 弹窗 ====================

function viewScore(id) {
    const customer = customers.find(c => c.id === id);
    if (customer) showScoreModal(customer);
}

function showScoreModal(customer) {
    const modal = document.getElementById('scoreModal');
    const content = document.getElementById('scoreContent');
    
    const priorityClass = customer.priority === '高' ? 'high' : 
                         customer.priority === '中' ? 'medium' : 'low';
    
    const analysis = customer.analysis || {};
    
    content.innerHTML = `
        <div class="score-detail ${priorityClass}">
            <div class="score-circle">${customer.score}</div>
            <div class="priority-label">${customer.priority}优先级客户</div>
            <div class="probability-badge">成交概率: ${analysis.probability || '未知'}</div>
            ${analysis.estimatedAmount && analysis.estimatedAmount !== '未知' ? 
                `<div class="amount-badge">预估金额: ${analysis.estimatedAmount}</div>` : ''}
        </div>
        
        <div class="analysis-sections">
            ${analysis.strengths && analysis.strengths.length > 0 ? `
                <div class="analysis-section">
                    <h4>✅ 客户优势</h4>
                    <ul>${analysis.strengths.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
                </div>
            ` : ''}
            
            ${analysis.risks && analysis.risks.length > 0 ? `
                <div class="analysis-section">
                    <h4>⚠️ 风险提示</h4>
                    <ul>${analysis.risks.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
                </div>
            ` : ''}
            
            ${analysis.strategy ? `
                <div class="analysis-section strategy">
                    <h4>🎯 跟进策略</h4>
                    <p>${escapeHtml(analysis.strategy)}</p>
                </div>
            ` : ''}
            
            <div class="analysis-section ai-analysis-box">
                <h4>🤖 AI深度分析</h4>
                <p>${escapeHtml(analysis.analysis || '暂无详细分析')}</p>
                ${analysis.isAI === false ? '<p class="api-fallback-notice">（API调用失败，使用本地规则评分）</p>' : ''}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('scoreModal').classList.remove('active');
}

function deleteCustomer(id) {
    if (confirm('确定要删除这个客户吗？')) {
        customers = customers.filter(c => c.id !== id);
        saveCustomers();
        renderList();
        updateStats();
    }
}

// ==================== 知识库管理 ====================

function updateKnowledgeStats() {
    const successCount = knowledgeBase.filter(k => k.result === 'success').length;
    const failCount = knowledgeBase.filter(k => k.result === 'fail').length;
    
    document.getElementById('knowledgeStats').innerHTML = `
        <span class="knowledge-tag success">✅ 成交案例: ${successCount}</span>
        <span class="knowledge-tag fail">❌ 流失案例: ${failCount}</span>
    `;
}

function showKnowledgeModal() {
    document.getElementById('knowledgeModal').classList.add('active');
    renderKnowledgeList();
}

function closeKnowledgeModal() {
    document.getElementById('knowledgeModal').classList.remove('active');
}

function addKnowledgeCase() {
    const name = document.getElementById('caseName').value.trim();
    const result = document.getElementById('caseResult').value;
    const description = document.getElementById('caseDesc').value.trim();
    const tags = document.getElementById('caseTags').value.trim();
    
    if (!name || !result || !description) {
        alert('请填写完整的案例信息');
        return;
    }
    
    knowledgeBase.unshift({
        id: generateId(),
        name,
        result,
        description,
        tags,
        createdAt: new Date().toISOString()
    });
    
    localStorage.setItem('knowledgeBase', JSON.stringify(knowledgeBase));
    
    // 清空表单
    document.getElementById('caseName').value = '';
    document.getElementById('caseResult').value = '';
    document.getElementById('caseDesc').value = '';
    document.getElementById('caseTags').value = '';
    
    updateKnowledgeStats();
    renderKnowledgeList();
}

function renderKnowledgeList() {
    const list = document.getElementById('knowledgeList');
    
    if (knowledgeBase.length === 0) {
        list.innerHTML = '<p class="knowledge-empty">暂无案例，请添加历史成交/未成交客户案例</p>';
        return;
    }
    
    list.innerHTML = knowledgeBase.map(item => `
        <div class="knowledge-item ${item.result}">
            <div class="knowledge-header">
                <span class="knowledge-result">${item.result === 'success' ? '✅ 成交' : '❌ 未成交'}</span>
                <span class="knowledge-title">${escapeHtml(item.name)}</span>
                <button class="knowledge-delete" onclick="deleteKnowledgeCase('${item.id}')">删除</button>
            </div>
            <p class="knowledge-desc">${escapeHtml(item.description.substring(0, 100))}...</p>
            ${item.tags ? `<span class="knowledge-tags">标签: ${escapeHtml(item.tags)}</span>` : ''}
        </div>
    `).join('');
}

function deleteKnowledgeCase(id) {
    if (confirm('确定删除这个案例吗？')) {
        knowledgeBase = knowledgeBase.filter(k => k.id !== id);
        localStorage.setItem('knowledgeBase', JSON.stringify(knowledgeBase));
        updateKnowledgeStats();
        renderKnowledgeList();
    }
}

// ==================== Excel导入 ====================

function initExcelUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('excelFile');
    
    if (!uploadArea || !fileInput) return;
    
    uploadArea.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') fileInput.click();
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) handleExcelFile(e.target.files[0]);
    });
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (file.name.match(/\.(xlsx|xls|csv)$/i)) {
                handleExcelFile(file);
            } else {
                alert('请上传Excel文件 (.xlsx, .xls) 或CSV文件');
            }
        }
    });
}

async function handleExcelFile(file) {
    showLoading(true);
    const reader = new FileReader();
    
    reader.onload = async (e) => {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
            
            if (jsonData.length < 2) {
                alert('Excel文件为空或格式不正确');
                showLoading(false);
                return;
            }
            
            const headers = jsonData[0].map(h => String(h).trim());
            const columnMap = {
                name: headers.findIndex(h => h.includes('姓名') || h.toLowerCase() === 'name'),
                company: headers.findIndex(h => h.includes('公司') || h.toLowerCase() === 'company'),
                position: headers.findIndex(h => h.includes('职位') || h.toLowerCase() === 'position'),
                contact: headers.findIndex(h => h.includes('联系方式') || h.includes('电话') || h.toLowerCase() === 'contact'),
                source: headers.findIndex(h => h.includes('来源') || h.toLowerCase() === 'source'),
                need: headers.findIndex(h => h.includes('需求') || h.toLowerCase() === 'need'),
                budget: headers.findIndex(h => h.includes('预算') || h.toLowerCase() === 'budget'),
                timeline: headers.findIndex(h => h.includes('时间') || h.includes('成交') || h.toLowerCase() === 'timeline'),
                notes: headers.findIndex(h => h.includes('备注') || h.toLowerCase() === 'notes')
            };
            
            if (columnMap.name === -1 || columnMap.need === -1) {
                alert('Excel缺少必要的列：客户姓名、需求描述');
                showLoading(false);
                return;
            }
            
            pendingImportData = [];
            const errors = [];
            const rows = jsonData.slice(1);
            
            // 批量处理，但限制API调用频率
            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                if (row.length === 0 || !row[columnMap.name]) continue;
                
                const customer = {
                    id: generateId(),
                    name: String(row[columnMap.name] || '').trim(),
                    company: columnMap.company !== -1 ? String(row[columnMap.company] || '').trim() : '',
                    position: columnMap.position !== -1 ? String(row[columnMap.position] || '').trim() : '',
                    contact: columnMap.contact !== -1 ? String(row[columnMap.contact] || '').trim() : '',
                    source: columnMap.source !== -1 ? String(row[columnMap.source] || '').trim() : '',
                    need: String(row[columnMap.need] || '').trim(),
                    budget: columnMap.budget !== -1 ? String(row[columnMap.budget] || '').trim() : '',
                    timeline: columnMap.timeline !== -1 ? String(row[columnMap.timeline] || '').trim() : '',
                    notes: columnMap.notes !== -1 ? String(row[columnMap.notes] || '').trim() : '',
                    createdAt: new Date().toISOString()
                };
                
                if (!customer.name || !customer.need) {
                    errors.push(`第${i + 2}行：客户姓名或需求描述为空`);
                    continue;
                }
                
                // 更新loading提示
                document.querySelector('.loading-hint').textContent = 
                    `正在分析第 ${i + 1}/${rows.filter(r => r.length > 0 && r[columnMap.name]).length} 个客户...`;
                
                // 调用Deepseek分析
                const analysis = await analyzeCustomerWithDeepseek(customer);
                customer.score = analysis.score;
                customer.priority = analysis.priority;
                customer.analysis = analysis;
                
                pendingImportData.push(customer);
                
                // 简单的频率限制
                await new Promise(r => setTimeout(r, 500));
            }
            
            showLoading(false);
            showImportResult(errors);
            
        } catch (error) {
            console.error('解析Excel失败:', error);
            alert('解析Excel文件失败');
            showLoading(false);
        }
    };
    
    reader.readAsArrayBuffer(file);
}

function showImportResult(errors) {
    const modal = document.getElementById('importResultModal');
    const summary = document.getElementById('importSummary');
    const list = document.getElementById('importList');
    
    const successCount = pendingImportData.length;
    const errorCount = errors.length;
    const highCount = pendingImportData.filter(c => c.priority === '高').length;
    
    summary.innerHTML = `
        <div class="import-stat">
            <div class="import-stat-value success">${successCount}</div>
            <div class="import-stat-label">可导入</div>
        </div>
        <div class="import-stat">
            <div class="import-stat-value error">${errorCount}</div>
            <div class="import-stat-label">错误</div>
        </div>
        <div class="import-stat">
            <div class="import-stat-value">${highCount}</div>
            <div class="import-stat-label">高优先级</div>
        </div>
    `;
    
    let listHTML = '';
    
    errors.forEach(error => {
        listHTML += `
            <div class="import-item error">
                <span class="import-status-icon">❌</span>
                <div class="import-info">
                    <div class="import-name">导入错误</div>
                    <div class="import-detail">${error}</div>
                </div>
            </div>`;
    });
    
    pendingImportData.forEach(customer => {
        const statusIcon = customer.priority === '高' ? '🔥' : 
                          customer.priority === '中' ? '⭐' : '💤';
        listHTML += `
            <div class="import-item">
                <span class="import-status-icon">${statusIcon}</span>
                <div class="import-info">
                    <div class="import-name">${escapeHtml(customer.name)} ${customer.company ? `(${escapeHtml(customer.company)})` : ''}</div>
                    <div class="import-detail">${customer.analysis?.probability ? `成交概率 ${customer.analysis.probability} · ` : ''}${escapeHtml(customer.need.substring(0, 40))}...</div>
                </div>
                <div class="import-score">${customer.score}分</div>
            </div>`;
    });
    
    list.innerHTML = listHTML || '<p class="empty-state">无数据</p>';
    modal.classList.add('active');
}

function confirmImport() {
    if (pendingImportData.length === 0) return;
    
    customers.unshift(...pendingImportData);
    saveCustomers();
    renderList();
    updateStats();
    closeImportModal();
    document.getElementById('excelFile').value = '';
    alert(`成功导入 ${pendingImportData.length} 个客户！`);
    pendingImportData = [];
}

function closeImportModal() {
    document.getElementById('importResultModal').classList.remove('active');
    pendingImportData = [];
}

function downloadTemplate() {
    const templateData = [
        ['客户姓名', '公司名称', '职位', '联系方式', '客户来源', '需求描述', '预算范围', '预计成交时间', '备注'],
        ['张总', '华创科技', '人力资源总监', '13800138000', '转介绍', '公司需要AI培训服务', '20-50万', '1-3个月', '通过朋友介绍'],
        ['李经理', '未来网络', '运营经理', 'li@example.com', '线上咨询', '了解AI运营优化方案', '5-20万', '3-6个月', ''],
    ];
    
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    ws['!cols'] = [
        { wch: 12 }, { wch: 15 }, { wch: 12 }, { wch: 15 }, 
        { wch: 12 }, { wch: 40 }, { wch: 12 }, { wch: 12 }, { wch: 20 }
    ];
    
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '客户导入模板');
    XLSX.writeFile(wb, '客户导入模板.xlsx');
}

// ==================== 工具函数 ====================

function fillDemoData() {
    const demoData = [
        { name: '张总', company: '华创科技', position: '人力资源总监', contact: '138****8888', source: '转介绍', need: '公司正在推进数字化转型，需要为200+员工提供AI工具使用培训，提升办公效率。', budget: '20-50万', timeline: '1-3个月' },
        { name: '李经理', company: '未来网络', position: '运营经理', contact: 'li@example.com', source: '线上咨询', need: '想了解AI如何帮助我们优化内容运营流程，降低成本。', budget: '5-20万', timeline: '3-6个月' },
    ];
    
    const random = demoData[Math.floor(Math.random() * demoData.length)];
    Object.keys(random).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.value = random[key];
    });
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}
