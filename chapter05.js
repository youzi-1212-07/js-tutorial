// 第5章：函数 - 示例代码

// 示例1: 函数定义
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    // 方式1: 函数声明
    function add(a, b) {
        return a + b;
    }

    // 方式2: 函数表达式
    const subtract = function(a, b) {
        return a - b;
    };

    // 方式3: 箭头函数
    const multiply = (a, b) => a * b;

    output.innerHTML += '--- 三种函数定义方式 ---\n';
    output.innerHTML += 'add(3, 2) = ' + add(3, 2) + '\n';
    output.innerHTML += 'subtract(3, 2) = ' + subtract(3, 2) + '\n';
    output.innerHTML += 'multiply(3, 2) = ' + multiply(3, 2) + '\n';
}

// 示例2: 函数参数
function demo2() {
    const output = document.getElementById('output2');
    output.innerHTML = '';

    // 参数个数不固定
    function add(a, b) {
        return a + b;
    }

    output.innerHTML += '--- 参数个数 ---\n';
    output.innerHTML += 'add(1, 2) = ' + add(1, 2) + '\n';
    output.innerHTML += 'add(1, 2, 3) = ' + add(1, 2, 3) + ' (3被忽略)\n';
    output.innerHTML += 'add(1) = ' + add(1) + ' (b是undefined)\n\n';

    // 默认参数
    function greet(name = "朋友") {
        return "你好, " + name;
    }

    output.innerHTML += '--- 默认参数 ---\n';
    output.innerHTML += 'greet("张三") = ' + greet("张三") + '\n';
    output.innerHTML += 'greet() = ' + greet() + '\n\n';

    // 剩余参数
    function sum(...nums) {
        return nums.reduce((a, b) => a + b, 0);
    }

    output.innerHTML += '--- 剩余参数 ---\n';
    output.innerHTML += 'sum(1, 2, 3) = ' + sum(1, 2, 3) + '\n';
    output.innerHTML += 'sum(1, 2, 3, 4, 5) = ' + sum(1, 2, 3, 4, 5) + '\n';
}

// 示例3: 箭头函数
function demo3() {
    const output = document.getElementById('output3');
    output.innerHTML = '';

    // 各种箭头函数写法
    const sayHello = () => "Hello";
    const double = x => x * 2;
    const add = (a, b) => a + b;
    const calculate = (a, b) => {
        let sum = a + b;
        return sum * 2;
    };
    const createUser = (name, age) => ({name, age});

    output.innerHTML += '--- 箭头函数 ---\n';
    output.innerHTML += 'sayHello() = ' + sayHello() + '\n';
    output.innerHTML += 'double(5) = ' + double(5) + '\n';
    output.innerHTML += 'add(3, 4) = ' + add(3, 4) + '\n';
    output.innerHTML += 'calculate(3, 4) = ' + calculate(3, 4) + '\n';
    output.innerHTML += 'createUser("张三", 25) = ' + JSON.stringify(createUser("张三", 25)) + '\n';
}

// 示例4: 回调函数
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    // 函数作为参数
    function doSomething(callback) {
        callback("Hello from callback!");
    }

    output.innerHTML += '--- 回调函数 ---\n';

    // 传统写法
    doSomething(function(msg) {
        output.innerHTML += '传统写法: ' + msg + '\n';
    });

    // 箭头函数写法
    doSomething(msg => {
        output.innerHTML += '箭头函数: ' + msg + '\n';
    });

    // 数组方法中使用回调
    output.innerHTML += '\n--- 数组遍历 ---\n';
    let nums = [1, 2, 3, 4, 5];
    nums.forEach(n => {
        output.innerHTML += n + ' ';
    });
    output.innerHTML += '\n';
}

// 示例5: 闭包
function demo5() {
    const output = document.getElementById('output5');
    output.innerHTML = '';

    // 闭包：函数可以访问外部变量
    function createCounter() {
        let count = 0;
        return () => {
            count++;
            return count;
        };
    }

    output.innerHTML += '--- 闭包计数器 ---\n';
    const counter = createCounter();
    output.innerHTML += 'counter() = ' + counter() + '\n';
    output.innerHTML += 'counter() = ' + counter() + '\n';
    output.innerHTML += 'counter() = ' + counter() + '\n\n';

    output.innerHTML += '闭包让函数"记住"了 count 变量\n';
    output.innerHTML += '每次调用 count 都会增加\n';
}

// 默认代码
const defaultCode = `// 函数定义
function add(a, b) { return a + b; }
const multiply = (a, b) => a * b;

console.log("add(3, 2) =", add(3, 2));
console.log("multiply(3, 2) =", multiply(3, 2));

// 默认参数
function greet(name = "朋友") {
    return "你好, " + name;
}
console.log(greet("张三"));
console.log(greet());

// 回调函数
let nums = [1, 2, 3, 4, 5];
let doubled = nums.map(x => x * 2);
console.log("map:", doubled);`;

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
    console.log("第5章：函数 已加载");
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
