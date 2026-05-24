// 第8章：JS特有概念 - 示例代码

// 示例1: DOM 操作
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    output.innerHTML += '--- DOM 操作示例 ---\n\n';

    // 获取元素
    let nav = document.querySelector('nav');
    let sections = document.querySelectorAll('section');
    let header = document.querySelector('header');

    output.innerHTML += 'document.querySelector("nav") = ' + nav.tagName + '\n';
    output.innerHTML += 'document.querySelectorAll("section").length = ' + sections.length + '\n';
    output.innerHTML += 'document.querySelector("header").tagName = ' + header.tagName + '\n\n';

    output.innerHTML += 'DOM 操作可以修改网页的任何内容！\n';
}

// 示例2: 修改内容
function changeText() {
    let el = document.getElementById('demo-text');
    el.textContent = '文本已被修改！';
    document.getElementById('output2').innerHTML += '修改了文本内容\n';
}

function changeStyle() {
    let el = document.getElementById('demo-text');
    el.style.color = '#3498db';
    el.style.fontSize = '24px';
    el.style.fontWeight = 'bold';
    document.getElementById('output2').innerHTML += '修改了样式\n';
}

function resetDemo() {
    let el = document.getElementById('demo-text');
    el.textContent = '这是原始文本';
    el.style.color = '';
    el.style.fontSize = '';
    el.style.fontWeight = '';
    document.getElementById('output2').innerHTML = '';
}

// 示例3: 事件处理
function onHover() {
    let btn = document.getElementById('hover-btn');
    btn.style.background = '#e74c3c';
    document.getElementById('output3').innerHTML += '鼠标悬停\n';
}

function onLeave() {
    let btn = document.getElementById('hover-btn');
    btn.style.background = '#3498db';
    document.getElementById('output3').innerHTML += '鼠标离开\n';
}

function onInput() {
    let input = document.getElementById('input-demo');
    document.getElementById('event-output').textContent = '输入内容: ' + input.value;
}

// 示例4: 定时器
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    output.innerHTML += '--- 定时器示例 ---\n';
    output.innerHTML += '请等待几秒...\n\n';

    // setTimeout
    setTimeout(() => {
        output.innerHTML += '2秒后: 这是 setTimeout 的输出\n';
    }, 2000);

    // setInterval
    let count = 0;
    let timer = setInterval(() => {
        count++;
        output.innerHTML += count + '秒后: setInterval 第' + count + '次\n';
        if (count >= 5) {
            clearInterval(timer);
            output.innerHTML += '\n定时器结束\n';
        }
    }, 1000);
}

// 示例5: Promise
function demo5() {
    const output = document.getElementById('output5');
    output.innerHTML = '';

    output.innerHTML += '--- Promise 示例 ---\n';
    output.innerHTML += '等待异步操作...\n\n';

    // 创建 Promise
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5;
            if (success) {
                resolve("成功！数据已加载");
            } else {
                reject("失败！请重试");
            }
        }, 1500);
    });

    // 使用 Promise
    promise
        .then(result => {
            output.innerHTML += '结果: ' + result + '\n';
        })
        .catch(error => {
            output.innerHTML += '错误: ' + error + '\n';
        });
}

// 示例6: async/await
function demo6() {
    const output = document.getElementById('output6');
    output.innerHTML = '';

    // 模拟异步函数
    function fetchData() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve("数据加载完成！");
            }, 1000);
        });
    }

    // async 函数
    async function getData() {
        output.innerHTML += '--- async/await 示例 ---\n';
        output.innerHTML += '开始加载...\n';

        let data = await fetchData();
        output.innerHTML += data + '\n\n';

        output.innerHTML += 'async/await 让异步代码看起来像同步代码\n';
    }

    getData();
}

// 示例7: ES6+ 特性
function demo7() {
    const output = document.getElementById('output7');
    output.innerHTML = '';

    // 模板字符串
    let name = "张三";
    output.innerHTML += '--- 模板字符串 ---\n';
    output.innerHTML += `你好, ${name}!\n\n`;

    // 解构赋值
    output.innerHTML += '--- 解构赋值 ---\n';
    let {name: n, age} = {name: "李四", age: 30};
    output.innerHTML += `name = ${n}, age = ${age}\n\n`;

    // 展开运算符
    output.innerHTML += '--- 展开运算符 ---\n';
    let arr1 = [1, 2];
    let arr2 = [...arr1, 3, 4];
    output.innerHTML += `arr1 = [${arr1}]\n`;
    output.innerHTML += `arr2 = [${arr2}]\n\n`;

    // 类
    output.innerHTML += '--- 类 ---\n';
    class Person {
        constructor(name) {
            this.name = name;
        }
        sayHello() {
            output.innerHTML += `我是${this.name}\n`;
        }
    }

    let p = new Person("王五");
    p.sayHello();
}

// 默认代码
const defaultCode = `// 模板字符串
let name = "张三";
console.log(\`你好, \${name}!\`);

// 解构赋值
let {name: n, age} = {name: "李四", age: 30};
console.log(\`name = \${n}, age = \${age}\`);

// 展开运算符
let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4];
console.log("展开:", arr2);

// 数组方法链
let nums = [1, 2, 3, 4, 5];
let result = nums.filter(x => x > 2).map(x => x * 10);
console.log("链式调用:", result);`;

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
    console.log("第8章：JS特有概念 已加载");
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
