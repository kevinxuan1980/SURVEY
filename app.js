// ===== Data =====
const DIMENSIONS = [
    {
        key: 'success', icon: '🎯', name: '成功',
        desc: '明确倡议的目的或宗旨',
        questions: [
            '定义对变革管理过程的输入（可能包括业务案例、章程、范围或计划）。',
            '组织的效益有被完整定义（组织获得的效益）。',
            '项目目标有被完整定义（项目实现的目标）。',
            '采纳和使用目标有被完整定义。',
            '确定效益和目标的计量单位。',
            '设定了效益和目标的优先次序。',
            '指定效益和目标拥有人。',
            '已经完成依赖于人员的效益和目标的评估。',
            '成功的定义很明确，随时可以开始交流。',
            '发起者联盟成员对与成功的定义保持一致。'
        ]
    },
    {
        key: 'leadership', icon: '👑', name: '领导/发起',
        desc: '提供策略、方向和指引',
        questions: [
            '变革有一个主要发起人，主要发起人拥有对人员、流程和系统的必要权限，以授权和资助变革。',
            '主要发起人要能够清楚地说明变革的本质、变革的原因以及变革对组织的效益。',
            '组织有定义出明确愿景和策略。',
            '变革与组织的策略和愿景一致。',
            '变革与其他竞争项目的优先次序已设定并已进行沟通。',
            '主要发起人解决项目进度、范围和资源有关的问题并做出决策。',
            '主要发起人在变革的整个生命周期中都有积极且引人注目的参与。',
            '主要发起人通过建立发起人联盟，鼓励高级领导人参与并支持变革。',
            '主要发起人与员工直接地建立对变革必要性的认知。',
            '主要发起人通过庆祝成功和解决阻力明显地巩固了变革。'
        ]
    },
    {
        key: 'project', icon: '📋', name: '项目管理',
        desc: '通过设计、开发和交付解决方案来解决变革的技术方面',
        questions: [
            '明确定义变革的本质，包括谁受到影响以及如何受到影响。',
            '项目有具体目标。',
            '项目有明确定义出范围。',
            '指派了一个项目经理来管理项目生命周期。',
            '确定了项目里程碑并完成项目进度表。',
            '完成具有可交付成果的工作分解结构。',
            '确定并获取项目所需资源。',
            '与项目团队和主要利益相关者规划定期会议，追踪进度并解决问题。',
            '项目经理了解变革管理在确保变革被采纳和使用方面的价值。',
            '变革管理计划已经与项目管理计划整合。'
        ]
    },
    {
        key: 'change', icon: '🔄', name: '变革管理',
        desc: '通过使人们参与、采用和使用解决方案来实现结果和成果',
        questions: [
            '变革采用结构化的变革管理方法交付组织效益。',
            '已完成变革对个人和组织影响的评估。',
            '已完成变革风险评估。',
            '该变革具有具体的采纳和使用目标。',
            '已完成发起人联盟实力评估。',
            '已完成定制调整的变革管理策略并获得必要的发起承诺。',
            '已确定、获取和准备执行变革策略和计划所需的资源。',
            '旨在减轻阻力并实现采用和使用的变革管理计划已经完成并且正在实施。',
            '变革管理的有效性正被监视中，并根据需要采取适应性措施以实现采用和使用。',
            '组织准备好拥有并维持这项变革。'
        ]
    }
];

const RATINGS = [
    { value: 1, label: '不足' },
    { value: 2, label: '有差距' },
    { value: 3, label: '达标' },
    { value: 4, label: '还行' },
    { value: 5, label: '优秀' }
];

// ===== State =====
let currentDimIndex = 0;

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    buildPanels();
});

function buildPanels() {
    const container = document.getElementById('dimPanels');
    container.innerHTML = '';
    DIMENSIONS.forEach((dim, dIdx) => {
        const panel = document.createElement('div');
        panel.className = `dim-panel ${dIdx === 0 ? 'active' : ''}`;
        panel.id = `panel-${dim.key}`;
        panel.innerHTML = `
            <div class="panel-header">
                <div class="panel-title">${dim.icon} ${dim.name}</div>
                <div class="panel-desc">${dim.desc}</div>
            </div>
            <div class="question-list">
                ${dim.questions.map((q, qIdx) => `
                    <div class="question-item" id="qi-${dIdx}-${qIdx}">
                        <div class="q-header">
                            <div class="q-number">${qIdx + 1}</div>
                            <div class="q-text">${q}</div>
                        </div>
                        <div class="rating-group">
                            ${RATINGS.map(r => `
                                <div class="rating-option">
                                    <input type="radio" name="q_${dIdx}_${qIdx}" id="r_${dIdx}_${qIdx}_${r.value}" value="${r.value}"
                                        onchange="onRatingChange(${dIdx}, ${qIdx})">
                                    <label class="rating-label" for="r_${dIdx}_${qIdx}_${r.value}">
                                        <span class="rating-value">${r.value}</span>
                                        <span class="rating-text">${r.label}</span>
                                    </label>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(panel);
    });
}

// ===== Navigation =====
function startAssessment() {
    const nameInput = document.getElementById('userName');
    const name = nameInput.value.trim();
    if (!name) {
        nameInput.classList.add('error');
        nameInput.focus();
        showToast('请先输入您的姓名');
        setTimeout(() => nameInput.classList.remove('error'), 600);
        return;
    }
    document.getElementById('introSection').classList.add('hidden');
    document.getElementById('assessmentSection').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchDimension(idx) {
    currentDimIndex = idx;
    document.querySelectorAll('.dim-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
    document.querySelectorAll('.dim-panel').forEach((p, i) => p.classList.toggle('active', i === idx));
    updateNav();
    window.scrollTo({ top: document.getElementById('assessmentSection').offsetTop - 80, behavior: 'smooth' });
}

function prevDimension() { if (currentDimIndex > 0) switchDimension(currentDimIndex - 1); }
function nextDimension() { if (currentDimIndex < 3) switchDimension(currentDimIndex + 1); }

function updateNav() {
    document.getElementById('btnPrev').disabled = currentDimIndex === 0;
    const isLast = currentDimIndex === 3;
    document.getElementById('btnNext').classList.toggle('hidden', isLast);
    document.getElementById('btnSubmit').classList.toggle('hidden', !isLast);
}

// ===== Rating Change =====
function onRatingChange(dIdx, qIdx) {
    const item = document.getElementById(`qi-${dIdx}-${qIdx}`);
    item.classList.add('answered');
    updateProgress();
}

function updateProgress() {
    let total = 0, answered = 0;
    DIMENSIONS.forEach((dim, dIdx) => {
        let dimAnswered = 0;
        dim.questions.forEach((_, qIdx) => {
            total++;
            const val = getQuestionValue(dIdx, qIdx);
            if (val !== null) { answered++; dimAnswered++; }
        });
        document.getElementById(`tabProgress${dIdx}`).textContent = `${dimAnswered}/10`;
        const tab = document.querySelectorAll('.dim-tab')[dIdx];
        tab.classList.toggle('completed', dimAnswered === 10);
    });
    const pct = Math.round((answered / total) * 100);
    document.getElementById('progressPercent').textContent = `${pct}%`;
    document.getElementById('progressBarFill').style.width = `${pct}%`;
}

function getQuestionValue(dIdx, qIdx) {
    const radio = document.querySelector(`input[name="q_${dIdx}_${qIdx}"]:checked`);
    return radio ? parseInt(radio.value) : null;
}

// ===== Submit =====
function handleSubmit(e) {
    e.preventDefault();
    // Check all answered
    let missing = [];
    DIMENSIONS.forEach((dim, dIdx) => {
        dim.questions.forEach((_, qIdx) => {
            if (getQuestionValue(dIdx, qIdx) === null) {
                missing.push({ dIdx, qIdx });
            }
        });
    });
    if (missing.length > 0) {
        const first = missing[0];
        switchDimension(first.dIdx);
        const el = document.getElementById(`qi-${first.dIdx}-${first.qIdx}`);
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.style.boxShadow = '0 0 0 2px rgba(251,191,36,0.6)';
        setTimeout(() => el.style.boxShadow = '', 2000);
        showToast(`请完成所有评分，还有 ${missing.length} 题未作答`);
        return;
    }
    showResults();
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3500);
}

// ===== Results =====
function getUserName() {
    return document.getElementById('userName').value.trim() || '未填写';
}

function showResults() {
    document.getElementById('assessmentSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Show user name in results header
    const subtitle = document.querySelector('.results-subtitle');
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    subtitle.textContent = `诊断人：${getUserName()}　|　诊断时间：${dateStr}　|　基于 PCT 模型`;

    const scores = calcScores();
    renderScoreCards(scores);
    renderRadarChart(scores);
    renderDetailTable(scores);
    renderRecommendations(scores);
    renderRadarLegend();
}

function calcScores() {
    return DIMENSIONS.map((dim, dIdx) => {
        const values = dim.questions.map((_, qIdx) => getQuestionValue(dIdx, qIdx));
        const avg = values.reduce((a, b) => a + b, 0) / values.length;
        return { key: dim.key, name: dim.name, icon: dim.icon, avg: Math.round(avg * 100) / 100, values };
    });
}

function getStatus(avg, minAvg) {
    if (avg === minAvg) return 'red';
    if (avg < 3) return 'yellow';
    return 'green';
}

function renderScoreCards(scores) {
    const minAvg = Math.min(...scores.map(s => s.avg));
    const container = document.getElementById('scoreCards');
    container.innerHTML = scores.map(s => {
        const status = getStatus(s.avg, minAvg);
        const pct = (s.avg / 5) * 100;
        const bgColor = status === 'red' ? 'var(--color-red)' : status === 'yellow' ? 'var(--color-yellow)' : 'var(--color-green)';
        return `
            <div class="score-card status-${status}">
                <div class="score-icon">${s.icon}</div>
                <div class="score-info">
                    <div class="score-name">${s.name}</div>
                    <div class="score-bar-track">
                        <div class="score-bar-fill" style="width:${pct}%;background:${bgColor}"></div>
                    </div>
                </div>
                <div class="score-value ${status}">${s.avg.toFixed(2)}</div>
            </div>
        `;
    }).join('');
}

function renderRadarLegend() {
    document.getElementById('radarLegend').innerHTML = `
        <span class="legend-dot green">≥3 且非最低</span>
        <span class="legend-dot yellow">&lt;3 分</span>
        <span class="legend-dot red">最低值</span>
    `;
}

// ===== Radar Chart =====
function renderRadarChart(scores) {
    const canvas = document.getElementById('radarCanvas');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 500;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const cx = size / 2, cy = size / 2;
    const maxR = 180;
    const labels = scores.map(s => s.name);
    const values = scores.map(s => s.avg);
    const n = labels.length;
    const minAvg = Math.min(...values);
    const angleStep = (2 * Math.PI) / n;
    const startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, size, size);

    // Draw grid rings
    for (let ring = 1; ring <= 5; ring++) {
        const r = (ring / 5) * maxR;
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
            const angle = startAngle + i * angleStep;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(255,255,255,${ring === 5 ? 0.12 : 0.06})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Ring label
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ring.toString(), cx + r * Math.cos(startAngle) + 14, cy + r * Math.sin(startAngle) + 4);
    }

    // Draw axes
    for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Draw data polygon with gradient fill
    ctx.beginPath();
    const points = [];
    for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        const r = (values[i] / 5) * maxR;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        points.push({ x, y });
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();

    // Gradient fill
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
    grad.addColorStop(0, 'rgba(110,231,183,0.25)');
    grad.addColorStop(1, 'rgba(59,130,246,0.08)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Stroke
    ctx.strokeStyle = 'rgba(110,231,183,0.6)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Draw points and labels
    for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        const { x, y } = points[i];
        const status = getStatus(values[i], minAvg);
        const color = status === 'red' ? '#f87171' : status === 'yellow' ? '#fbbf24' : '#4ade80';

        // Glow
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 2 * Math.PI);
        ctx.fillStyle = color.replace(')', ',0.2)').replace('rgb', 'rgba');
        ctx.fill();

        // Point
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = '#0a0e1a';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        const labelR = maxR + 36;
        const lx = cx + labelR * Math.cos(angle);
        const ly = cy + labelR * Math.sin(angle);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Dimension name
        ctx.fillStyle = '#f1f5f9';
        ctx.font = 'bold 14px "Noto Sans SC", Inter, sans-serif';
        ctx.fillText(labels[i], lx, ly - 10);

        // Score
        ctx.fillStyle = color;
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.fillText(values[i].toFixed(2), lx, ly + 12);
    }
}

// ===== Detail Table =====
function renderDetailTable(scores) {
    const container = document.getElementById('detailTable');
    let html = `<table class="detail-table">
        <thead><tr><th>维度</th><th>题号</th><th>题目</th><th>评分</th></tr></thead><tbody>`;

    scores.forEach((s, dIdx) => {
        html += `<tr class="dim-header-row"><td colspan="4">${s.icon} ${s.name}（均值: ${s.avg.toFixed(2)}）</td></tr>`;
        DIMENSIONS[dIdx].questions.forEach((q, qIdx) => {
            const v = s.values[qIdx];
            const cls = `s${v}`;
            html += `<tr>
                <td></td>
                <td style="text-align:center">${qIdx + 1}</td>
                <td>${q}</td>
                <td style="text-align:center"><span class="score-badge ${cls}">${v}</span></td>
            </tr>`;
        });
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

// ===== Recommendations =====
function renderRecommendations(scores) {
    const minAvg = Math.min(...scores.map(s => s.avg));
    const container = document.getElementById('recommendations');
    let html = '';

    const sorted = [...scores].sort((a, b) => a.avg - b.avg);
    sorted.forEach(s => {
        const status = getStatus(s.avg, minAvg);
        if (status === 'green') return;
        const priority = status === 'red' ? 'high' : 'medium';
        const weakItems = s.values
            .map((v, i) => ({ idx: i + 1, v, text: DIMENSIONS.find(d => d.key === s.key).questions[i] }))
            .filter(item => item.v <= 2)
            .sort((a, b) => a.v - b.v);

        html += `<div class="recommend-item priority-${priority}">
            <div class="rec-title">${s.icon} ${s.name}（均值 ${s.avg.toFixed(2)}）— ${priority === 'high' ? '🔴 最低维度，需重点关注' : '🟡 低于达标线，建议改善'}</div>
            <div class="rec-desc">
                ${weakItems.length > 0
                    ? '薄弱项：' + weakItems.map(w => `第${w.idx}题（${w.v}分）`).join('、')
                    : '各题项得分较为均匀，建议整体提升。'}
            </div>
        </div>`;
    });

    if (!html) {
        html = '<div class="recommend-item" style="border-color:var(--color-green)"><div class="rec-title">🎉 所有维度表现良好</div><div class="rec-desc">所有维度均值达标且均衡，建议持续监控并保持。</div></div>';
    }
    container.innerHTML = html;
}

// ===== Restart =====
function restartAssessment() {
    document.getElementById('resultsSection').classList.add('hidden');
    document.getElementById('introSection').classList.remove('hidden');
    document.getElementById('assessmentForm').reset();
    document.querySelectorAll('.question-item').forEach(el => el.classList.remove('answered'));
    currentDimIndex = 0;
    switchDimension(0);
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Data Export =====
function buildExportData() {
    const name = getUserName();
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
    const scores = calcScores();
    const rows = [];
    scores.forEach((s, dIdx) => {
        DIMENSIONS[dIdx].questions.forEach((q, qIdx) => {
            rows.push({
                name,
                date: dateStr,
                dimension: s.name,
                dimAvg: s.avg,
                questionNo: qIdx + 1,
                question: q,
                score: s.values[qIdx]
            });
        });
    });
    return { name, date: dateStr, scores, rows };
}

function exportToCSV() {
    const { name, rows } = buildExportData();
    const BOM = '\uFEFF';
    const header = '姓名,诊断时间,维度,维度均值,题号,题目,评分';
    const csvRows = rows.map(r =>
        `"${r.name}","${r.date}","${r.dimension}",${r.dimAvg},${r.questionNo},"${r.question}",${r.score}`
    );
    const csv = BOM + header + '\n' + csvRows.join('\n');
    downloadFile(csv, `PCT诊断_${name}_${formatFileDate()}.csv`, 'text/csv;charset=utf-8');
    showToast('CSV 文件已导出');
}

function exportToJSON() {
    const { name, date, scores } = buildExportData();
    const exportObj = {
        tool: 'PCT 变革健康度诊断',
        name,
        date,
        dimensions: scores.map((s, dIdx) => ({
            name: s.name,
            icon: s.icon,
            average: s.avg,
            questions: DIMENSIONS[dIdx].questions.map((q, qIdx) => ({
                no: qIdx + 1,
                text: q,
                score: s.values[qIdx]
            }))
        }))
    };
    const json = JSON.stringify(exportObj, null, 2);
    downloadFile(json, `PCT诊断_${name}_${formatFileDate()}.json`, 'application/json;charset=utf-8');
    showToast('JSON 文件已导出');
}

function formatFileDate() {
    const d = new Date();
    return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}_${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}`;
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
