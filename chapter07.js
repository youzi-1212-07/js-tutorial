// 第7章：对象 - 示例代码

// 示例1: 对象创建
function demo1() {
    const output = document.getElementById('output1');
    output.innerHTML = '';

    // 字面量创建
    let person = {
        name: "张三",
        age: 25,
        sayHello: function() {
            output.innerHTML += '我是' + this.name + '\n';
        }
    };

    output.innerHTML += '--- 对象创建 ---\n';
    output.innerHTML += 'person = ' + JSON.stringify(person, null, 2) + '\n\n';

    output.innerHTML += '--- 调用方法 ---\n';
    person.sayHello();
}

// 示例2: 访问属性
function demo2() {
    const output = document.getElementById('output2');
    output.innerHTML = '';

    let person = {
        name: "张三",
        age: 25
    };

    output.innerHTML += '--- 点号访问 ---\n';
    output.innerHTML += 'person.name = ' + person.name + '\n';
    output.innerHTML += 'person.age = ' + person.age + '\n\n';

    output.innerHTML += '--- 方括号访问 ---\n';
    output.innerHTML += 'person["name"] = ' + person["name"] + '\n\n';

    // 动态属性名
    let key = "age";
    output.innerHTML += '--- 动态属性名 ---\n';
    output.innerHTML += 'key = "' + key + '"\n';
    output.innerHTML += 'person[key] = ' + person[key] + '\n';
}

// 示例3: 添加和删除属性
function demo3() {
    const output = document.getElementById('output3');
    output.innerHTML = '';

    let person = {
        name: "张三"
    };

    output.innerHTML += '初始: ' + JSON.stringify(person) + '\n\n';

    // 添加属性
    person.age = 25;
    person.gender = "男";
    output.innerHTML += '添加 age 和 gender: ' + JSON.stringify(person) + '\n\n';

    // 删除属性
    delete person.gender;
    output.innerHTML += '删除 gender: ' + JSON.stringify(person) + '\n\n';

    // 检查属性
    output.innerHTML += '--- 检查属性 ---\n';
    output.innerHTML += '"age" in person = ' + ("age" in person) + '\n';
    output.innerHTML += 'person.hasOwnProperty("age") = ' + person.hasOwnProperty("age") + '\n';
    output.innerHTML += '"gender" in person = ' + ("gender" in person) + '\n';
}

// 示例4: 遍历对象
function demo4() {
    const output = document.getElementById('output4');
    output.innerHTML = '';

    let person = {
        name: "张三",
        age: 25,
        city: "北京"
    };

    // for...in
    output.innerHTML += '--- for...in ---\n';
    for (let key in person) {
        output.innerHTML += key + ': ' + person[key] + '\n';
    }

    // Object.keys()
    output.innerHTML += '\n--- Object.keys() ---\n';
    output.innerHTML += JSON.stringify(Object.keys(person)) + '\n';

    // Object.values()
    output.innerHTML += '\n--- Object.values() ---\n';
    output.innerHTML += JSON.stringify(Object.values(person)) + '\n';

    // Object.entries()
    output.innerHTML += '\n--- Object.entries() ---\n';
    output.innerHTML += JSON.stringify(Object.entries(person)) + '\n';
}

// 示例5: JSON
function demo5() {
    const output = document.getElementById('output5');
    output.innerHTML = '';

    let person = {
        name: "张三",
        age: 25
    };

    // 转换为 JSON 字符串
    let jsonStr = JSON.stringify(person);
    output.innerHTML += '--- 转换为 JSON ---\n';
    output.innerHTML += 'JSON.stringify(person) = ' + jsonStr + '\n\n';

    // JSON 字符串转换为对象
    let obj = JSON.parse(jsonStr);
    output.innerHTML += '--- JSON 转对象 ---\n';
    output.innerHTML += 'JSON.parse(jsonStr) = ' + JSON.stringify(obj) + '\n\n';

    // 美化输出
    output.innerHTML += '--- 美化输出 ---\n';
    output.innerHTML += JSON.stringify(person, null, 2) + '\n';
}

// 示例6: 解构赋值
function demo6() {
    const output = document.getElementById('output6');
    output.innerHTML = '';

    let person = {
        name: "张三",
        age: 25,
        city: "北京"
    };

    // 传统方式
    let name1 = person.name;
    let age1 = person.age;
    output.innerHTML += '--- 传统方式 ---\n';
    output.innerHTML += 'name = ' + name1 + '\n';
    output.innerHTML += 'age = ' + age1 + '\n\n';

    // 解构赋值
    let {name, age} = person;
    output.innerHTML += '--- 解构赋值 ---\n';
    output.innerHTML += 'name = ' + name + '\n';
    output.innerHTML += 'age = ' + age + '\n\n';

    // 重命名
    let {name: myName, age: myAge} = person;
    output.innerHTML += '--- 重命名 ---\n';
    output.innerHTML += 'myName = ' + myName + '\n';
    output.innerHTML += 'myAge = ' + myAge + '\n\n';

    // 默认值
    let {name: n, gender = "未知"} = person;
    output.innerHTML += '--- 默认值 ---\n';
    output.innerHTML += 'name = ' + n + '\n';
    output.innerHTML += 'gender = ' + gender + ' (默认值)\n';
}

// 默认代码
const defaultCode = `// 创建对象
let person = {
    name: "张三",
    age: 25,
    sayHello() {
        console.log("我是" + this.name);
    }
};

console.log(person);
console.log("name:", person.name);
person.sayHello();

// 动态属性
person.city = "北京";
console.log("添加city:", person);

// 解构赋值
let {name, age} = person;
console.log("解构:", name, age);

// JSON
let json = JSON.stringify(person);
console.log("JSON:", json);`;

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
    console.log("第7章：对象 已加载");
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
