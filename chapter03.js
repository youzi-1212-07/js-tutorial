// 第3章：运算符 - 示例代码

// 示例1: 算术运算符
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    let a = 10, b = 3;

    output.innerHTML += '--- 算术运算符 ---\n';
    output.innerHTML += a + ' + ' + b + ' = ' + (a + b) + '\n';
    output.innerHTML += a + ' - ' + b + ' = ' + (a - b) + '\n';
    output.innerHTML += a + ' * ' + b + ' = ' + (a * b) + '\n';
    output.innerHTML += a + ' / ' + b + ' = ' + (a / b) + ' (注意：是浮点数!)\n';
    output.innerHTML += a + ' % ' + b + ' = ' + (a % b) + '\n';
    output.innerHTML += a + ' ** ' + b + ' = ' + (a ** b) + ' (幂运算)\n';
}

// 示例2: 比较运算符
function demo2() {
    const output = document.getElementById('output2');
    output.innerHTML = '';

    let a = 5;
    let b = "5";

    output.innerHTML += '--- 宽松相等 vs 严格相等 ---\n';
    output.innerHTML += 'a = ' + a + ' (数字)\n';
    output.innerHTML += 'b = "' + b + '" (字符串)\n\n';

    output.innerHTML += 'a == b  → ' + (a == b) + ' (宽松相等，类型转换后比较)\n';
    output.innerHTML += 'a === b → ' + (a === b) + ' (严格相等，类型不同直接false)\n';
    output.innerHTML += 'a != b  → ' + (a != b) + '\n';
    output.innerHTML += 'a !== b → ' + (a !== b) + '\n\n';

    output.innerHTML += '--- 其他比较 ---\n';
    output.innerHTML += 'a > 3  → ' + (a > 3) + '\n';
    output.innerHTML += 'a < 10 → ' + (a < 10) + '\n';
    output.innerHTML += 'a >= 5 → ' + (a >= 5) + '\n';
    output.innerHTML += 'a <= 4 → ' + (a <= 4) + '\n';
}

// 示例3: 逻辑运算符
function demo3() {
    const output = document.getElementById('output3');
    output.innerHTML = '';

    let a = true, b = false;

    output.innerHTML += '--- 逻辑运算符 ---\n';
    output.innerHTML += 'true && false = ' + (a && b) + '\n';
    output.innerHTML += 'true || false = ' + (a || b) + '\n';
    output.innerHTML += '!true = ' + (!a) + '\n\n';

    // 短路求值
    output.innerHTML += '--- 短路求值 ---\n';

    // || 返回第一个真值
    let name1 = "" || "默认名";
    let name2 = "张三" || "默认名";
    output.innerHTML += '"" || "默认名" = ' + name1 + '\n';
    output.innerHTML += '"张三" || "默认名" = ' + name2 + '\n\n';

    // && 返回第一个假值
    let result1 = true && "Hello";
    let result2 = false && "Hello";
    output.innerHTML += 'true && "Hello" = ' + result1 + '\n';
    output.innerHTML += 'false && "Hello" = ' + result2 + '\n';
}

// 示例4: 自增自减
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    let a = 5;

    output.innerHTML += '--- 自增自减 ---\n';
    output.innerHTML += '初始值 a = ' + a + '\n\n';

    output.innerHTML += 'a++ = ' + (a++) + ' (先使用，后增加)\n';
    output.innerHTML += '现在 a = ' + a + '\n\n';

    output.innerHTML += '++a = ' + (++a) + ' (先增加，后使用)\n';
    output.innerHTML += '现在 a = ' + a + '\n\n';

    output.innerHTML += 'a-- = ' + (a--) + ' (先使用，后减少)\n';
    output.innerHTML += '现在 a = ' + a + '\n\n';

    output.innerHTML += '--a = ' + (--a) + ' (先减少，后使用)\n';
    output.innerHTML += '现在 a = ' + a + '\n';
}

// 默认代码
const defaultCode = `// 算术运算符
let a = 10, b = 3;
console.log("a =", a, "b =", b);
console.log("a + b =", a + b);
console.log("a / b =", a / b, "(注意是浮点数)");
console.log("a ** b =", a ** b, "(幂运算)");

// 比较运算符
console.log("\\n--- 比较运算符 ---");
console.log('5 == "5" =', 5 == "5", "(宽松相等)");
console.log('5 === "5" =', 5 === "5", "(严格相等)");

// 短路求值
console.log("\\n--- 短路求值 ---");
let name = "" || "默认名";
console.log('"" || "默认名" =', name);
console.log('true && "Hello" =', true && "Hello");`;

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
    console.log("第3章：运算符 已加载");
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
