// ==================== 数据存储 ====================
const Storage = {
    getShipments: () => JSON.parse(localStorage.getItem('inventory_shipments') || '[]'),
    saveShipments: (data) => localStorage.setItem('inventory_shipments', JSON.stringify(data)),
    getEntries: () => JSON.parse(localStorage.getItem('inventory_entries') || '[]'),
    saveEntries: (data) => localStorage.setItem('inventory_entries', JSON.stringify(data)),
};

// ==================== 工具函数 ====================
function generateId() {
    return 'SH' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4).toUpperCase();
}

function formatDate(date) {
    return new Date(date).toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatDateShort(date) {
    return new Date(date).toLocaleDateString('zh-CN');
}

// Toast 提示
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `<span>${icons[type] || '✅'}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== 供应商页面 ====================
let currentQRCode = null;
let currentShipmentData = null;

function initSupplierPage() {
    loadShipmentHistory();
    
    document.getElementById('shippingForm')?.addEventListener('submit', handleGenerateQR);
}

function handleGenerateQR(e) {
    e.preventDefault();
    
    // 收集表单数据
    const data = {
        id: generateId(),
        supplierName: document.getElementById('supplierName').value.trim(),
        supplierContact: document.getElementById('supplierContact').value.trim(),
        trackingNo: document.getElementById('trackingNo').value.trim(),
        carrier: document.getElementById('carrier').value,
        productName: document.getElementById('productName').value.trim(),
        productCode: document.getElementById('productCode').value.trim(),
        quantity: document.getElementById('quantity').value,
        unit: document.getElementById('unit').value,
        batchNo: document.getElementById('batchNo').value.trim(),
        productionDate: document.getElementById('productionDate').value,
        remark: document.getElementById('remark').value.trim(),
        createdAt: new Date().toISOString()
    };
    
    currentShipmentData = data;
    
    // 生成二维码
    generateQRCode(data);
    
    // 显示信息预览
    showShipmentPreview(data);
    
    // 显示操作按钮
    document.getElementById('qrActions').style.display = 'flex';
    document.getElementById('shipmentInfo').style.display = 'block';
    
    showToast('二维码生成成功！', 'success');
}

function generateQRCode(data) {
    const qrDisplay = document.getElementById('qrDisplay');
    qrDisplay.innerHTML = '<div id="qrcode"></div>';
    
    // 将数据转为 JSON 字符串
    const qrData = JSON.stringify(data);
    
    // 使用 QRCode.js 生成
    currentQRCode = new QRCode(document.getElementById('qrcode'), {
        text: qrData,
        width: 200,
        height: 200,
        colorDark: '#1f2937',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
    
    // 同时准备打印内容
    const printArea = document.getElementById('printQR');
    printArea.innerHTML = '';
    new QRCode(printArea, {
        text: qrData,
        width: 150,
        height: 150,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
    
    document.getElementById('printTitle').textContent = data.productName;
    document.getElementById('printCode').textContent = `批次: ${data.batchNo || data.id}`;
}

function showShipmentPreview(data) {
    const infoList = document.getElementById('infoList');
    infoList.innerHTML = `
        <div class="info-item">
            <span class="info-label">货物名称</span>
            <span class="info-value">${data.productName}</span>
        </div>
        <div class="info-item">
            <span class="info-label">数量</span>
            <span class="info-value">${data.quantity} ${data.unit}</span>
        </div>
        <div class="info-item">
            <span class="info-label">供应商</span>
            <span class="info-value">${data.supplierName}</span>
        </div>
        <div class="info-item">
            <span class="info-label">物流单号</span>
            <span class="info-value">${data.trackingNo || '-'}</span>
        </div>
        <div class="info-item">
            <span class="info-label">发货单号</span>
            <span class="info-value">${data.id}</span>
        </div>
    `;
}

function printQR() {
    if (!currentQRCode) {
        showToast('请先生成二维码', 'warning');
        return;
    }
    window.print();
}

function downloadQR() {
    if (!currentQRCode) {
        showToast('请先生成二维码', 'warning');
        return;
    }
    
    const canvas = document.querySelector('#qrcode canvas');
    if (canvas) {
        const link = document.createElement('a');
        link.download = `发货单-${currentShipmentData?.id || 'QR'}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast('二维码已下载', 'success');
    }
}

function saveShipment() {
    if (!currentShipmentData) {
        showToast('没有可保存的发货信息', 'warning');
        return;
    }
    
    const shipments = Storage.getShipments();
    shipments.unshift(currentShipmentData);
    Storage.saveShipments(shipments);
    
    loadShipmentHistory();
    showToast('发货信息已保存', 'success');
    
    // 重置表单
    document.getElementById('shippingForm').reset();
    document.getElementById('qrDisplay').innerHTML = `
        <div class="qr-placeholder">
            <div class="qr-icon">📦</div>
            <p>填写左侧表单后生成二维码</p>
        </div>
    `;
    document.getElementById('qrActions').style.display = 'none';
    document.getElementById('shipmentInfo').style.display = 'none';
    currentQRCode = null;
    currentShipmentData = null;
}

function loadShipmentHistory() {
    const shipments = Storage.getShipments();
    const container = document.getElementById('shipmentList');
    
    if (shipments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <p>暂无发货记录</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = shipments.map(item => `
        <div class="shipment-item">
            <div class="item-icon">📦</div>
            <div class="item-info">
                <div class="item-title">${item.productName}</div>
                <div class="item-meta">
                    <span>数量: ${item.quantity} ${item.unit}</span>
                    <span>供应商: ${item.supplierName}</span>
                    <span>时间: ${formatDateShort(item.createdAt)}</span>
                </div>
            </div>
            <div class="item-status pending">已发货</div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm('确定要清空所有发货记录吗？此操作不可恢复。')) {
        Storage.saveShipments([]);
        loadShipmentHistory();
        showToast('记录已清空', 'success');
    }
}

function fillDemoData() {
    const demoData = {
        supplierName: '深圳市华创科技有限公司',
        supplierContact: '0755-88888888',
        trackingNo: 'SF1234567890',
        carrier: '顺丰',
        productName: '电子元器件A型芯片',
        productCode: 'SKU-2024-EC-001',
        quantity: '100',
        unit: '箱',
        batchNo: 'BATCH-20240308',
        productionDate: '2024-03-01',
        remark: '易碎品，轻拿轻放'
    };
    
    Object.keys(demoData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.value = demoData[key];
    });
}

// ==================== 仓库入库页面 ====================
let html5QrCode = null;
let isScanning = false;
let currentScanData = null;

function initReceiverPage() {
    // 设置默认日期为今天
    document.getElementById('entryDate').valueAsDate = new Date();
    
    loadEntryHistory();
    
    document.getElementById('entryForm')?.addEventListener('submit', handleEntry);
}

function startScanner() {
    if (isScanning) return;
    
    const reader = document.getElementById('reader');
    reader.innerHTML = '';
    
    html5QrCode = new Html5Qrcode('reader');
    
    const config = {
        fps: 10,
        qrbox: { width: 200, height: 200 },
        aspectRatio: 1
    };
    
    html5QrCode.start(
        { facingMode: 'environment' },
        config,
        onScanSuccess,
        onScanFailure
    ).then(() => {
        isScanning = true;
        document.getElementById('startBtn').style.display = 'none';
        document.getElementById('stopBtn').style.display = 'inline-flex';
        document.getElementById('torchBtn').style.display = 'inline-flex';
        showToast('摄像头已启动，请对准二维码', 'info');
    }).catch(err => {
        console.error('启动失败:', err);
        showToast('摄像头启动失败: ' + err.message, 'error');
    });
}

function stopScanner() {
    if (!html5QrCode || !isScanning) return;
    
    html5QrCode.stop().then(() => {
        isScanning = false;
        document.getElementById('startBtn').style.display = 'inline-flex';
        document.getElementById('stopBtn').style.display = 'none';
        document.getElementById('torchBtn').style.display = 'none';
        document.getElementById('reader').innerHTML = '';
    }).catch(err => {
        console.error('停止失败:', err);
    });
}

function toggleTorch() {
    // 手电筒控制（如果设备支持）
    showToast('手电筒功能需要设备支持', 'info');
}

function onScanSuccess(decodedText, decodedResult) {
    // 播放提示音
    const beep = document.getElementById('beepSound');
    if (beep) {
        beep.currentTime = 0;
        beep.play().catch(() => {});
    }
    
    // 解析二维码数据
    parseQRCode(decodedText);
    
    // 可选：扫描成功后停止扫描
    // stopScanner();
}

function onScanFailure(error) {
    // 扫描失败（没有识别到二维码）是正常现象，不需要处理
}

function parseManualCode() {
    const code = document.getElementById('manualCode').value.trim();
    if (!code) {
        showToast('请输入二维码内容', 'warning');
        return;
    }
    parseQRCode(code);
}

function parseQRCode(qrData) {
    try {
        let data;
        
        // 尝试解析为 JSON
        try {
            data = JSON.parse(qrData);
        } catch (e) {
            // 如果不是 JSON，可能是纯文本
            showToast('无法识别二维码格式', 'error');
            return;
        }
        
        // 验证必要字段
        if (!data.productName || !data.quantity) {
            showToast('二维码数据不完整', 'error');
            return;
        }
        
        currentScanData = data;
        
        // 填充表单
        fillEntryForm(data);
        
        // 显示扫描结果
        showScanResult(data);
        
        showToast('二维码识别成功，信息已自动填充', 'success');
        
    } catch (error) {
        console.error('解析失败:', error);
        showToast('二维码解析失败', 'error');
    }
}

function fillEntryForm(data) {
    // 货物信息
    document.getElementById('entryProductName').value = data.productName || '';
    document.getElementById('entryProductCode').value = data.productCode || '';
    document.getElementById('entryQuantity').value = data.quantity || '';
    document.getElementById('entryUnit').value = data.unit || '件';
    document.getElementById('entryBatchNo').value = data.batchNo || '';
    document.getElementById('entryProductionDate').value = data.productionDate || '';
    
    // 供应商信息
    document.getElementById('entrySupplierName').value = data.supplierName || '';
    document.getElementById('entrySupplierContact').value = data.supplierContact || '';
    document.getElementById('entryTrackingNo').value = data.trackingNo || '';
    document.getElementById('entryCarrier').value = data.carrier || '';
}

function showScanResult(data) {
    const resultDiv = document.getElementById('scanResult');
    const contentDiv = document.getElementById('resultContent');
    
    resultDiv.style.display = 'block';
    contentDiv.innerHTML = `
        <div class="info-item">
            <span class="info-label">货物名称</span>
            <span class="info-value">${data.productName}</span>
        </div>
        <div class="info-item">
            <span class="info-label">数量</span>
            <span class="info-value">${data.quantity} ${data.unit || '件'}</span>
        </div>
        <div class="info-item">
            <span class="info-label">供应商</span>
            <span class="info-value">${data.supplierName || '-'}</span>
        </div>
        <div class="info-item">
            <span class="info-label">发货单号</span>
            <span class="info-value">${data.id || '-'}</span>
        </div>
    `;
}

function handleEntry(e) {
    e.preventDefault();
    
    const entryData = {
        id: 'EN' + Date.now().toString(36).toUpperCase(),
        // 货物信息
        productName: document.getElementById('entryProductName').value.trim(),
        productCode: document.getElementById('entryProductCode').value.trim(),
        quantity: document.getElementById('entryQuantity').value,
        unit: document.getElementById('entryUnit').value,
        batchNo: document.getElementById('entryBatchNo').value.trim(),
        productionDate: document.getElementById('entryProductionDate').value,
        // 供应商信息
        supplierName: document.getElementById('entrySupplierName').value.trim(),
        supplierContact: document.getElementById('entrySupplierContact').value.trim(),
        trackingNo: document.getElementById('entryTrackingNo').value.trim(),
        carrier: document.getElementById('entryCarrier').value.trim(),
        // 入库信息
        warehouse: document.getElementById('warehouse').value,
        storageLocation: document.getElementById('storageLocation').value.trim(),
        entryDate: document.getElementById('entryDate').value,
        inspector: document.getElementById('inspector').value.trim(),
        inspectStatus: document.querySelector('input[name="inspectStatus"]:checked')?.value || '合格',
        remark: document.getElementById('entryRemark').value.trim(),
        // 原始发货数据
        shipmentData: currentScanData,
        createdAt: new Date().toISOString()
    };
    
    // 保存入库记录
    const entries = Storage.getEntries();
    entries.unshift(entryData);
    Storage.saveEntries(entries);
    
    loadEntryHistory();
    showToast('入库登记成功！', 'success');
    
    // 重置表单
    resetForm();
}

function resetForm() {
    document.getElementById('entryForm').reset();
    document.getElementById('entryDate').valueAsDate = new Date();
    document.getElementById('scanResult').style.display = 'none';
    currentScanData = null;
}

function loadEntryHistory() {
    const entries = Storage.getEntries();
    renderEntryList(entries);
}

function renderEntryList(entries) {
    const container = document.getElementById('entryList');
    
    if (entries.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <p>暂无入库记录</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = entries.map(item => `
        <div class="entry-item">
            <div class="item-icon entry">📥</div>
            <div class="item-info">
                <div class="item-title">${item.productName}</div>
                <div class="item-meta">
                    <span>入库: ${item.quantity} ${item.unit}</span>
                    <span>仓库: ${item.warehouse}</span>
                    <span>位置: ${item.storageLocation || '-'}</span>
                    <span>验收: ${item.inspector}</span>
                    <span>时间: ${formatDateShort(item.createdAt)}</span>
                </div>
            </div>
            <div class="item-status ${item.inspectStatus === '合格' ? 'completed' : 'pending'}">
                ${item.inspectStatus}
            </div>
        </div>
    `).join('');
}

function filterEntries() {
    const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
    const entries = Storage.getEntries();
    
    const filtered = entries.filter(item => 
        item.productName.toLowerCase().includes(keyword) ||
        item.supplierName.toLowerCase().includes(keyword) ||
        item.productCode.toLowerCase().includes(keyword) ||
        item.batchNo.toLowerCase().includes(keyword)
    );
    
    renderEntryList(filtered);
}

function clearEntryHistory() {
    if (confirm('确定要清空所有入库记录吗？此操作不可恢复。')) {
        Storage.saveEntries([]);
        loadEntryHistory();
        showToast('记录已清空', 'success');
    }
}

// ==================== 页面加载 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 根据页面初始化
    if (document.getElementById('shippingForm')) {
        initSupplierPage();
    }
    if (document.getElementById('entryForm')) {
        initReceiverPage();
    }
});
