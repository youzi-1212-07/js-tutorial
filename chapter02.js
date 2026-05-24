// 第2章：数据类型 - 示例代码

// 示例1: 数据类型对比
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    // 数字类型
    let a = 10;
    let b = 3.14;
    let c = Infinity;
    let d = NaN;

    output.innerHTML += '--- 数字类型 ---\n';
    output.innerHTML += 'a = ' + a + ' (类型: ' + typeof a + ')\n';
    output.innerHTML += 'b = ' + b + ' (类型: ' + typeof b + ')\n';
    output.innerHTML += 'c = ' + c + ' (类型: ' + typeof c + ')\n';
    output.innerHTML += 'd = ' + d + ' (类型: ' + typeof d + ')\n\n';

    // 字符串类型
    let e = "Hello";
    let f = 'World';
    let g = `模板字符串`;

    output.innerHTML += '--- 字符串类型 ---\n';
    output.innerHTML += 'e = ' + e + ' (类型: ' + typeof e + ')\n';
    output.innerHTML += 'f = ' + f + ' (类型: ' + typeof f + ')\n';
    output.innerHTML += 'g = ' + g + ' (类型: ' + typeof g + ')\n\n';

    // 布尔类型
    let h = true;
    output.innerHTML += '--- 布尔类型 ---\n';
    output.innerHTML += 'h = ' + h + ' (类型: ' + typeof h + ')\n\n';

    // 特殊类型
    let i = null;
    let j;
    output.innerHTML += '--- 特殊类型 ---\n';
    output.innerHTML += 'i = ' + i + ' (类型: ' + typeof i + ')\n';
    output.innerHTML += 'j = ' + j + ' (类型: ' + typeof j + ')\n';
}

// 示例2: typeof 操作符
function demo2() {
    const output = document.getElementById('output2');
    output.innerHTML = '';

    let str = "Hello";
    let num = 42;
    let flag = true;
    let nothing = null;
    let notDefined;
    let obj = { name: "张三" };
    let arr = [1, 2, 3];

    output.innerHTML += '--- typeof 检查 ---\n';
    output.innerHTML += 'typeof "Hello" = ' + typeof str + '\n';
    output.innerHTML += 'typeof 42 = ' + typeof num + '\n';
    output.innerHTML += 'typeof true = ' + typeof flag + '\n';
    output.innerHTML += 'typeof null = ' + typeof nothing + ' (这是JS的一个bug!)\n';
    output.innerHTML += 'typeof undefined = ' + typeof notDefined + '\n';
    output.innerHTML += 'typeof {} = ' + typeof obj + '\n';
    output.innerHTML += 'typeof [] = ' + typeof arr + ' (数组也是object!)\n';
}

// 示例3: 类型转换
function demo3() {
    const output = document.getElementById('output3');
    output.innerHTML = '';

    output.innerHTML += '--- 转数字 ---\n';
    output.innerHTML += 'Number("123") = ' + Number("123") + '\n';
    output.innerHTML += 'parseInt("123") = ' + parseInt("123") + '\n';
    output.innerHTML += 'parseFloat("3.14") = ' + parseFloat("3.14") + '\n';
    output.innerHTML += '+"123" = ' + (+"123") + '\n\n';

    output.innerHTML += '--- 转字符串 ---\n';
    output.innerHTML += 'String(123) = ' + String(123) + '\n';
    output.innerHTML += '(123).toString() = ' + (123).toString() + '\n';
    output.innerHTML += '"" + 123 = ' + ("" + 123) + '\n\n';

    output.innerHTML += '--- 转布尔 ---\n';
    output.innerHTML += 'Boolean(1) = ' + Boolean(1) + '\n';
    output.innerHTML += 'Boolean(0) = ' + Boolean(0) + '\n';
    output.innerHTML += 'Boolean("") = ' + Boolean("") + '\n';
    output.innerHTML += 'Boolean("abc") = ' + Boolean("abc") + '\n';
    output.innerHTML += '!!null = ' + (!!null) + '\n';
}

// 示例4: 特殊数值
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    // NaN
    let result = "abc" / 2;
    output.innerHTML += '--- NaN ---\n';
    output.innerHTML += '"abc" / 2 = ' + result + '\n';
    output.innerHTML += 'isNaN(result) = ' + isNaN(result) + '\n';
    output.innerHTML += 'Number.isNaN(result) = ' + Number.isNaN(result) + '\n\n';

    // Infinity
    let inf = 1 / 0;
    output.innerHTML += '--- Infinity ---\n';
    output.innerHTML += '1 / 0 = ' + inf + '\n';
    output.innerHTML += 'isFinite(inf) = ' + isFinite(inf) + '\n\n';

    // null 和 undefined
    let a = null;
    let b;
    output.innerHTML += '--- null 和 undefined ---\n';
    output.innerHTML += 'null = ' + a + '\n';
    output.innerHTML += 'undefined = ' + b + '\n';
    output.innerHTML += 'null == undefined = ' + (a == b) + ' (宽松相等)\n';
    output.innerHTML += 'null === undefined = ' + (a === b) + ' (严格相等)\n';
}

// 默认代码
const defaultCode = `// 试试 typeof 操作符
let str = "Hello";
let num = 42;
let flag = true;
let nothing = null;
let notDefined;

console.log('typeof "Hello" =', typeof str);
console.log("typeof 42 =", typeof num);
console.log("typeof true =", typeof flag);
console.log("typeof null =", typeof nothing, "(这是JS的bug!)");
console.log("typeof undefined =", typeof notDefined);

// 类型转换
console.log("\\n--- 类型转换 ---");
console.log('Number("123") =', Number("123"));
console.log('String(456) =', String(456));
console.log('Boolean(0) =', Boolean(0));
console.log('Boolean("") =', Boolean(""));
console.log('Boolean("hello") =', Boolean("hello"));`;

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
            if (typeof arg === 'object') {
                return JSON.stringify(arg, null, 2);
            }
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
    console.log("第2章：数据类型 已加载");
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
