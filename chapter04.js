// 第4章：流程控制 - 示例代码

// 示例1: if/else
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    let score = 85;

    output.innerHTML += 'score = ' + score + '\n\n';

    if (score >= 90) {
        output.innerHTML += '优秀\n';
    } else if (score >= 80) {
        output.innerHTML += '良好\n';
    } else if (score >= 60) {
        output.innerHTML += '及格\n';
    } else {
        output.innerHTML += '不及格\n';
    }
}

// 示例2: switch
function demo2() {
    const output = document.getElementById('output2');
    output.innerHTML = '';

    let day = 3;

    output.innerHTML += 'day = ' + day + '\n\n';

    switch (day) {
        case 1:
            output.innerHTML += '周一\n';
            break;
        case 2:
            output.innerHTML += '周二\n';
            break;
        case 3:
            output.innerHTML += '周三\n';
            break;
        case 4:
            output.innerHTML += '周四\n';
            break;
        case 5:
            output.innerHTML += '周五\n';
            break;
        default:
            output.innerHTML += '周末\n';
    }
}

// 示例3: for 循环
function demo3() {
    const output = document.getElementById('output3');
    output.innerHTML = '';

    // 标准 for 循环
    output.innerHTML += '--- 标准 for 循环 ---\n';
    for (let i = 0; i < 5; i++) {
        output.innerHTML += i + ' ';
    }
    output.innerHTML += '\n\n';

    // for...of（遍历数组）
    output.innerHTML += '--- for...of（遍历数组）---\n';
    let arr = [10, 20, 30];
    for (let num of arr) {
        output.innerHTML += num + ' ';
    }
    output.innerHTML += '\n\n';

    // for...in（遍历对象）
    output.innerHTML += '--- for...in（遍历对象）---\n';
    let obj = { name: "张三", age: 25, city: "北京" };
    for (let key in obj) {
        output.innerHTML += key + ': ' + obj[key] + '\n';
    }
}

// 示例4: while 循环
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    // while 循环
    output.innerHTML += '--- while 循环 ---\n';
    let i = 0;
    while (i < 5) {
        output.innerHTML += i + ' ';
        i++;
    }
    output.innerHTML += '\n\n';

    // do-while 循环
    output.innerHTML += '--- do-while 循环 ---\n';
    let j = 0;
    do {
        output.innerHTML += j + ' ';
        j++;
    } while (j < 5);
    output.innerHTML += '\n';
}

// 示例5: break 和 continue
function demo5() {
    const output = document.getElementById('output5');
    output.innerHTML = '';

    // break
    output.innerHTML += '--- break（遇到5就停止）---\n';
    for (let i = 0; i < 10; i++) {
        if (i === 5) break;
        output.innerHTML += i + ' ';
    }
    output.innerHTML += '\n\n';

    // continue
    output.innerHTML += '--- continue（跳过2）---\n';
    for (let i = 0; i < 5; i++) {
        if (i === 2) continue;
        output.innerHTML += i + ' ';
    }
    output.innerHTML += '\n';
}

// 默认代码
const defaultCode = `// if/else 语句
let score = 85;
if (score >= 90) console.log("优秀");
else if (score >= 80) console.log("良好");
else if (score >= 60) console.log("及格");
else console.log("不及格");

// for 循环
console.log("\\nfor 循环:");
for (let i = 0; i < 5; i++) {
    console.log("i =", i);
}

// for...of
console.log("\\nfor...of:");
let arr = [10, 20, 30];
for (let num of arr) {
    console.log(num);
}`;

// 运行编辑器中的代码
function runPlayground() {
    const code = document.getElementById('playground-code').value;
    const resultDiv = document.getElementById('playground-result');
    resultDiv.innerHTML = '';

    const originalLog = console.log;
    console.log = function(...args) {
        const line = document.createElement('div');
        line.className = 'output-line';
        line.textContent = args.map(arg => {
            if (typeof arg === 'object') return JSON.stringify(arg, null, 2);
            return String(arg);
        }).join(' ');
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
}

// 重置编辑器
function resetPlayground() {
    document.getElementById('playground-code').value = defaultCode;
    document.getElementById('playground-result').innerHTML = '<div class="output-line output-info">// 点击"运行"查看结果</div>';
}

// 页面加载完成后的提示
document.addEventListener('DOMContentLoaded', function() {
    console.log("第4章：流程控制 已加载");
    console.log("点击按钮运行示例代码");

    document.getElementById('playground-result').innerHTML = '<div class="output-line output-info">// 点击"运行"查看结果</div>';

    // 侧边栏滚动高亮
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const sections = document.querySelectorAll('.page-content section[id]');

    if (sidebarLinks.length > 0 && sections.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    sidebarLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`.sidebar-link[href="#${entry.target.id}"]`);
                    if (activeLink) activeLink.classList.add('active');
                }
            });
        }, { rootMargin: '-20% 0px -70% 0px' });

        sections.forEach(section => observer.observe(section));
    }
});
