// 第6章：数组 - 示例代码

// 示例1: 数组创建
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    // 字面量创建
    let arr1 = [1, 2, 3, 4, 5];

    // 空数组
    let arr2 = [];

    // 不同类型
    let arr3 = [1, "hello", true, null];

    // Array 构造函数
    let arr4 = new Array(5);
    let arr5 = new Array(1, 2, 3);

    output.innerHTML += '--- 数组创建 ---\n';
    output.innerHTML += 'arr1 = ' + JSON.stringify(arr1) + '\n';
    output.innerHTML += 'arr2 = ' + JSON.stringify(arr2) + '\n';
    output.innerHTML += 'arr3 = ' + JSON.stringify(arr3) + ' (不同类型)\n';
    output.innerHTML += 'arr4 = ' + JSON.stringify(arr4) + ' (空数组)\n';
    output.innerHTML += 'arr5 = ' + JSON.stringify(arr5) + '\n\n';

    output.innerHTML += '--- 数组属性 ---\n';
    output.innerHTML += 'arr1.length = ' + arr1.length + '\n';
    output.innerHTML += 'arr1[0] = ' + arr1[0] + '\n';
    output.innerHTML += 'arr1[4] = ' + arr1[4] + '\n';
}

// 示例2: 添加和删除
function demo2() {
    const output = document.getElementById('output2');
    output.innerHTML = '';

    let arr = [1, 2, 3];

    output.innerHTML += '--- 添加和删除 ---\n';
    output.innerHTML += '初始: ' + JSON.stringify(arr) + '\n\n';

    // push - 末尾添加
    arr.push(4);
    output.innerHTML += 'push(4): ' + JSON.stringify(arr) + '\n';

    // pop - 末尾删除
    arr.pop();
    output.innerHTML += 'pop(): ' + JSON.stringify(arr) + '\n';

    // unshift - 开头添加
    arr.unshift(0);
    output.innerHTML += 'unshift(0): ' + JSON.stringify(arr) + '\n';

    // shift - 开头删除
    arr.shift();
    output.innerHTML += 'shift(): ' + JSON.stringify(arr) + '\n';

    // splice - 删除指定位置
    arr.splice(1, 1);  // 从索引1删除1个元素
    output.innerHTML += 'splice(1, 1): ' + JSON.stringify(arr) + '\n';

    // splice - 添加元素
    arr.splice(1, 0, 2);  // 在索引1插入2
    output.innerHTML += 'splice(1, 0, 2): ' + JSON.stringify(arr) + '\n';
}

// 示例3: 数组遍历
function demo3() {
    const output = document.getElementById('output3');
    output.innerHTML = '';

    let arr = [10, 20, 30];

    output.innerHTML += '--- for 循环 ---\n';
    for (let i = 0; i < arr.length; i++) {
        output.innerHTML += 'arr[' + i + '] = ' + arr[i] + '\n';
    }

    output.innerHTML += '\n--- for...of ---\n';
    for (let num of arr) {
        output.innerHTML += num + ' ';
    }
    output.innerHTML += '\n';

    output.innerHTML += '\n--- forEach ---\n';
    arr.forEach((num, index) => {
        output.innerHTML += '索引' + index + ': ' + num + '\n';
    });

    output.innerHTML += '\n--- map（返回新数组）---\n';
    let doubled = arr.map(x => x * 2);
    output.innerHTML += '原数组: ' + JSON.stringify(arr) + '\n';
    output.innerHTML += '翻倍后: ' + JSON.stringify(doubled) + '\n';
}

// 示例4: 数组方法链
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    let nums = [1, 2, 3, 4, 5];

    // filter - 过滤
    let even = nums.filter(x => x % 2 === 0);
    output.innerHTML += '--- filter（过滤偶数）---\n';
    output.innerHTML += '原数组: ' + JSON.stringify(nums) + '\n';
    output.innerHTML += '偶数: ' + JSON.stringify(even) + '\n\n';

    // map - 映射
    let doubled = nums.map(x => x * 2);
    output.innerHTML += '--- map（翻倍）---\n';
    output.innerHTML += '翻倍: ' + JSON.stringify(doubled) + '\n\n';

    // reduce - 累计
    let sum = nums.reduce((a, b) => a + b, 0);
    output.innerHTML += '--- reduce（求和）---\n';
    output.innerHTML += '总和: ' + sum + '\n\n';

    // find - 查找
    let found = nums.find(x => x > 3);
    output.innerHTML += '--- find（查找>3）---\n';
    output.innerHTML += '找到: ' + found + '\n\n';

    // 链式调用
    output.innerHTML += '--- 链式调用 ---\n';
    let result = nums
        .filter(x => x > 2)
        .map(x => x * 10)
        .reduce((a, b) => a + b, 0);
    output.innerHTML += '过滤>2 → 翻10倍 → 求和 = ' + result + '\n';
}

// 示例5: 其他方法
function demo5() {
    const output = document.getElementById('output5');
    output.innerHTML = '';

    let arr = [3, 1, 4, 1, 5];

    output.innerHTML += '--- 排序 ---\n';
    output.innerHTML += '原数组: ' + JSON.stringify(arr) + '\n';

    // 注意：sort会修改原数组
    let sorted = [...arr].sort();
    output.innerHTML += 'sort(): ' + JSON.stringify(sorted) + '\n';

    let desc = [...arr].sort((a, b) => b - a);
    output.innerHTML += '降序: ' + JSON.stringify(desc) + '\n\n';

    // 反转
    let reversed = [...arr].reverse();
    output.innerHTML += '--- 反转 ---\n';
    output.innerHTML += 'reverse(): ' + JSON.stringify(reversed) + '\n\n';

    // 包含
    output.innerHTML += '--- 包含 ---\n';
    output.innerHTML += 'includes(3): ' + arr.includes(3) + '\n';
    output.innerHTML += 'includes(9): ' + arr.includes(9) + '\n\n';

    // 索引
    output.innerHTML += '--- 索引 ---\n';
    output.innerHTML += 'indexOf(1): ' + arr.indexOf(1) + '\n';
    output.innerHTML += 'lastIndexOf(1): ' + arr.lastIndexOf(1) + '\n\n';

    // 切片
    output.innerHTML += '--- 切片 ---\n';
    output.innerHTML += 'slice(1, 3): ' + JSON.stringify(arr.slice(1, 3)) + '\n\n';

    // 连接
    output.innerHTML += '--- 连接 ---\n';
    output.innerHTML += 'join("-"): ' + arr.join("-") + '\n\n';

    // 合并
    output.innerHTML += '--- 合并 ---\n';
    let arr2 = [6, 7];
    output.innerHTML += 'concat([6,7]): ' + JSON.stringify(arr.concat(arr2)) + '\n';
}

// 默认代码
const defaultCode = `// 数组方法
let arr = [1, 2, 3, 4, 5];

// 添加和删除
arr.push(6);
console.log("push(6):", arr);

arr.pop();
console.log("pop():", arr);

// 遍历方法
console.log("\\n--- 遍历方法 ---");
let nums = [1, 2, 3, 4, 5];

let even = nums.filter(x => x % 2 === 0);
console.log("filter(偶数):", even);

let doubled = nums.map(x => x * 2);
console.log("map(翻倍):", doubled);

let sum = nums.reduce((a, b) => a + b, 0);
console.log("reduce(求和):", sum);

// 链式调用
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
    console.log("第6章：数组 已加载");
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
