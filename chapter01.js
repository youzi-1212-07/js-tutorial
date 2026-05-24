// 第1章：基础语法 - 示例代码

// 默认代码
const defaultCode = `// 在这里写 JavaScript 代码
let myName = "你的名字";
let myAge = 18;
const PI = 3.14;

console.log("我叫" + myName);
console.log("我今年" + myAge + "岁");
console.log("PI = " + PI);

// 试试修改变量的值，然后点击运行`;

// 运行编辑器中的代码
function runPlayground() {
    const code = document.getElementById('playground-code').value;
    const resultDiv = document.getElementById('playground-result');
    resultDiv.innerHTML = '';

    // 保存原始的 console.log
    const originalLog = console.log;

    // 捕获 console.log 输出
    console.log = function(...args) {
        const line = document.createElement('div');
        line.className = 'output-line';
        line.textContent = args.map(arg => {
            if (typeof arg === 'object') {
                return JSON.stringify(arg, null, 2);
            }
            return String(arg);
        }).join(' ');
        resultDiv.appendChild(line);
        originalLog.apply(console, args);
    };

    try {
        // 执行代码
        eval(code);
        if (resultDiv.innerHTML === '') {
            resultDiv.innerHTML = '<div class="output-line output-info">// 代码执行完成，没有输出</div>';
        }
    } catch (error) {
        resultDiv.innerHTML = '<div class="output-line output-error">错误: ' + error.message + '</div>';
    } finally {
        // 恢复 console.log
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
    console.log("第1章：基础语法 已加载");
    console.log("在编辑器中修改代码，然后点击运行");

    // 初始化输出区域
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
