// ==========================================
// 期末考试 - exam.js
// ==========================================

// ---------- 代码题库（带标准答案）----------
const examCodeBank = [
    {
        title: "变量声明与输出",
        desc: "声明变量 name 值为 \"张三\"，变量 age 值为 25，用 console.log 输出：我叫张三，今年25岁",
        starterCode: `// 声明变量并输出信息
let name = "张三";
let age = 25;

// 用模板字符串输出：我叫张三，今年25岁

`,
        expectedOutput: "我叫张三，今年25岁",
        solution: `let name = "张三";
let age = 25;
console.log(\`我叫\${name}，今年\${age}岁\`);`
    },
    {
        title: "算术运算",
        desc: "计算长方形的面积和周长，长为 12，宽为 5，分别输出面积和周长",
        starterCode: `let length = 12;
let width = 5;

// 计算面积并输出
// 计算周长并输出

`,
        expectedOutput: "面积: 60\n周长: 34",
        solution: `let length = 12;
let width = 5;
let area = length * width;
let perimeter = 2 * (length + width);
console.log("面积: " + area);
console.log("周长: " + perimeter);`
    },
    {
        title: "条件判断",
        desc: "根据分数 score 输出等级：90及以上为A，80及以上为B，70及以上为C，60及以上为D，60以下为F",
        starterCode: `let score = 85;

// 用 if...else 判断等级并输出

`,
        expectedOutput: "B",
        solution: `let score = 85;
let grade;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}
console.log(grade);`
    },
    {
        title: "for 循环求和",
        desc: "用 for 循环计算 1 到 100 的和，输出结果",
        starterCode: `// 用 for 循环计算 1+2+3+...+100

`,
        expectedOutput: "5050",
        solution: `let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(sum);`
    },
    {
        title: "数组操作",
        desc: "创建数组 [3, 1, 4, 1, 5, 9, 2, 6]，去重后排序，输出结果",
        starterCode: `let arr = [3, 1, 4, 1, 5, 9, 2, 6];

// 去重并排序，输出结果

`,
        expectedOutput: "1,2,3,4,5,6,9",
        solution: `let arr = [3, 1, 4, 1, 5, 9, 2, 6];
let unique = [...new Set(arr)];
unique.sort((a, b) => a - b);
console.log(unique.join(","));`
    },
    {
        title: "函数定义",
        desc: "定义函数 isEven，判断一个数字是否为偶数，返回 true 或 false。调用函数测试 7 和 10",
        starterCode: `// 定义 isEven 函数


// 测试
console.log(isEven(7));
console.log(isEven(10));
`,
        expectedOutput: "false\ntrue",
        solution: `function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(7));
console.log(isEven(10));`
    },
    {
        title: "字符串处理",
        desc: "将字符串 \"hello world\" 转为每个单词首字母大写的形式输出",
        starterCode: `let str = "hello world";

// 转为首字母大写并输出

`,
        expectedOutput: "Hello World",
        solution: `let str = "hello world";
let result = str.split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
console.log(result);`
    },
    {
        title: "数组遍历与筛选",
        desc: "从数组 [1,2,3,4,5,6,7,8,9,10] 中筛选出所有偶数，计算它们的和并输出",
        starterCode: `let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 筛选偶数并求和

`,
        expectedOutput: "30",
        solution: `let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenSum = arr
    .filter(n => n % 2 === 0)
    .reduce((sum, n) => sum + n, 0);
console.log(evenSum);`
    },
    {
        title: "对象操作",
        desc: "创建一个学生对象，包含 name、age、score 三个属性，输出格式：name-age-score",
        starterCode: `// 创建学生对象

// 输出格式：name-age-score

`,
        expectedOutput: "张三-20-95",
        solution: `let student = {
    name: "张三",
    age: 20,
    score: 95
};
console.log(student.name + "-" + student.age + "-" + student.score);`
    },
    {
        title: "while 循环",
        desc: "用 while 循环找出第一个能被 7 整除且大于 50 的数，输出该数",
        starterCode: `// 用 while 循环找数

`,
        expectedOutput: "56",
        solution: `let num = 51;
while (num % 7 !== 0) {
    num++;
}
console.log(num);`
    },
    {
        title: "数组方法链",
        desc: "使用 filter 和 map，从数组 [1,2,3,4,5,6,7,8] 中筛选奇数并求平方，用逗号连接输出",
        starterCode: `let arr = [1, 2, 3, 4, 5, 6, 7, 8];

// 筛选奇数 -> 求平方 -> 用逗号连接输出

`,
        expectedOutput: "1,9,25,49",
        solution: `let arr = [1, 2, 3, 4, 5, 6, 7, 8];
let result = arr
    .filter(n => n % 2 !== 0)
    .map(n => n * n)
    .join(",");
console.log(result);`
    },
    {
        title: "解构赋值",
        desc: "使用解构赋值从对象中提取 name 和 city，输出：我叫张三，住在北京",
        starterCode: `let person = {
    name: "张三",
    age: 25,
    city: "北京"
};

// 用解构赋值提取 name 和 city

`,
        expectedOutput: "我叫张三，住在北京",
        solution: `let person = {
    name: "张三",
    age: 25,
    city: "北京"
};
let { name, city } = person;
console.log(\`我叫\${name}，住在\${city}\`);`
    },
    {
        title: "计数统计",
        desc: "统计字符串 \"aabbcddde\" 中每个字符出现的次数，按格式 输出，如 a:2",
        starterCode: `let str = "aabbcddde";

// 统计每个字符出现次数并输出

`,
        expectedOutput: "a:2\nb:2\nc:1\nd:3\ne:1",
        solution: `let str = "aabbcddde";
let count = {};
for (let char of str) {
    count[char] = (count[char] || 0) + 1;
}
for (let key in count) {
    console.log(key + ":" + count[key]);
}`
    },
    {
        title: "递归函数",
        desc: "用递归计算 6 的阶乘（6!），输出结果",
        starterCode: `// 定义递归阶乘函数


console.log(factorial(6));
`,
        expectedOutput: "720",
        solution: `function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
console.log(factorial(6));`
    },
    {
        title: "嵌套数组",
        desc: "将二维数组 [[1,2],[3,4],[5,6]] 展平为一维数组，输出结果",
        starterCode: `let arr = [[1, 2], [3, 4], [5, 6]];

// 展平数组并输出

`,
        expectedOutput: "1,2,3,4,5,6",
        solution: `let arr = [[1, 2], [3, 4], [5, 6]];
let flat = arr.reduce((result, sub) => result.concat(sub), []);
console.log(flat.join(","));`
    }
];

// ---------- 状态变量 ----------
let examQuizQuestions = [];     // 本次考试的选择题
let examCodeQuestions = [];     // 本次考试的代码题
let examAnswers = {};           // 选择题答案 { 0: 2, 1: 1, ... }
let examTimer = null;           // 倒计时
let examTimeLeft = 60 * 60;     // 剩余秒数
let examSubmitted = false;      // 是否已提交
let currentMode = 'exam';       // 'exam' | 'quiz'
let quizSelectedChapters = [];  // 小测选中的章节

const chapterNames = {
    1: '基础语法', 2: '数据类型', 3: '运算符', 4: '流程控制',
    5: '函数', 6: '数组', 7: '对象', 8: 'JS特有概念'
};

// Fisher-Yates 洗牌
function examShuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ---------- 小测：章节选择配置 ----------
function showQuizConfig() {
    document.getElementById('exam-intro').style.display = 'none';
    document.getElementById('quiz-config').style.display = 'flex';
    document.querySelectorAll('[name="quiz-chapter"]').forEach(cb => {
        cb.addEventListener('change', updateQuizPreview);
    });
}

function hideQuizConfig() {
    document.getElementById('quiz-config').style.display = 'none';
    document.getElementById('exam-intro').style.display = 'flex';
}

function updateQuizPreview() {
    const checked = document.querySelectorAll('[name="quiz-chapter"]:checked');
    const chapters = Array.from(checked).map(cb => parseInt(cb.value));
    quizSelectedChapters = chapters;

    const btn = document.getElementById('btn-start-quiz');
    const hint = document.getElementById('chapter-hint');
    const preview = document.getElementById('quiz-preview');

    if (chapters.length === 0) {
        btn.disabled = true;
        hint.textContent = '请至少选择一个章节';
        preview.innerHTML = '';
        return;
    }

    btn.disabled = false;
    hint.textContent = '';

    const dist = distributeQuestions(chapters, 20);
    const quizMinutes = 15 + Math.max(0, chapters.length - 1);
    preview.innerHTML = chapters.map(ch =>
        `<div class="quiz-preview-item">
            <span>第${ch}章 ${chapterNames[ch]}</span>
            <span>${dist[ch]} 道选择题</span>
        </div>`
    ).join('') + `<div class="quiz-preview-item quiz-preview-total">
        <span>代码题</span><span>2 道</span>
    </div>
    <div class="quiz-preview-item quiz-preview-total">
        <span>限时</span><span>${quizMinutes} 分钟</span>
    </div>`;
}

function distributeQuestions(chapters, maxQuestions) {
    const result = {};
    const n = chapters.length;
    const base = Math.floor(maxQuestions / n);
    let remainder = maxQuestions % n;
    chapters.forEach(ch => {
        result[ch] = base + (remainder-- > 0 ? 1 : 0);
    });
    return result;
}

// ---------- 开始小测 ----------
function startQuiz() {
    currentMode = 'quiz';

    // 从选中章节抽题
    const dist = distributeQuestions(quizSelectedChapters, 20);
    examQuizQuestions = [];
    quizSelectedChapters.forEach(ch => {
        const chapterQs = examShuffle(quizData[ch]).slice(0, dist[ch]);
        examQuizQuestions.push(...chapterQs);
    });
    examQuizQuestions = examShuffle(examQuizQuestions);

    // 随机抽 2 道代码题
    examCodeQuestions = examShuffle(examCodeBank).slice(0, 2);

    // 重置状态
    examAnswers = {};
    examSubmitted = false;
    const quizMinutes = 15 + Math.max(0, quizSelectedChapters.length - 1);
    examTimeLeft = quizMinutes * 60;

    // 更新区域标题
    updateExamAreaForMode();

    // 渲染
    renderExamQuiz();
    renderExamCode();

    // 切换显示
    document.getElementById('quiz-config').style.display = 'none';
    document.getElementById('exam-area').style.display = 'block';
    document.getElementById('exam-result').style.display = 'none';

    // 启动倒计时
    updateTimerDisplay();
    examTimer = setInterval(() => {
        examTimeLeft--;
        updateTimerDisplay();
        if (examTimeLeft <= 0) {
            clearInterval(examTimer);
            submitExam();
        }
    }, 1000);

    document.getElementById('exam-quiz-list').addEventListener('change', updateProgress);
    window.scrollTo(0, 0);
}

function updateExamAreaForMode() {
    const total = examQuizQuestions.length + examCodeQuestions.length;
    document.querySelector('.exam-section-title').textContent =
        `一、选择题（${examQuizQuestions.length} 题，共 80 分）`;
    document.querySelectorAll('.exam-section-title')[1].textContent =
        `二、代码题（${examCodeQuestions.length} 题 × 10 分 = 20 分）`;
    document.getElementById('progress-text').textContent = `已答 0/${total} 题`;
}

// ---------- 开始考试 ----------
function startExam() {
    currentMode = 'exam';
    // 从每章随机抽 5 道选择题
    examQuizQuestions = [];
    for (let ch = 1; ch <= 8; ch++) {
        const chapterQs = examShuffle(quizData[ch]).slice(0, 5);
        examQuizQuestions.push(...chapterQs);
    }
    // 打乱顺序
    examQuizQuestions = examShuffle(examQuizQuestions);

    // 随机抽 5 道代码题
    examCodeQuestions = examShuffle(examCodeBank).slice(0, 5);

    // 重置状态
    examAnswers = {};
    examSubmitted = false;
    examTimeLeft = 60 * 60;

    // 渲染
    renderExamQuiz();
    renderExamCode();

    // 切换显示
    document.getElementById('exam-intro').style.display = 'none';
    document.getElementById('exam-area').style.display = 'block';
    document.getElementById('exam-result').style.display = 'none';

    // 启动倒计时
    updateTimerDisplay();
    examTimer = setInterval(() => {
        examTimeLeft--;
        updateTimerDisplay();
        if (examTimeLeft <= 0) {
            clearInterval(examTimer);
            submitExam();
        }
    }, 1000);

    // 监听选择
    document.getElementById('exam-quiz-list').addEventListener('change', updateProgress);

    window.scrollTo(0, 0);
}

// ---------- 渲染选择题 ----------
function renderExamQuiz() {
    const container = document.getElementById('exam-quiz-list');
    container.innerHTML = '';
    examQuizQuestions.forEach((q, i) => {
        const div = document.createElement('div');
        div.className = 'quiz-item exam-quiz-item';
        div.innerHTML = `
            <h3>${i + 1}. ${q.question.replace(/^\d+\.\s*/, '')}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, j) => `
                    <div class="quiz-option" onclick="selectExamOption(${i}, ${j})">
                        <input type="radio" name="exam-quiz-${i}" id="eq-${i}-${j}" value="${j}">
                        <label for="eq-${i}-${j}">${opt}</label>
                    </div>
                `).join('')}
            </div>
            <div class="quiz-explanation" id="exam-exp-${i}">
                <p><strong>解析：</strong>${q.explanation}</p>
            </div>
        `;
        container.appendChild(div);
    });
}

function selectExamOption(qIndex, optIndex) {
    if (examSubmitted) return;
    examAnswers[qIndex] = optIndex;
    // 更新选中样式
    const options = document.querySelectorAll(`[name="exam-quiz-${qIndex}"]`);
    options.forEach((opt, j) => {
        opt.closest('.quiz-option').classList.toggle('selected', j === optIndex);
        opt.checked = (j === optIndex);
    });
    updateProgress();
}

// ---------- 渲染代码题 ----------
function renderExamCode() {
    const container = document.getElementById('exam-code-list');
    container.innerHTML = '';
    examCodeQuestions.forEach((q, i) => {
        const div = document.createElement('div');
        div.className = 'code-question';
        div.innerHTML = `
            <div class="code-exercise-header">
                <h3>第 ${i + 1} 题：${q.title}</h3>
                <p>${q.desc}</p>
            </div>
            <div class="playground">
                <div class="playground-header">
                    <span class="playground-title">代码编辑器</span>
                    <div class="playground-actions">
                        <button class="btn btn-run" onclick="runExamCode(${i})">运行</button>
                        <button class="btn btn-reset" onclick="resetExamCode(${i})">重置</button>
                    </div>
                </div>
                <textarea class="playground-editor" id="exam-code-${i}" spellcheck="false">${q.starterCode}</textarea>
                <div class="playground-output">
                    <div class="playground-output-header">输出结果</div>
                    <div class="playground-result" id="exam-output-${i}"></div>
                </div>
            </div>
            <div class="code-verify-result" id="exam-verify-${i}"></div>
        `;
        container.appendChild(div);
    });
}

// ---------- 运行代码题 ----------
function runExamCode(index) {
    const code = document.getElementById('exam-code-' + index).value;
    const resultDiv = document.getElementById('exam-output-' + index);
    resultDiv.innerHTML = '';

    const originalLog = console.log;
    const outputs = [];
    console.log = function (...args) {
        const text = args.map(arg => {
            if (typeof arg === 'object' && arg !== null) return JSON.stringify(arg, null, 2);
            return String(arg);
        }).join(' ');
        outputs.push(text);
        const line = document.createElement('div');
        line.className = 'output-line';
        line.textContent = text;
        resultDiv.appendChild(line);
        originalLog.apply(console, args);
    };

    try {
        eval(code);
        if (resultDiv.innerHTML === '') {
            resultDiv.innerHTML = '<div class="output-line output-info">// 代码执行完成，没有输出</div>';
        }
    } catch (error) {
        resultDiv.innerHTML = '<div class="output-line output-error">错误: ' + error.message + '</div>';
    } finally {
        console.log = originalLog;
    }

    updateProgress();
}

function resetExamCode(index) {
    document.getElementById('exam-code-' + index).value = examCodeQuestions[index].starterCode;
    document.getElementById('exam-output-' + index).innerHTML = '';
    document.getElementById('exam-verify-' + index).innerHTML = '';
}

// ---------- 执行代码并获取输出 ----------
function executeAndGetOutput(code) {
    const outputs = [];
    const originalLog = console.log;
    console.log = function (...args) {
        const text = args.map(arg => {
            if (typeof arg === 'object' && arg !== null) return JSON.stringify(arg, null, 2);
            return String(arg);
        }).join(' ');
        outputs.push(text);
        originalLog.apply(console, args);
    };
    try {
        eval(code);
    } catch (e) {
        // 执行错误
    } finally {
        console.log = originalLog;
    }
    return outputs.join('\n');
}

// ---------- 更新进度 ----------
function updateProgress() {
    let answered = Object.keys(examAnswers).length;
    // 检查代码题是否有输出
    for (let i = 0; i < examCodeQuestions.length; i++) {
        const output = document.getElementById('exam-output-' + i);
        if (output && output.innerHTML.trim() !== '' && !output.querySelector('.output-info')) {
            answered++;
        }
    }
    const total = examQuizQuestions.length + examCodeQuestions.length;
    const pct = Math.round(answered / total * 100);
    document.getElementById('progress-text').textContent = `已答 ${answered}/${total} 题`;
    document.getElementById('progress-fill').style.width = pct + '%';
}

// ---------- 倒计时 ----------
function updateTimerDisplay() {
    const m = Math.floor(examTimeLeft / 60);
    const s = examTimeLeft % 60;
    document.getElementById('timer-display').textContent =
        String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    // 最后 5 分钟变红
    const timerEl = document.getElementById('exam-timer');
    if (examTimeLeft <= 300) {
        timerEl.classList.add('timer-warning');
    } else {
        timerEl.classList.remove('timer-warning');
    }
}

// ---------- 提交考试 ----------
function submitExam() {
    if (examSubmitted) return;
    examSubmitted = true;
    clearInterval(examTimer);

    let quizScore = 0;
    let codeScore = 0;

    // 评分权重按模式切换
    const quizPoints = currentMode === 'quiz' ? (80 / examQuizQuestions.length) : 1.5;
    const codePoints = currentMode === 'quiz' ? 10 : 8;
    const quizMax = currentMode === 'quiz' ? 80 : 60;
    const codeMax = currentMode === 'quiz' ? 20 : 40;

    // 选择题评分
    const quizResults = [];
    examQuizQuestions.forEach((q, i) => {
        const userAns = examAnswers[i];
        const correct = q.answer;
        const isCorrect = (userAns === correct);
        if (isCorrect) quizScore += quizPoints;
        quizResults.push({ question: q, userAns, correct, isCorrect });

        // 标记正确/错误样式
        const options = document.querySelectorAll(`[name="exam-quiz-${i}"]`);
        options.forEach((opt, j) => {
            const optDiv = opt.closest('.quiz-option');
            if (j === correct) optDiv.classList.add('correct');
            if (j === userAns && !isCorrect) optDiv.classList.add('wrong');
            opt.disabled = true;
        });
        // 显示解析
        document.getElementById('exam-exp-' + i).classList.add('show');
    });

    // 代码题评分
    const codeResults = [];
    examCodeQuestions.forEach((q, i) => {
        const code = document.getElementById('exam-code-' + i).value;
        const actual = executeAndGetOutput(code).trim();
        const expected = q.expectedOutput.trim();
        const isCorrect = (actual === expected);
        if (isCorrect) codeScore += codePoints;
        codeResults.push({ question: q, actual, expected, isCorrect });

        const verifyDiv = document.getElementById('exam-verify-' + i);
        if (isCorrect) {
            verifyDiv.innerHTML = `<div class="verify-pass">✓ 正确 +${codePoints} 分</div>`;
        } else {
            verifyDiv.innerHTML = `<div class="verify-fail">✗ 不正确（0 分）</div>
                <div class="verify-detail">
                    <p><strong>你的输出：</strong></p>
                    <pre>${escapeHtml(actual) || '（无输出）'}</pre>
                    <p><strong>标准答案：</strong></p>
                    <pre>${escapeHtml(expected)}</pre>
                </div>`;
        }
    });

    // 计算总分
    const totalScore = quizScore + codeScore;
    let grade = '';
    let gradeClass = '';
    if (totalScore >= 90) { grade = '优秀'; gradeClass = 'grade-excellent'; }
    else if (totalScore >= 80) { grade = '良好'; gradeClass = 'grade-good'; }
    else if (totalScore >= 70) { grade = '中等'; gradeClass = 'grade-medium'; }
    else if (totalScore >= 60) { grade = '及格'; gradeClass = 'grade-pass'; }
    else { grade = '不及格'; gradeClass = 'grade-fail'; }

    // 显示成绩
    const resultTitle = currentMode === 'quiz' ? '小测成绩' : '考试成绩';
    const resultDiv = document.getElementById('exam-result');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <div class="result-card">
            <h2>${resultTitle}</h2>
            <div class="result-score ${gradeClass}">${totalScore.toFixed(1)}</div>
            <div class="result-grade ${gradeClass}">${grade}</div>
            <div class="result-breakdown">
                <div class="result-item">
                    <span class="result-label">选择题</span>
                    <span class="result-value">${quizScore.toFixed(1)} / ${quizMax}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">代码题</span>
                    <span class="result-value">${codeScore.toFixed(1)} / ${codeMax}</span>
                </div>
            </div>
            <div class="result-detail-toggle">
                <button class="btn" onclick="toggleDetail()">查看详细解析</button>
            </div>
        </div>
        <div id="exam-detail" style="display:none">
            <h3 class="detail-section-title">选择题解析</h3>
            ${quizResults.map((r, i) => `
                <div class="quiz-item ${r.isCorrect ? 'result-correct' : 'result-wrong'}">
                    <h3>${i + 1}. ${r.question.question.replace(/^\d+\.\s*/, '')}</h3>
                    <div class="quiz-options">
                        ${r.question.options.map((opt, j) => {
                            let cls = '';
                            if (j === r.correct) cls = 'correct';
                            if (j === r.userAns && !r.isCorrect) cls = 'wrong';
                            return `<div class="quiz-option ${cls}"><label>${opt}</label></div>`;
                        }).join('')}
                    </div>
                    <p class="result-your-answer">你的答案：${r.userAns !== undefined ? String.fromCharCode(65 + r.userAns) : '未作答'} ${r.isCorrect ? '✓' : '✗ 正确答案：' + String.fromCharCode(65 + r.correct)}</p>
                    <div class="quiz-explanation show"><p><strong>解析：</strong>${r.question.explanation}</p></div>
                </div>
            `).join('')}
            <h3 class="detail-section-title">代码题解析</h3>
            ${codeResults.map((r, i) => `
                <div class="code-question ${r.isCorrect ? 'result-correct' : 'result-wrong'}">
                    <div class="code-exercise-header">
                        <h3>第 ${i + 1} 题：${r.question.title} ${r.isCorrect ? '✓ +' + codePoints + '分' : '✗ 0分'}</h3>
                        <p>${r.question.desc}</p>
                    </div>
                    <div class="verify-detail">
                        <p><strong>你的输出：</strong></p>
                        <pre>${escapeHtml(r.actual) || '（无输出）'}</pre>
                        <p><strong>标准答案：</strong></p>
                        <pre>${escapeHtml(r.expected)}</pre>
                        <p><strong>参考代码：</strong></p>
                        <pre>${escapeHtml(r.question.solution || '')}</pre>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    // 滚动到成绩
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function toggleDetail() {
    const el = document.getElementById('exam-detail');
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
