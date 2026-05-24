// 练习页面逻辑

// 当前章节
let currentChapter = 1;

// 当前随机抽取的 10 道选择题
let currentQuizQuestions = [];

// 各章节代码练习
const codeExercises = {
    1: [
        {
            title: "练习1：变量声明",
            desc: "使用 let 和 const 声明变量",
            code: `// 声明一个变量 name，值为 "张三"
// 声明一个常量 PI，值为 3.14
// 打印两个变量

`,
            answer: `let name = "张三";
const PI = 3.14;
console.log(name);
console.log(PI);`
        },
        {
            title: "练习2：字符串拼接",
            desc: "使用模板字符串拼接信息",
            code: `let name = "李四";
let age = 20;

// 用模板字符串打印：我叫李四，今年20岁


`,
            answer: `console.log(\`我叫\${name}，今年\${age}岁\`);`
        },
        {
            title: "练习3：变量交换",
            desc: "交换两个变量的值",
            code: `let a = 10;
let b = 20;

// 交换 a 和 b 的值（提示：用临时变量）


console.log("a =", a);  // 应该是 20
console.log("b =", b);  // 应该是 10
`,
            answer: `let temp = a;
a = b;
b = temp;`
        },
        {
            title: "练习4：常量练习",
            desc: "理解 const 的用法",
            code: `// 尝试修改 const 声明的常量，观察报错
const MAX = 100;
console.log("MAX =", MAX);

// 下面这行会报错，取消注释试试
// MAX = 200;

// 思考：const 对象的属性可以修改吗？
const obj = { name: "张三" };
obj.name = "李四";  // 这行会报错吗？
console.log("obj.name =", obj.name);
`,
            answer: `// MAX = 200; 会报错：Assignment to constant variable
// const 对象的属性可以修改，因为 const 只锁定引用地址
// obj.name = "李四" 不会报错，输出 "李四"`
        },
        {
            title: "练习5：输出练习",
            desc: "练习不同的输出方式",
            code: `// 用 console.log 输出以下信息
// 1. 你的名字
// 2. 你的年龄
// 3. 一段自我介绍（用模板字符串）


`,
            answer: `let myName = "张三";
let myAge = 20;
console.log(myName);
console.log(myAge);
console.log(\`我叫\${myName}，今年\${myAge}岁\`);`
        }
    ],
    2: [
        {
            title: "练习1：typeof 检查",
            desc: "使用 typeof 检查变量类型",
            code: `let num = 42;
let str = "Hello";
let flag = true;
let nothing = null;
let notDefined;

// 用 typeof 检查每个变量的类型


`,
            answer: `console.log(typeof num);        // "number"
console.log(typeof str);        // "string"
console.log(typeof flag);       // "boolean"
console.log(typeof nothing);    // "object"（JS历史遗留bug）
console.log(typeof notDefined); // "undefined"`
        },
        {
            title: "练习2：类型转换",
            desc: "练习类型转换",
            code: `// 将字符串 "123" 转为数字
// 将数字 456 转为字符串
// 将字符串 "" 转为布尔值


`,
            answer: `console.log(Number("123"));   // 123
console.log(String(456));    // "456"
console.log(Boolean(""));    // false`
        },
        {
            title: "练习3：特殊数值",
            desc: "了解 NaN 和 Infinity",
            code: `// 1. 计算 "abc" / 2 的结果
// 2. 用 isNaN() 检查结果
// 3. 计算 1 / 0 的结果


`,
            answer: `console.log("abc" / 2);       // NaN
console.log(isNaN("abc" / 2)); // true
console.log(1 / 0);            // Infinity`
        },
        {
            title: "练习4：假值练习",
            desc: "判断哪些值是假值",
            code: `// 用 Boolean() 检查以下值是 true 还是 false
console.log(Boolean(0));      // ?
console.log(Boolean(""));     // ?
console.log(Boolean(null));   // ?
console.log(Boolean("hello"));// ?
console.log(Boolean(1));      // ?
`,
            answer: `// 0 → false
// "" → false
// null → false
// "hello" → true
// 1 → true`
        },
        {
            title: "练习5：null 和 undefined",
            desc: "区分 null 和 undefined",
            code: `let a = null;
let b;  // undefined

// 打印 a 和 b 的值和类型
// 思考：null == undefined 的结果是什么？


`,
            answer: `console.log(a);              // null
console.log(b);              // undefined
console.log(typeof a);       // "object"
console.log(typeof b);       // "undefined"
console.log(null == undefined); // true（宽松相等）`
        }
    ],
    3: [
        {
            title: "练习1：算术运算",
            desc: "练习各种算术运算符",
            code: `let a = 15, b = 4;

// 计算：加、减、乘、除、取余、幂


`,
            answer: `console.log(a + b);   // 19
console.log(a - b);   // 11
console.log(a * b);   // 60
console.log(a / b);   // 3.75
console.log(a % b);   // 3
console.log(a ** b);  // 50625`
        },
        {
            title: "练习2：比较运算",
            desc: "区分 == 和 ===",
            code: `// 比较 5 == "5" 和 5 === "5"
// 比较 null == undefined 和 null === undefined


`,
            answer: `console.log(5 == "5");           // true（会类型转换）
console.log(5 === "5");          // false（严格比较）
console.log(null == undefined);  // true
console.log(null === undefined); // false`
        },
        {
            title: "练习3：逻辑运算",
            desc: "练习短路求值",
            code: `// 用 || 设置默认值
let name = "" || "默认名";
console.log(name);

// 用 && 条件检查
let isLoggedIn = true;
let greeting = isLoggedIn && "欢迎回来";
console.log(greeting);
`,
            answer: `// "" 是假值，所以 || 返回 "默认名"
// 输出：默认名
// isLoggedIn 为 true，所以 && 返回 "欢迎回来"
// 输出：欢迎回来`
        },
        {
            title: "练习4：三元运算符",
            desc: "用三元运算符判断奇偶",
            code: `let num = 7;

// 用三元运算符判断 num 是奇数还是偶数


`,
            answer: `let result = num % 2 === 0 ? "偶数" : "奇数";
console.log(result); // "奇数"`
        },
        {
            title: "练习5：综合练习",
            desc: "计算圆的面积",
            code: `let radius = 5;
const PI = 3.14159;

// 计算圆的面积：PI * radius * radius
// 用 ** 幂运算符


`,
            answer: `let area = PI * radius ** 2;
console.log(area); // 78.53975`
        }
    ],
    4: [
        {
            title: "练习1：成绩等级",
            desc: "用 if/else 判断成绩等级",
            code: `let score = 85;

// 90以上：优秀
// 80以上：良好
// 60以上：及格
// 60以下：不及格


`,
            answer: `if (score >= 90) {
    console.log("优秀");
} else if (score >= 80) {
    console.log("良好");
} else if (score >= 60) {
    console.log("及格");
} else {
    console.log("不及格");
}`
        },
        {
            title: "练习2：星期判断",
            desc: "用 switch 判断星期几",
            code: `let day = 3;

// 用 switch 输出对应的星期


`,
            answer: `switch (day) {
    case 1: console.log("星期一"); break;
    case 2: console.log("星期二"); break;
    case 3: console.log("星期三"); break;
    case 4: console.log("星期四"); break;
    case 5: console.log("星期五"); break;
    case 6: console.log("星期六"); break;
    case 7: console.log("星期日"); break;
    default: console.log("无效"); break;
}`
        },
        {
            title: "练习3：九九乘法表",
            desc: "用嵌套 for 循环打印",
            code: `// 打印九九乘法表的前3行
// 1*1=1
// 1*2=2 2*2=4
// 1*3=3 2*3=6 3*3=9


`,
            answer: `for (let i = 1; i <= 3; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j + "*" + i + "=" + (j * i) + " ";
    }
    console.log(row);
}`
        },
        {
            title: "练习4：while 循环",
            desc: "计算1到100的和",
            code: `// 用 while 循环计算 1+2+3+...+100


`,
            answer: `let sum = 0;
let i = 1;
while (i <= 100) {
    sum += i;
    i++;
}
console.log(sum); // 5050`
        },
        {
            title: "练习5：break 和 continue",
            desc: "找第一个能被7整除的数",
            code: `// 用 for 循环找 1-100 中第一个能被7整除的数
// 找到后用 break 跳出循环


`,
            answer: `for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0) {
        console.log(i); // 7
        break;
    }
}`
        }
    ],
    5: [
        {
            title: "练习1：函数定义",
            desc: "定义一个计算面积的函数",
            code: `// 定义函数 calculateArea(width, height)
// 返回长方形面积 width * height

// 调用并打印结果


`,
            answer: `function calculateArea(width, height) {
    return width * height;
}
console.log(calculateArea(5, 3)); // 15`
        },
        {
            title: "练习2：箭头函数",
            desc: "用箭头函数实现翻倍",
            code: `// 用箭头函数定义 double = x => x * 2
// 对数组 [1, 2, 3, 4, 5] 使用 map


`,
            answer: `let double = x => x * 2;
let result = [1, 2, 3, 4, 5].map(double);
console.log(result); // [2, 4, 6, 8, 10]`
        },
        {
            title: "练习3：默认参数",
            desc: "使用默认参数",
            code: `// 定义函数 greet(name = "朋友", greeting = "你好")
// 返回 greeting + ", " + name

// 测试：greet("张三") 和 greet()


`,
            answer: `function greet(name = "朋友", greeting = "你好") {
    return greeting + ", " + name;
}
console.log(greet("张三")); // "你好, 张三"
console.log(greet());       // "你好, 朋友"`
        },
        {
            title: "练习4：回调函数",
            desc: "在数组方法中使用回调",
            code: `let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 用 filter 过滤偶数
// 用 map 翻倍
// 用 reduce 求和


`,
            answer: `let evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4, 6, 8, 10]

let doubled = evens.map(n => n * 2);
console.log(doubled); // [4, 8, 12, 16, 20]

let sum = nums.reduce((acc, n) => acc + n, 0);
console.log(sum); // 55`
        },
        {
            title: "练习5：闭包计数器",
            desc: "创建一个闭包计数器",
            code: `// 定义 createCounter 函数
// 内部有 count 变量
// 返回一个函数，每次调用 count+1 并返回

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
`,
            answer: `function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}`
        }
    ],
    6: [
        {
            title: "练习1：数组操作",
            desc: "练习 push/pop/shift/unshift",
            code: `let arr = [1, 2, 3];

// 末尾添加 4
// 末尾删除一个
// 开头添加 0
// 打印结果


`,
            answer: `arr.push(4);     // [1, 2, 3, 4]
arr.pop();       // [1, 2, 3]
arr.unshift(0);  // [0, 1, 2, 3]
console.log(arr);`
        },
        {
            title: "练习2：数组遍历",
            desc: "用 forEach 打印数组",
            code: `let fruits = ["苹果", "香蕉", "橙子"];

// 用 forEach 打印每个元素


`,
            answer: `fruits.forEach((fruit, index) => {
    console.log(index + ": " + fruit);
});`
        },
        {
            title: "练习3：filter 和 map",
            desc: "过滤和映射数组",
            code: `let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 过滤出大于5的数
// 将结果翻倍


`,
            answer: `let filtered = nums.filter(n => n > 5);
console.log(filtered); // [6, 7, 8, 9, 10]

let doubled = filtered.map(n => n * 2);
console.log(doubled); // [12, 14, 16, 18, 20]`
        },
        {
            title: "练习4：reduce 求和",
            desc: "用 reduce 计算总和",
            code: `let prices = [10, 20, 30, 40, 50];

// 用 reduce 计算总价


`,
            answer: `let total = prices.reduce((sum, price) => sum + price, 0);
console.log(total); // 150`
        },
        {
            title: "练习5：链式调用",
            desc: "练习数组方法链",
            code: `let students = [
    { name: "张三", score: 85 },
    { name: "李四", score: 92 },
    { name: "王五", score: 58 },
    { name: "赵六", score: 76 }
];

// 找出及格（>=60）的学生名字


`,
            answer: `let passed = students
    .filter(s => s.score >= 60)
    .map(s => s.name);
console.log(passed); // ["张三", "李四", "赵六"]`
        }
    ],
    7: [
        {
            title: "练习1：创建对象",
            desc: "创建一个学生对象",
            code: `// 创建 student 对象
// 包含：name, age, school 属性
// 包含：sayHello() 方法


`,
            answer: `let student = {
    name: "张三",
    age: 20,
    school: "北京大学",
    sayHello() {
        console.log(\`我是\${this.name}，来自\${this.school}\`);
    }
};
student.sayHello();`
        },
        {
            title: "练习2：访问属性",
            desc: "用点号和方括号访问属性",
            code: `let person = { name: "张三", age: 25, city: "北京" };

// 用点号访问 name
// 用方括号访问 age
// 用变量 key 访问 city


`,
            answer: `console.log(person.name);     // "张三"
console.log(person["age"]);  // 25
let key = "city";
console.log(person[key]);    // "北京"`
        },
        {
            title: "练习3：遍历对象",
            desc: "用 for...in 遍历对象",
            code: `let info = { name: "张三", age: 25, city: "北京" };

// 用 for...in 遍历并打印键值对


`,
            answer: `for (let key in info) {
    console.log(key + ": " + info[key]);
}`
        },
        {
            title: "练习4：JSON 转换",
            desc: "练习 JSON 序列化和反序列化",
            code: `let data = { name: "张三", age: 25 };

// 转换为 JSON 字符串
// 再转换回对象


`,
            answer: `let jsonStr = JSON.stringify(data);
console.log(jsonStr); // '{"name":"张三","age":25}'

let obj = JSON.parse(jsonStr);
console.log(obj.name); // "张三"`
        },
        {
            title: "练习5：解构赋值",
            desc: "用解构提取属性",
            code: `let user = { name: "李四", age: 30, email: "lisi@example.com" };

// 用解构赋值提取 name 和 email


`,
            answer: `let { name, email } = user;
console.log(name);  // "李四"
console.log(email); // "lisi@example.com"`
        }
    ],
    8: [
        {
            title: "练习1：模板字符串",
            desc: "使用模板字符串",
            code: `let name = "张三";
let age = 25;
let city = "北京";

// 用模板字符串输出：我叫张三，今年25岁，来自北京


`,
            answer: `console.log(\`我叫\${name}，今年\${age}岁，来自\${city}\`);`
        },
        {
            title: "练习2：展开运算符",
            desc: "合并数组",
            code: `let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

// 用展开运算符合并两个数组


`,
            answer: `let merged = [...arr1, ...arr2];
console.log(merged); // [1, 2, 3, 4, 5, 6]`
        },
        {
            title: "练习3：类的定义",
            desc: "创建一个 Animal 类",
            code: `// 定义 Animal 类
// 属性：name, type
// 方法：speak()，打印 "xxx 说..."


`,
            answer: `class Animal {
    constructor(name, type) {
        this.name = name;
        this.type = type;
    }
    speak() {
        console.log(\`\${this.name} 说...\`);
    }
}
let cat = new Animal("猫", "哺乳动物");
cat.speak(); // "猫 说..."`
        },
        {
            title: "练习4：Promise",
            desc: "创建一个简单的 Promise",
            code: `// 创建一个 Promise
// 1秒后 resolve("完成！")
// 用 then 打印结果


`,
            answer: `let promise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("完成！");
    }, 1000);
});
promise.then(result => console.log(result));`
        },
        {
            title: "练习5：async/await",
            desc: "用 async/await 改写 Promise",
            code: `function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 用 async/await 等待 1 秒后打印 "完成！"


`,
            answer: `async function run() {
    await delay(1000);
    console.log("完成！");
}
run();`
        }
    ]
};

// 临时题库文件，用于合并到 practice.js

const quizData = {
    1: [
        { question: "1. 声明一个可以重新赋值的变量应该用哪个关键字？", options: ["const", "let", "var", "function"], answer: 1, explanation: "let 声明的变量可以重新赋值，const 声明的是常量不能重新赋值，var 是旧语法不推荐使用。" },
        { question: "2. 以下哪个是正确的模板字符串写法？", options: ["'Hello ${name}'", '"Hello ${name}"', "`Hello ${name}`", "(Hello ${name})"], answer: 2, explanation: "模板字符串使用反引号 `` 包裹，用 ${} 插入变量。" },
        { question: "3. const 声明的对象，其属性可以修改吗？", options: ["不可以，完全不能修改", "可以修改属性值", "只能添加新属性", "取决于对象大小"], answer: 1, explanation: "const 只是保证变量指向的对象地址不变，但对象的属性可以修改。" },
        { question: "4. 以下代码输出什么？ let a = 10; console.log(a);", options: ["undefined", "null", "10", "报错"], answer: 2, explanation: "let a = 10 声明变量 a 并赋值为 10，console.log(a) 输出 10。" },
        { question: "5. 以下哪个不是 JavaScript 的输出方式？", options: ["console.log()", "document.write()", "System.out.println()", "alert()"], answer: 2, explanation: "System.out.println() 是 Java 的输出方式，不是 JavaScript 的。" },
        { question: "6. JavaScript 文件的扩展名是什么？", options: [".java", ".js", ".jsx", ".script"], answer: 1, explanation: "JavaScript 文件使用 .js 扩展名。" },
        { question: "7. 以下哪个是合法的变量名？", options: ["2name", "my-name", "_name", "class"], answer: 2, explanation: "变量名可以以下划线开头，不能以数字开头，不能包含连字符，class 是保留字。" },
        { question: "8. let 和 var 的主要区别是什么？", options: ["没有区别", "let 有块级作用域，var 没有", "var 更新，let 旧", "let 只能声明数字"], answer: 1, explanation: "let 有块级作用域，var 的作用域是整个函数，这是最主要的区别。" },
        { question: "9. 以下代码输出什么？ console.log(typeof null)", options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 2, explanation: "这是 JavaScript 的一个历史 bug，typeof null 返回 'object'。" },
        { question: "10. 以下哪个注释写法是正确的？", options: ["// 这是注释", "** 这是注释", "## 这是注释", "<!-- 这是注释 -->"], answer: 0, explanation: "// 是单行注释，/* */ 是多行注释。<!-- --> 是 HTML 注释。" },
        { question: "11. 以下代码输出什么？ var x = 1; { var x = 2; } console.log(x);", options: ["1", "2", "undefined", "报错"], answer: 1, explanation: "var 没有块级作用域，内部的 var x = 2 修改了外部的 x，所以输出 2。" },
        { question: "12. 以下代码输出什么？ let y = 1; { let y = 2; } console.log(y);", options: ["1", "2", "undefined", "报错"], answer: 0, explanation: "let 有块级作用域，内部的 let y = 2 是一个新的变量，不影响外部的 y。" },
        { question: "13. 以下哪个不是 JavaScript 的数据类型？", options: ["string", "boolean", "float", "undefined"], answer: 2, explanation: "JavaScript 没有 float 类型，数字统一用 Number 类型。" },
        { question: "14. 在 HTML 中嵌入 JavaScript 用哪个标签？", options: ["<javascript>", "<js>", "<script>", "<code>"], answer: 2, explanation: "使用 <script> 标签在 HTML 中嵌入 JavaScript 代码。" },
        { question: "15. 以下代码输出什么？ console.log(a); var a = 5;", options: ["5", "undefined", "null", "报错"], answer: 1, explanation: "var 声明的变量会提升，但赋值不会提升，所以输出 undefined。" },
        { question: "16. 以下代码输出什么？ console.log(b); let b = 5;", options: ["5", "undefined", "null", "报错"], answer: 3, explanation: "let 声明的变量存在暂时性死区（TDZ），在声明前访问会报错。" },
        { question: "17. const 声明的变量必须怎样？", options: ["可以不赋值", "声明时必须赋值", "只能赋值一次，之后可以不赋值", "只能在函数中使用"], answer: 1, explanation: "const 声明时必须立即赋值，否则会报错。" },
        { question: "18. 以下代码输出什么？ const arr = [1,2]; arr.push(3); console.log(arr.length);", options: ["2", "3", "报错", "undefined"], answer: 1, explanation: "const 保证变量指向的引用不变，但数组内容可以修改，push 后长度变为 3。" },
        { question: "19. JavaScript 中单行注释的语法是？", options: ["// 注释", "# 注释", "-- 注释", "** 注释"], answer: 0, explanation: "// 是单行注释，/* */ 是多行注释。" },
        { question: "20. 以下哪个是 JavaScript 的严格模式声明？", options: ["'use strict'", "'strict mode'", "'enable strict'", "'mode strict'"], answer: 0, explanation: "在脚本或函数开头加上 'use strict' 可以启用严格模式。" },
        { question: "21. 以下代码输出什么？ let a = 10; let b = a; b = 20; console.log(a);", options: ["10", "20", "undefined", "报错"], answer: 0, explanation: "基本类型是值传递，b = a 只是复制了值，修改 b 不影响 a。" },
        { question: "22. 以下代码输出什么？ let a = 'Hello'; console.log(a.length);", options: ["4", "5", "undefined", "报错"], answer: 1, explanation: "字符串 'Hello' 有 5 个字符，length 属性返回 5。" },
        { question: "23. var 声明的变量在函数外是什么作用域？", options: ["块级作用域", "函数作用域", "全局作用域", "局部作用域"], answer: 2, explanation: "var 在函数外声明的变量是全局作用域，会成为 window 对象的属性。" },
        { question: "24. 以下哪个可以声明常量？", options: ["var", "let", "const", "constant"], answer: 2, explanation: "const 用于声明常量，声明后不能重新赋值。" },
        { question: "25. 以下代码输出什么？ console.log(1 + '2');", options: ["3", "12", "'12'", "NaN"], answer: 2, explanation: "数字和字符串相加时，数字会被转为字符串，进行字符串拼接，结果是 '12'。" },
        { question: "26. JavaScript 语句结尾的分号是？", options: ["必须的", "可选的但建议加上", "不能加", "只有在严格模式下必须"], answer: 1, explanation: "JavaScript 的分号是可选的（有自动插入机制），但建议加上以避免意外错误。" },
        { question: "27. 以下代码输出什么？ let x; console.log(x);", options: ["null", "0", "undefined", "报错"], answer: 2, explanation: "只声明未赋值的变量默认值为 undefined。" },
        { question: "28. 以下哪个是 ES6 新增的变量声明方式？", options: ["var", "let 和 const", "def", "dim"], answer: 1, explanation: "let 和 const 是 ES6（ES2015）新增的变量声明方式。" },
        { question: "29. 以下代码输出什么？ var a = 1; var a = 2; console.log(a);", options: ["1", "2", "报错", "undefined"], answer: 1, explanation: "var 允许重复声明，第二次声明相当于重新赋值。" },
        { question: "30. 以下代码输出什么？ let a = 1; let a = 2; console.log(a);", options: ["1", "2", "报错", "undefined"], answer: 2, explanation: "let 不允许在同一作用域内重复声明同名变量，会报语法错误。" },
        { question: "31. document.write() 的作用是？", options: ["在控制台输出", "向页面写入内容", "弹出对话框", "写入文件"], answer: 1, explanation: "document.write() 向 HTML 页面写入内容，会直接显示在页面上。" },
        { question: "32. alert() 的作用是？", options: ["在控制台输出", "向页面写入内容", "弹出警告对话框", "写入文件"], answer: 2, explanation: "alert() 弹出一个警告对话框，显示指定的消息。" },
        { question: "33. 以下代码输出什么？ let a = '10'; let b = 10; console.log(a == b);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "== 宽松相等会进行类型转换，字符串 '10' 转为数字 10 后比较，结果为 true。" },
        { question: "34. 以下代码输出什么？ let a = '10'; let b = 10; console.log(a === b);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "=== 严格相等不进行类型转换，类型不同直接返回 false。" },
        { question: "35. JavaScript 中用什么关键字声明函数？", options: ["func", "def", "function", "method"], answer: 2, explanation: "使用 function 关键字声明函数，ES6 还可以用箭头函数 =>。" },
        { question: "36. 以下哪个不是 JavaScript 的关键字？", options: ["if", "while", "class", "int"], answer: 3, explanation: "int 不是 JavaScript 的关键字，JavaScript 用 Number 表示数字类型。" },
        { question: "37. 以下代码输出什么？ console.log(true + 1);", options: ["2", "true1", "NaN", "报错"], answer: 0, explanation: "true 转为数字是 1，1 + 1 = 2。" },
        { question: "38. 以下代码输出什么？ console.log(false + 1);", options: ["1", "false1", "NaN", "报错"], answer: 0, explanation: "false 转为数字是 0，0 + 1 = 1。" },
        { question: "39. JavaScript 中的 this 关键字在全局作用域指向谁？", options: ["undefined", "null", "window 对象", "document 对象"], answer: 2, explanation: "在浏览器中，全局作用域的 this 指向 window 对象。" },
        { question: "40. 以下哪种方式不能声明变量？", options: ["var x = 1", "let x = 1", "const x = 1", "int x = 1"], answer: 3, explanation: "int 不是 JavaScript 的关键字，不能用来声明变量。" },
        { question: "41. 以下代码输出什么？ let a = 5; a += 3; console.log(a);", options: ["5", "3", "8", "15"], answer: 2, explanation: "a += 3 等价于 a = a + 3，所以 a 变为 8。" },
        { question: "42. 以下代码输出什么？ console.log('5' - 3);", options: ["2", "53", "'53'", "NaN"], answer: 0, explanation: "减法运算会将字符串 '5' 转为数字 5，5 - 3 = 2。" },
        { question: "43. 以下代码输出什么？ console.log('5' + 3);", options: ["8", "53", "'53'", "NaN"], answer: 2, explanation: "加法运算中如果有一个操作数是字符串，则进行字符串拼接。" },
        { question: "44. JavaScript 中哪种注释可以跨多行？", options: ["// 注释", "/* 注释 */", "# 注释", "-- 注释"], answer: 1, explanation: "/* */ 是多行注释，// 是单行注释。" },
        { question: "45. 以下代码输出什么？ let x = 0.1 + 0.2; console.log(x === 0.3);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "浮点数精度问题，0.1 + 0.2 实际等于 0.30000000000000004，不严格等于 0.3。" },
        { question: "46. 以下代码输出什么？ console.log(0.1 + 0.2);", options: ["0.3", "0.30000000000000004", "0.30", "报错"], answer: 1, explanation: "JavaScript 使用 IEEE 754 双精度浮点数，0.1 + 0.2 存在精度问题。" },
        { question: "47. 以下代码输出什么？ let a = null; console.log(typeof a);", options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 2, explanation: "typeof null 返回 'object'，这是 JavaScript 的一个历史遗留 bug。" },
        { question: "48. 以下代码输出什么？ let a; console.log(typeof a);", options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 1, explanation: "未赋值的变量默认值为 undefined，typeof undefined 返回 'undefined'。" },
        { question: "49. 以下代码输出什么？ console.log(NaN === NaN);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "NaN 不等于任何值，包括它自己。需要用 isNaN() 来判断。" },
        { question: "50. JavaScript 中可以用中文做变量名吗？", options: ["不可以", "可以，但不推荐", "只有在严格模式下可以", "只有 Node.js 中可以"], answer: 1, explanation: "JavaScript 支持 Unicode 变量名，中文变量名语法上合法，但不推荐使用。" },
        { question: "51. 以下代码输出什么？ let [a, b] = [1, 2]; console.log(a, b);", options: ["1 2", "[1, 2]", "undefined undefined", "报错"], answer: 0, explanation: "解构赋值将数组 [1, 2] 的值分别赋给变量 a 和 b。" },
        { question: "52. 以下代码输出什么？ let {name, age} = {name: '张三', age: 25}; console.log(name);", options: ["undefined", "张三", "name", "报错"], answer: 1, explanation: "对象解构赋值将对象的 name 属性值赋给变量 name。" },
        { question: "53. 以下哪个不是 JavaScript 的保留字？", options: ["class", "extends", "implements", "int"], answer: 3, explanation: "int 不是 JavaScript 的保留字，class、extends、implements 都是保留字。" },
        { question: "54. 以下代码输出什么？ let a = 10; let b = '10'; console.log(a + b);", options: ["20", "1010", "'1010'", "NaN"], answer: 2, explanation: "数字和字符串相加时进行字符串拼接，10 + '10' = '1010'。" },
        { question: "55. 以下代码输出什么？ console.log(!!1);", options: ["1", "true", "false", "报错"], answer: 1, explanation: "!! 是双重取反，!!1 先将 1 转为 true，再取反为 false，再取反为 true。" },
        { question: "56. 以下代码输出什么？ console.log(!!0);", options: ["0", "true", "false", "报错"], answer: 2, explanation: "!!0 先将 0 转为 false，再取反为 true，再取反为 false。" },
        { question: "57. 以下代码输出什么？ console.log(!!'');", options: ["''", "true", "false", "报错"], answer: 2, explanation: "空字符串 '' 是假值，!!'' 结果为 false。" },
        { question: "58. JavaScript 中声明变量的关键字有哪些（ES6+）？", options: ["var, let", "let, const", "var, let, const", "var, let, const, def"], answer: 2, explanation: "ES6+ 有三个变量声明关键字：var（旧）、let（可变）、const（不可变）。" },
        { question: "59. 以下代码输出什么？ let obj = {a: 1}; let obj2 = obj; obj2.a = 2; console.log(obj.a);", options: ["1", "2", "undefined", "报错"], answer: 1, explanation: "对象是引用类型，obj2 = obj 只是复制了引用，两个变量指向同一个对象。" },
        { question: "60. 以下代码输出什么？ console.log('hello'.toUpperCase());", options: ['"hello"', '"HELLO"', "undefined", "报错"], answer: 1, explanation: "toUpperCase() 方法将字符串转为大写。" },
        { question: "61. 以下代码输出什么？ console.log('Hello World'.indexOf('World'));", options: ["-1", "5", "6", "true"], answer: 2, explanation: "indexOf 返回子串首次出现的位置，'World' 从索引 6 开始。" },
        { question: "62. 以下代码输出什么？ console.log('Hello'.indexOf('x'));", options: ["-1", "0", "false", "undefined"], answer: 0, explanation: "如果找不到子串，indexOf 返回 -1。" },
        { question: "63. 以下代码输出什么？ console.log('Hello World'.slice(0, 5));", options: ['"Hello"', '"World"', '"Hello "', '" Worl"'], answer: 0, explanation: "slice(0, 5) 提取从索引 0 到 4（不包含 5）的子串。" },
        { question: "64. 以下代码输出什么？ console.log('Hello World'.split(' '));", options: ['["Hello", "World"]', '"Hello World"', '["Hello World"]', "报错"], answer: 0, explanation: "split(' ') 按空格分割字符串，返回数组 ['Hello', 'World']。" },
        { question: "65. 以下代码输出什么？ console.log('  hello  '.trim());", options: ['"hello"', '"  hello  "', '"hello  "', '"  hello"'], answer: 0, explanation: "trim() 方法去除字符串两端的空白字符。" },
        { question: "66. 以下代码输出什么？ console.log('abcabc'.replace('a', 'x'));", options: ['"xbcxbc"', '"xbcabc"', '"abcxbc"', '"xxxxxx"'], answer: 1, explanation: "replace 默认只替换第一个匹配项，所以只替换第一个 'a'。" },
        { question: "67. 以下代码输出什么？ console.log('abcabc'.replaceAll('a', 'x'));", options: ['"xbcxbc"', '"xbcabc"', '"abcxbc"', '"xxxxxx"'], answer: 0, explanation: "replaceAll 替换所有匹配项，两个 'a' 都被替换为 'x'。" },
        { question: "68. 以下代码输出什么？ console.log('Hello'.charAt(1));", options: ['"H"', '"e"', '"l"', '"o"'], answer: 1, explanation: "charAt(1) 返回索引 1 处的字符，即 'e'。" },
        { question: "69. 以下代码输出什么？ console.log('Hello'[1]);", options: ['"H"', '"e"', '"l"', '"o"'], answer: 1, explanation: "字符串可以用方括号访问字符，索引从 0 开始。" },
        { question: "70. 以下代码输出什么？ console.log(Number('abc'));", options: ["0", "NaN", "undefined", "报错"], answer: 1, explanation: "无法将 'abc' 转为有效数字，返回 NaN。" },
        { question: "71. 以下代码输出什么？ console.log(Number('123'));", options: ['"123"', "123", "NaN", "报错"], answer: 1, explanation: "Number('123') 将字符串 '123' 转为数字 123。" },
        { question: "72. 以下代码输出什么？ console.log(Number(true));", options: ["true", "1", "0", "NaN"], answer: 1, explanation: "Number(true) 将布尔值 true 转为数字 1。" },
        { question: "73. 以下代码输出什么？ console.log(Number(false));", options: ["false", "0", "1", "NaN"], answer: 1, explanation: "Number(false) 将布尔值 false 转为数字 0。" },
        { question: "74. 以下代码输出什么？ console.log(Number(null));", options: ["null", "0", "NaN", "undefined"], answer: 1, explanation: "Number(null) 将 null 转为数字 0。" },
        { question: "75. 以下代码输出什么？ console.log(Number(undefined));", options: ["0", "NaN", "undefined", "null"], answer: 1, explanation: "Number(undefined) 将 undefined 转为 NaN。" },
        { question: "76. 以下代码输出什么？ console.log(String(123));", options: ["123", "'123'", "NaN", "报错"], answer: 1, explanation: "String(123) 将数字 123 转为字符串 '123'。" },
        { question: "77. 以下代码输出什么？ console.log(String(null));", options: ["null", "'null'", "''", "报错"], answer: 1, explanation: "String(null) 将 null 转为字符串 'null'。" },
        { question: "78. 以下代码输出什么？ console.log(parseInt('123abc'));", options: ["NaN", "123", "'123abc'", "报错"], answer: 1, explanation: "parseInt 从左到右解析数字字符，遇到非数字停止，返回 123。" },
        { question: "79. 以下代码输出什么？ console.log(parseInt('abc123'));", options: ["123", "NaN", "'abc123'", "0"], answer: 1, explanation: "parseInt 从左到右解析，第一个字符 'a' 不是数字，返回 NaN。" },
        { question: "80. 以下代码输出什么？ console.log(parseFloat('3.14abc'));", options: ["3", "3.14", "NaN", "3.14"], answer: 1, explanation: "parseFloat 解析浮点数，遇到非数字停止，返回 3.14。" },
        { question: "81. 以下代码输出什么？ console.log(isNaN('hello'));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "'hello' 无法转为数字，isNaN 返回 true。" },
        { question: "82. 以下代码输出什么？ console.log(isNaN('123'));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "'123' 可以转为数字 123，isNaN 返回 false。" },
        { question: "83. 以下代码输出什么？ console.log(isNaN(NaN));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "NaN 是 NaN，isNaN(NaN) 返回 true。" },
        { question: "84. 以下代码输出什么？ console.log(1 / 0);", options: ["0", "Infinity", "NaN", "报错"], answer: 1, explanation: "正数除以 0 返回 Infinity（正无穷大）。" },
        { question: "85. 以下代码输出什么？ console.log(-1 / 0);", options: ["0", "Infinity", "-Infinity", "NaN"], answer: 2, explanation: "负数除以 0 返回 -Infinity（负无穷大）。" },
        { question: "86. 以下代码输出什么？ console.log(isFinite(Infinity));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "Infinity 不是有限数，isFinite 返回 false。" },
        { question: "87. 以下代码输出什么？ console.log(isFinite(100));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "100 是有限数，isFinite 返回 true。" },
        { question: "88. 以下代码输出什么？ console.log(null == undefined);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "null 和 undefined 在宽松相等比较下相等（==）。" },
        { question: "89. 以下代码输出什么？ console.log(null === undefined);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "null 和 undefined 类型不同，严格相等比较返回 false。" },
        { question: "90. 以下哪个是假值（Falsy）？", options: ["'0'", "[]", "{}", "0"], answer: 3, explanation: "0 是假值。'0'（非空字符串）、[]（空数组）、{}（空对象）都是真值。" },
        { question: "91. 以下哪个是真值（Truthy）？", options: ["0", "''", "null", "'false'"], answer: 3, explanation: "'false' 是非空字符串，是真值。0、''、null 都是假值。" },
        { question: "92. 以下代码输出什么？ console.log(Boolean(0));", options: ["true", "false", "0", "报错"], answer: 1, explanation: "0 是假值，Boolean(0) 返回 false。" },
        { question: "93. 以下代码输出什么？ console.log(Boolean('0'));", options: ["true", "false", "0", "报错"], answer: 0, explanation: "'0' 是非空字符串，是真值，Boolean('0') 返回 true。" },
        { question: "94. 以下代码输出什么？ console.log(Boolean(''));", options: ["true", "false", "''", "报错"], answer: 1, explanation: "空字符串 '' 是假值，Boolean('') 返回 false。" },
        { question: "95. 以下代码输出什么？ console.log(Boolean([]));", options: ["true", "false", "[]", "报错"], answer: 0, explanation: "空数组 [] 是真值，Boolean([]) 返回 true。" },
        { question: "96. 以下代码输出什么？ console.log(Boolean({}));", options: ["true", "false", "{}", "报错"], answer: 0, explanation: "空对象 {} 是真值，Boolean({}) 返回 true。" },
        { question: "97. 以下代码输出什么？ console.log(typeof 42);", options: ['"number"', '"string"', '"boolean"', '"object"'], answer: 0, explanation: "typeof 42 返回 'number'。" },
        { question: "98. 以下代码输出什么？ console.log(typeof 'hello');", options: ['"number"', '"string"', '"boolean"', '"object"'], answer: 1, explanation: "typeof 'hello' 返回 'string'。" },
        { question: "99. 以下代码输出什么？ console.log(typeof true);", options: ['"number"', '"string"', '"boolean"', '"object"'], answer: 2, explanation: "typeof true 返回 'boolean'。" },
        { question: "100. 以下代码输出什么？ console.log(typeof undefined);", options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 1, explanation: "typeof undefined 返回 'undefined'。" }
    ],
    2: [
        { question: "1. JavaScript 中 Number 类型不包括以下哪个？", options: ["整数", "浮点数", "NaN", "long"], answer: 3, explanation: "JavaScript 不区分整数和浮点数，统一用 Number 类型，没有 long 类型。" },
        { question: "2. typeof null 的返回值是什么？", options: ['"null"', '"object"', '"undefined"', '"boolean"'], answer: 1, explanation: "typeof null 返回 'object'，这是 JavaScript 的历史 bug。" },
        { question: "3. 以下哪个不是 JavaScript 的基本数据类型？", options: ["Number", "String", "Array", "Boolean"], answer: 2, explanation: "Array 是对象类型，不是基本数据类型。基本类型有 Number、String、Boolean、null、undefined、Symbol、BigInt。" },
        { question: "4. 以下代码输出什么？ console.log(typeof typeof 1);", options: ['"number"', '"string"', '"undefined"', '"object"'], answer: 1, explanation: "typeof 1 返回 'number'，typeof 'number' 返回 'string'。" },
        { question: "5. Number('') 的结果是什么？", options: ["0", "NaN", "''", "undefined"], answer: 0, explanation: "Number('') 将空字符串转为 0。" },
        { question: "6. 以下代码输出什么？ console.log(+'42');", options: ['"42"', "42", "NaN", "报错"], answer: 1, explanation: "一元加号 + 将字符串 '42' 转为数字 42。" },
        { question: "7. 以下代码输出什么？ console.log(parseInt('10', 2));", options: ["10", "2", "8", "NaN"], answer: 1, explanation: "parseInt('10', 2) 将 '10' 按二进制解析，结果为 1*2 + 0 = 2。" },
        { question: "8. 以下代码输出什么？ console.log(parseInt('0xff'));", options: ["0", "255", "NaN", "'0xff'"], answer: 1, explanation: "parseInt 自动识别 0x 前缀，按十六进制解析，0xff = 255。" },
        { question: "9. 以下哪个是 Symbol 的正确用法？", options: ["Symbol('id')", "new Symbol('id')", "Symbol.new('id')", "Symbol.create('id')"], answer: 0, description: "Symbol 是基本类型，不能用 new 调用。" },
        { question: "10. 以下代码输出什么？ console.log(typeof Symbol());", options: ['"symbol"', '"object"', '"undefined"', '"string"'], answer: 0, explanation: "typeof Symbol() 返回 'symbol'。" },
        { question: "11. 以下代码输出什么？ console.log(42..toString(2));", options: ['"42"', '"101010"', "'42.0'", "报错"], answer: 1, explanation: "toString(2) 将数字转为二进制字符串，42 的二进制是 101010。" },
        { question: "12. 以下代码输出什么？ console.log((0.1).toFixed(1));", options: ['"0.1"', '"0.10"', "0.1", "报错"], answer: 0, explanation: "toFixed(1) 保留 1 位小数，返回字符串 '0.1'。" },
        { question: "13. 以下代码输出什么？ console.log(Number.isNaN(NaN));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "Number.isNaN 是 ES6 新增的方法，专门判断是否为 NaN。" },
        { question: "14. 以下代码输出什么？ console.log(Number.isNaN('abc'));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "Number.isNaN 不会将参数转为数字，'abc' 不是 NaN，返回 false。" },
        { question: "15. isNaN 和 Number.isNaN 的区别是什么？", options: ["没有区别", "isNaN 会先转数字，Number.isNaN 不会", "Number.isNaN 更旧", "isNaN 只能用于数字"], answer: 1, explanation: "isNaN 会先尝试将参数转为数字再判断，Number.isNaN 直接判断是否为 NaN 值。" },
        { question: "16. 以下代码输出什么？ console.log(Number.isInteger(42));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "Number.isInteger 判断是否为整数，42 是整数返回 true。" },
        { question: "17. 以下代码输出什么？ console.log(Number.isInteger(42.0));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "42.0 在 JavaScript 中等同于 42，是整数。" },
        { question: "18. 以下代码输出什么？ console.log(Number.isInteger(42.5));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "42.5 不是整数，返回 false。" },
        { question: "19. 以下哪个不是 JavaScript 的假值？", options: ["0", "null", "undefined", "[]"], answer: 3, explanation: "空数组 [] 是真值。0、null、undefined 都是假值。" },
        { question: "20. 以下代码输出什么？ console.log(Boolean(NaN));", options: ["true", "false", "NaN", "报错"], answer: 1, explanation: "NaN 是假值，Boolean(NaN) 返回 false。" },
        { question: "21. 以下代码输出什么？ console.log(1.toString());", options: ['"1"', "报错", "undefined", "1"], answer: 1, explanation: "1.toString() 会报语法错误，因为 . 被解析为小数点。需要写成 (1).toString() 或 1..toString()。" },
        { question: "22. 以下代码输出什么？ console.log((1).toString());", options: ['"1"', "报错", "undefined", "1"], answer: 0, explanation: "(1).toString() 正确调用 toString 方法，返回字符串 '1'。" },
        { question: "23. 以下代码输出什么？ console.log(0b1010);", options: ["1010", "10", "12", "报错"], answer: 1, explanation: "0b1010 是二进制表示，1*8 + 0*4 + 1*2 + 0*1 = 10。" },
        { question: "24. 以下代码输出什么？ console.log(0o17);", options: ["17", "15", "23", "报错"], answer: 1, explanation: "0o17 是八进制表示，1*8 + 7 = 15。" },
        { question: "25. 以下代码输出什么？ console.log(0xff);", options: ["255", "15", "165", "报错"], answer: 0, explanation: "0xff 是十六进制表示，15*16 + 15 = 255。" },
        { question: "26. 以下代码输出什么？ let s = 'hello'; s[0] = 'H'; console.log(s);", options: ['"Hello"', '"hello"', "报错", "undefined"], answer: 1, explanation: "字符串是不可变的，不能通过索引修改字符。s 仍然是 'hello'。" },
        { question: "27. 以下代码输出什么？ console.log('abc'.length);", options: ["2", "3", "4", "undefined"], answer: 1, explanation: "字符串 'abc' 有 3 个字符，length 返回 3。" },
        { question: "28. 以下代码输出什么？ console.log('abc'.concat('def'));", options: ['"abcdef"', '["abc", "def"]', '"abc def"', "报错"], answer: 0, explanation: "concat 方法连接字符串，返回 'abcdef'。" },
        { question: "29. 以下代码输出什么？ console.log('Hello World'.includes('World'));", options: ["true", "false", "6", "报错"], answer: 0, explanation: "includes 方法检查字符串是否包含子串，返回 true。" },
        { question: "30. 以下代码输出什么？ console.log('abc'.repeat(3));", options: ['"abcabcabc"', '["abc","abc","abc"]', '"abc 3"', "报错"], answer: 0, explanation: "repeat(3) 将字符串重复 3 次，返回 'abcabcabc'。" },
        { question: "31. 以下代码输出什么？ console.log('  hello  '.trimStart());", options: ['"hello  "', '"  hello"', '"hello"', '"  hello  "'], answer: 0, explanation: "trimStart() 只去除开头的空白字符。" },
        { question: "32. 以下代码输出什么？ console.log('  hello  '.trimEnd());", options: ['"hello  "', '"  hello"', '"hello"', '"  hello  "'], answer: 1, explanation: "trimEnd() 只去除结尾的空白字符。" },
        { question: "33. 以下代码输出什么？ console.log('hello'.startsWith('hel'));", options: ["true", "false", "0", "报错"], answer: 0, explanation: "startsWith 检查字符串是否以指定子串开头。" },
        { question: "34. 以下代码输出什么？ console.log('hello'.endsWith('llo'));", options: ["true", "false", "2", "报错"], answer: 0, explanation: "endsWith 检查字符串是否以指定子串结尾。" },
        { question: "35. 以下代码输出什么？ console.log('hello'.padStart(8, '*'));", options: ['"***hello"', '"hello***"', '"hello"', '"********"'], answer: 0, explanation: "padStart(8, '*') 在开头填充 * 直到长度为 8。" },
        { question: "36. 以下代码输出什么？ console.log('hello'.padEnd(8, '*'));", options: ['"***hello"', '"hello***"', '"hello"', '"********"'], answer: 1, explanation: "padEnd(8, '*') 在结尾填充 * 直到长度为 8。" },
        { question: "37. 以下代码输出什么？ console.log('abcabc'.match(/a/g));", options: ['["a", "a"]', '"a"', "true", "null"], answer: 0, explanation: "match 带 g 标志返回所有匹配结果的数组。" },
        { question: "38. 以下代码输出什么？ console.log('hello-world'.split('-'));", options: ['["hello", "world"]', '"hello-world"', '["hello-world"]', "报错"], answer: 0, explanation: "split('-') 按连字符分割字符串。" },
        { question: "39. 以下代码输出什么？ let name = '张三'; console.log(`你好，${name}！`);", options: ['"你好，张三！"', '"你好，${name}！"', "报错", "undefined"], answer: 0, explanation: "模板字符串用 ${} 插入变量值。" },
        { question: "40. 以下代码输出什么？ console.log(`2 + 3 = ${2 + 3}`);", options: ['"2 + 3 = 5"', '"2 + 3 = ${2+3}"', '"2 + 3 = 2+3"', "报错"], answer: 0, explanation: "模板字符串中 ${} 内可以写表达式。" },
        { question: "41. 以下代码输出什么？ console.log('abc'[3]);", options: ["undefined", "null", "''", "报错"], answer: 0, explanation: "访问超出字符串长度的索引返回 undefined。" },
        { question: "42. 以下代码输出什么？ console.log('abc'.indexOf('b', 2));", options: ["1", "-1", "2", "0"], answer: 1, explanation: "indexOf 的第二个参数指定起始搜索位置，从索引 2 开始找不到 'b'，返回 -1。" },
        { question: "43. 以下代码输出什么？ console.log('abc'.lastIndexOf('b'));", options: ["0", "1", "2", "-1"], answer: 1, explanation: "lastIndexOf 从后往前搜索，'b' 在索引 1 处。" },
        { question: "44. 以下代码输出什么？ console.log('Hello'.toLowerCase());", options: ['"hello"', '"HELLO"', '"Hello"', "报错"], answer: 0, explanation: "toLowerCase() 将字符串转为小写。" },
        { question: "45. 以下代码输出什么？ console.log('hello'.toUpperCase());", options: ['"hello"', '"HELLO"', '"Hello"', "报错"], answer: 1, explanation: "toUpperCase() 将字符串转为大写。" },
        { question: "46. 以下代码输出什么？ console.log('  hello  '.trim());", options: ['"hello"', '"  hello"', '"hello  "', '"  hello  "'], answer: 0, explanation: "trim() 去除两端空白字符。" },
        { question: "47. 以下代码输出什么？ console.log(Number.MAX_SAFE_INTEGER);", options: ["9007199254740991", "Infinity", "1.7976931348623157e+308", "NaN"], answer: 0, explanation: "MAX_SAFE_INTEGER 是 JavaScript 能安全表示的最大整数 2^53 - 1。" },
        { question: "48. 以下代码输出什么？ console.log(Number.MAX_VALUE);", options: ["9007199254740991", "Infinity", "1.7976931348623157e+308", "NaN"], answer: 2, explanation: "Number.MAX_VALUE 是 JavaScript 能表示的最大数值。" },
        { question: "49. 以下代码输出什么？ console.log(Number.MIN_VALUE);", options: ["-Infinity", "0", "5e-324", "-1.7976931348623157e+308"], answer: 2, explanation: "Number.MIN_VALUE 是大于 0 的最小正数。" },
        { question: "50. 以下代码输出什么？ console.log(Number.POSITIVE_INFINITY);", options: ["Infinity", "-Infinity", "NaN", "0"], answer: 0, explanation: "Number.POSITIVE_INFINITY 等于 Infinity。" },
        { question: "51. 以下代码输出什么？ console.log(Number.NEGATIVE_INFINITY);", options: ["Infinity", "-Infinity", "NaN", "0"], answer: 1, explanation: "Number.NEGATIVE_INFINITY 等于 -Infinity。" },
        { question: "52. 以下代码输出什么？ console.log(Number.NaN);", options: ["NaN", "undefined", "null", "0"], answer: 0, explanation: "Number.NaN 等于 NaN。" },
        { question: "53. 以下代码输出什么？ console.log(Number.EPSILON);", options: ["0", "2.220446049250313e-16", "1", "Infinity"], answer: 1, explanation: "Number.EPSILON 是 1 与大于 1 的最小浮点数之间的差值。" },
        { question: "54. 以下代码输出什么？ console.log(Math.floor(3.7));", options: ["3", "4", "3.7", "报错"], answer: 0, explanation: "Math.floor 向下取整，3.7 变为 3。" },
        { question: "55. 以下代码输出什么？ console.log(Math.ceil(3.2));", options: ["3", "4", "3.2", "报错"], answer: 1, explanation: "Math.ceil 向上取整，3.2 变为 4。" },
        { question: "56. 以下代码输出什么？ console.log(Math.round(3.5));", options: ["3", "4", "3.5", "报错"], answer: 1, explanation: "Math.round 四舍五入，3.5 变为 4。" },
        { question: "57. 以下代码输出什么？ console.log(Math.round(3.4));", options: ["3", "4", "3.4", "报错"], answer: 0, explanation: "Math.round 四舍五入，3.4 变为 3。" },
        { question: "58. 以下代码输出什么？ console.log(Math.abs(-5));", options: ["-5", "5", "0", "报错"], answer: 1, explanation: "Math.abs 返回绝对值。" },
        { question: "59. 以下代码输出什么？ console.log(Math.max(1, 3, 2));", options: ["1", "2", "3", "报错"], answer: 2, explanation: "Math.max 返回参数中的最大值。" },
        { question: "60. 以下代码输出什么？ console.log(Math.min(1, 3, 2));", options: ["1", "2", "3", "报错"], answer: 0, explanation: "Math.min 返回参数中的最小值。" },
        { question: "61. 以下代码输出什么？ console.log(Math.random());", options: ["0", "1", "0-1之间的随机数", "报错"], answer: 2, explanation: "Math.random() 返回 0（包含）到 1（不包含）之间的随机数。" },
        { question: "62. 以下代码输出什么？ console.log(Math.sqrt(16));", options: ["2", "4", "8", "报错"], answer: 1, explanation: "Math.sqrt 返回平方根，√16 = 4。" },
        { question: "63. 以下代码输出什么？ console.log(Math.pow(2, 3));", options: ["6", "8", "9", "报错"], answer: 1, explanation: "Math.pow(2, 3) 计算 2 的 3 次方，结果为 8。" },
        { question: "64. 以下代码输出什么？ console.log(2 ** 3);", options: ["6", "8", "9", "报错"], answer: 1, explanation: "** 是幂运算符，2 ** 3 = 8。" },
        { question: "65. 以下代码输出什么？ console.log(Math.PI);", options: ["3.14", "3.141592653589793", "3.1416", "报错"], answer: 1, explanation: "Math.PI 是圆周率 π 的近似值。" },
        { question: "66. 以下代码输出什么？ console.log(isFinite(1/0));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "1/0 是 Infinity，不是有限数，返回 false。" },
        { question: "67. 以下代码输出什么？ console.log(isFinite(100));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "100 是有限数，返回 true。" },
        { question: "68. 以下代码输出什么？ console.log(parseInt('10.5'));", options: ["10", "10.5", "11", "报错"], answer: 0, explanation: "parseInt 只解析整数部分，忽略小数点及之后的内容。" },
        { question: "69. 以下代码输出什么？ console.log(parseFloat('10.5abc'));", options: ["10", "10.5", "NaN", "报错"], answer: 1, explanation: "parseFloat 解析浮点数，遇到非数字停止，返回 10.5。" },
        { question: "70. 以下代码输出什么？ console.log(parseInt('0x10'));", options: ["0", "10", "16", "NaN"], answer: 2, explanation: "parseInt 识别 0x 前缀按十六进制解析，0x10 = 16。" },
        { question: "71. 以下代码输出什么？ console.log(parseInt('010'));", options: ["8", "10", "0", "NaN"], answer: 1, explanation: "现代浏览器中 parseInt 不再将 0 开头的字符串按八进制解析，而是按十进制。" },
        { question: "72. 以下代码输出什么？ console.log(parseInt('10', 8));", options: ["8", "10", "0", "NaN"], answer: 0, explanation: "parseInt('10', 8) 按八进制解析，1*8 + 0 = 8。" },
        { question: "73. 以下代码输出什么？ console.log(parseInt('10', 16));", options: ["10", "16", "0", "NaN"], answer: 1, explanation: "parseInt('10', 16) 按十六进制解析，1*16 + 0 = 16。" },
        { question: "74. 以下代码输出什么？ console.log('abc'.charCodeAt(0));", options: ["97", "65", "0", "NaN"], answer: 0, explanation: "charCodeAt 返回字符的 Unicode 编码，'a' 的编码是 97。" },
        { question: "75. 以下代码输出什么？ console.log(String.fromCharCode(97));", options: ['"a"', '"A"', '"97"', "报错"], answer: 0, explanation: "String.fromCharCode 将 Unicode 编码转为字符，97 对应 'a'。" },
        { question: "76. 以下代码输出什么？ console.log('abc'.at(0));", options: ['"a"', '"b"', '"c"', "undefined"], answer: 0, explanation: "at() 方法返回指定索引处的字符，支持负索引。" },
        { question: "77. 以下代码输出什么？ console.log('abc'.at(-1));", options: ['"a"', '"b"', '"c"', "undefined"], answer: 2, explanation: "at(-1) 返回最后一个字符 'c'。" },
        { question: "78. 以下代码输出什么？ let x = 10; console.log(x++);", options: ["10", "11", "undefined", "报错"], answer: 0, explanation: "x++ 后置自增，先返回当前值 10，然后 x 变为 11。" },
        { question: "79. 以下代码输出什么？ let x = 10; console.log(++x);", options: ["10", "11", "undefined", "报错"], answer: 1, explanation: "++x 前置自增，先将 x 变为 11，然后返回 11。" },
        { question: "80. 以下代码输出什么？ console.log(typeof NaN);", options: ['"number"', '"NaN"', '"undefined"', '"object"'], answer: 0, explanation: "NaN 的类型是 number，typeof NaN 返回 'number'。" },
        { question: "81. 以下代码输出什么？ console.log(typeof Infinity);", options: ['"number"', '"infinity"', '"undefined"', '"object"'], answer: 0, explanation: "Infinity 的类型是 number。" },
        { question: "82. 以下代码输出什么？ console.log(typeof []);", options: ['"array"', '"object"', '"undefined"', '"list"'], answer: 1, explanation: "typeof [] 返回 'object'，数组是特殊的对象。" },
        { question: "83. 以下代码输出什么？ console.log(Array.isArray([]));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "Array.isArray 判断是否为数组，空数组返回 true。" },
        { question: "84. 以下代码输出什么？ console.log(Array.isArray({}));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "空对象 {} 不是数组，返回 false。" },
        { question: "85. 以下代码输出什么？ console.log(typeof function(){});", options: ['"function"', '"object"', '"undefined"', '"method"'], answer: 0, explanation: "typeof 函数返回 'function'。" },
        { question: "86. 以下代码输出什么？ console.log(null ?? '默认值');", options: ["null", "'默认值'", "undefined", "报错"], answer: 1, explanation: "?? 空值合并运算符，左侧为 null 或 undefined 时返回右侧值。" },
        { question: "87. 以下代码输出什么？ console.log(0 ?? '默认值');", options: ["0", "'默认值'", "undefined", "报错"], answer: 0, explanation: "0 不是 null 也不是 undefined，?? 返回左侧值 0。" },
        { question: "88. 以下代码输出什么？ console.log(undefined ?? '默认值');", options: ["undefined", "'默认值'", "null", "报错"], answer: 1, explanation: "undefined 触发 ?? 返回右侧默认值。" },
        { question: "89. 以下代码输出什么？ console.log('' || '默认值');", options: ["''", "'默认值'", "undefined", "报错"], answer: 1, explanation: "|| 对假值返回右侧，'' 是假值，返回 '默认值'。" },
        { question: "90. 以下代码输出什么？ console.log('' ?? '默认值');", options: ["''", "'默认值'", "undefined", "报错"], answer: 0, explanation: "?? 只对 null/undefined 返回右侧，'' 不是这两个值，返回 ''。" },
        { question: "91. BigInt 的后缀是什么？", options: ["L", "n", "b", "#"], answer: 1, explanation: "BigInt 字面量用 n 后缀表示，如 123n。" },
        { question: "92. 以下代码输出什么？ console.log(typeof 123n);", options: ['"number"', '"bigint"', '"object"', '"string"'], answer: 1, explanation: "typeof BigInt 返回 'bigint'。" },
        { question: "93. 以下代码输出什么？ console.log(1n + 2n);", options: ["3", "3n", "'1n2n'", "报错"], answer: 1, explanation: "BigInt 之间运算返回 BigInt，1n + 2n = 3n。" },
        { question: "94. 以下代码输出什么？ console.log(1n + 2);", options: ["3", "3n", "报错", "NaN"], answer: 2, explanation: "BigInt 不能和 Number 混合运算，会报 TypeError。" },
        { question: "95. 以下代码输出什么？ console.log(new Number(42) === 42);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "new Number(42) 创建的是对象，和基本类型 42 严格不等。" },
        { question: "96. 以下代码输出什么？ console.log(new Number(42) == 42);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "== 宽松比较会将对象转为基本类型再比较。" },
        { question: "97. 以下代码输出什么？ console.log(new String('hello') === 'hello');", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "new String 创建的是对象，和基本类型字符串严格不等。" },
        { question: "98. 以下代码输出什么？ console.log(new Boolean(true) === true);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "new Boolean 创建的是对象，和基本类型 true 严格不等。" },
        { question: "99. 以下代码输出什么？ console.log(new Boolean(false) === false);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "new Boolean(false) 是对象，和基本类型 false 严格不等。" },
        { question: "100. 以下代码输出什么？ console.log(Boolean(new Boolean(false)));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "new Boolean(false) 是对象，所有对象都是真值，Boolean 转换为 true。" }
    ],
    3: [
        { question: "1. 以下代码输出什么？ console.log(10 + 20);", options: ["30", "1020", "'30'", "NaN"], answer: 0, explanation: "两个数字相加是算术加法，10 + 20 = 30。" },
        { question: "2. 以下代码输出什么？ console.log('10' + 20);", options: ["30", "1020", "'1020'", "NaN"], answer: 2, explanation: "字符串和数字相加时，数字转为字符串进行拼接。" },
        { question: "3. 以下代码输出什么？ console.log('10' - 5);", options: ["5", "'105'", "NaN", "报错"], answer: 0, explanation: "减法运算会将字符串转为数字，10 - 5 = 5。" },
        { question: "4. 以下代码输出什么？ console.log('hello' - 1);", options: ["'hello1'", "NaN", "0", "报错"], answer: 1, explanation: "'hello' 无法转为数字，运算结果为 NaN。" },
        { question: "5. 以下代码输出什么？ console.log(10 / 3);", options: ["3", "3.3333333333333335", "3.33", "报错"], answer: 1, explanation: "JavaScript 的除法返回浮点数，结果为 3.3333333333333335。" },
        { question: "6. 以下代码输出什么？ console.log(10 % 3);", options: ["3", "1", "0", "3.33"], answer: 1, explanation: "% 取余运算，10 ÷ 3 = 3 余 1。" },
        { question: "7. 以下代码输出什么？ console.log(2 ** 3);", options: ["6", "8", "9", "5"], answer: 1, explanation: "** 幂运算，2 的 3 次方等于 8。" },
        { question: "8. 以下代码输出什么？ let a = 5; a++; console.log(a);", options: ["5", "6", "undefined", "报错"], answer: 1, explanation: "a++ 先使用再加 1，但执行完后 a 变为 6。" },
        { question: "9. 以下代码输出什么？ let a = 5; console.log(a++);", options: ["5", "6", "undefined", "报错"], answer: 0, explanation: "后置 ++ 先返回当前值 5，然后 a 变为 6。" },
        { question: "10. 以下代码输出什么？ let a = 5; console.log(++a);", options: ["5", "6", "undefined", "报错"], answer: 1, explanation: "前置 ++ 先将 a 加 1 变为 6，然后返回 6。" },
        { question: "11. 以下代码输出什么？ let a = 5; a += 3; console.log(a);", options: ["5", "3", "8", "15"], answer: 2, explanation: "a += 3 等价于 a = a + 3 = 8。" },
        { question: "12. 以下代码输出什么？ let a = 10; a -= 4; console.log(a);", options: ["14", "6", "10", "4"], answer: 1, explanation: "a -= 4 等价于 a = a - 4 = 6。" },
        { question: "13. 以下代码输出什么？ let a = 3; a *= 4; console.log(a);", options: ["7", "12", "1", "3"], answer: 1, explanation: "a *= 4 等价于 a = a * 4 = 12。" },
        { question: "14. 以下代码输出什么？ let a = 10; a /= 2; console.log(a);", options: ["12", "8", "5", "20"], answer: 2, explanation: "a /= 2 等价于 a = a / 2 = 5。" },
        { question: "15. 以下代码输出什么？ let a = 10; a %= 3; console.log(a);", options: ["3", "1", "0", "10"], answer: 1, explanation: "a %= 3 等价于 a = a % 3 = 1。" },
        { question: "16. 以下代码输出什么？ console.log(5 == '5');", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "== 宽松相等会进行类型转换，'5' 转为 5 后相等。" },
        { question: "17. 以下代码输出什么？ console.log(5 === '5');", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "=== 严格相等不进行类型转换，类型不同返回 false。" },
        { question: "18. 以下代码输出什么？ console.log(5 != '5');", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "!= 宽松不等，类型转换后相等，所以返回 false。" },
        { question: "19. 以下代码输出什么？ console.log(5 !== '5');", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "!== 严格不等，类型不同，返回 true。" },
        { question: "20. 以下代码输出什么？ console.log(5 > 3);", options: ["true", "false", "1", "undefined"], answer: 0, explanation: "5 大于 3，返回 true。" },
        { question: "21. 以下代码输出什么？ console.log(5 < 3);", options: ["true", "false", "1", "undefined"], answer: 1, explanation: "5 不小于 3，返回 false。" },
        { question: "22. 以下代码输出什么？ console.log(5 >= 5);", options: ["true", "false", "1", "undefined"], answer: 0, explanation: "5 大于等于 5，返回 true。" },
        { question: "23. 以下代码输出什么？ console.log(null == undefined);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "== 认为 null 和 undefined 相等。" },
        { question: "24. 以下代码输出什么？ console.log(null === undefined);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "=== 严格相等，null 和 undefined 类型不同，返回 false。" },
        { question: "25. 以下代码输出什么？ console.log(true && true);", options: ["true", "false", "1", "undefined"], answer: 0, explanation: "逻辑与：两边都为 true 才返回 true。" },
        { question: "26. 以下代码输出什么？ console.log(true && false);", options: ["true", "false", "1", "undefined"], answer: 1, explanation: "逻辑与：有一边为 false 就返回 false。" },
        { question: "27. 以下代码输出什么？ console.log(false || true);", options: ["true", "false", "1", "undefined"], answer: 0, explanation: "逻辑或：有一边为 true 就返回 true。" },
        { question: "28. 以下代码输出什么？ console.log(false || false);", options: ["true", "false", "0", "undefined"], answer: 1, explanation: "逻辑或：两边都为 false 才返回 false。" },
        { question: "29. 以下代码输出什么？ console.log(!true);", options: ["true", "false", "0", "undefined"], answer: 1, explanation: "逻辑非：!true 返回 false。" },
        { question: "30. 以下代码输出什么？ console.log(!0);", options: ["true", "false", "0", "1"], answer: 0, explanation: "0 是假值，!0 返回 true。" },
        { question: "31. 以下代码输出什么？ console.log(!!'hello');", options: ["true", "false", "'hello'", "undefined"], answer: 0, explanation: "!! 双重否定，非空字符串是真值，!!'hello' 返回 true。" },
        { question: "32. 以下代码输出什么？ console.log(1 && 2);", options: ["true", "false", "1", "2"], answer: 3, explanation: "&& 返回第一个假值或最后一个值，1 是真值，继续评估 2，返回 2。" },
        { question: "33. 以下代码输出什么？ console.log(0 && 2);", options: ["true", "false", "0", "2"], answer: 2, explanation: "&& 遇到第一个假值 0 就返回 0。" },
        { question: "34. 以下代码输出什么？ console.log(1 || 2);", options: ["true", "false", "1", "2"], answer: 2, explanation: "|| 返回第一个真值或最后一个值，1 是真值，直接返回 1。" },
        { question: "35. 以下代码输出什么？ console.log(0 || 2);", options: ["true", "false", "0", "2"], answer: 3, explanation: "0 是假值，继续评估，2 是真值，返回 2。" },
        { question: "36. 以下代码输出什么？ console.log(0 || '' || 'hello');", options: ["0", "''", "'hello'", "false"], answer: 2, explanation: "0 和 '' 都是假值，'hello' 是真值，返回 'hello'。" },
        { question: "37. 三元运算符的语法是？", options: ["condition ? a : b", "condition : a ? b", "if condition then a else b", "condition => a : b"], answer: 0, explanation: "三元运算符语法：条件 ? 值1 : 值2。" },
        { question: "38. 以下代码输出什么？ let x = 10 > 5 ? '大' : '小'; console.log(x);", options: ["'大'", "'小'", "true", "undefined"], answer: 0, explanation: "10 > 5 为 true，返回 '大'。" },
        { question: "39. 以下代码输出什么？ let x = 3 > 5 ? '大' : '小'; console.log(x);", options: ["'大'", "'小'", "false", "undefined"], answer: 1, explanation: "3 > 5 为 false，返回 '小'。" },
        { question: "40. 以下代码输出什么？ console.log(typeof 'hello');", options: ['"string"', '"number"', '"boolean"', '"object"'], answer: 0, explanation: "typeof 字符串返回 'string'。" },
        { question: "41. 以下代码输出什么？ console.log(typeof 42);", options: ['"string"', '"number"', '"boolean"', '"bigint"'], answer: 1, explanation: "typeof 数字返回 'number'。" },
        { question: "42. 以下代码输出什么？ console.log(typeof true);", options: ['"string"', '"number"', '"boolean"', '"undefined"'], answer: 2, explanation: "typeof 布尔值返回 'boolean'。" },
        { question: "43. 以下代码输出什么？ console.log(typeof undefined);", options: ['"null"', '"undefined"', '"object"', '"string"'], answer: 1, explanation: "typeof undefined 返回 'undefined'。" },
        { question: "44. 以下代码输出什么？ console.log(typeof null);", options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 2, explanation: "typeof null 返回 'object'，这是 JavaScript 的历史 bug。" },
        { question: "45. 以下代码输出什么？ console.log(typeof []);", options: ['"array"', '"object"', '"list"', '"undefined"'], answer: 1, explanation: "typeof 数组返回 'object'，数组是特殊的对象。" },
        { question: "46. 以下代码输出什么？ console.log(typeof {});", options: ['"object"', '"dict"', '"map"', '"undefined"'], answer: 0, explanation: "typeof 对象返回 'object'。" },
        { question: "47. 以下代码输出什么？ console.log(typeof function(){});", options: ['"function"', '"object"', '"undefined"', '"method"'], answer: 0, explanation: "typeof 函数返回 'function'。" },
        { question: "48. 以下代码输出什么？ console.log(NaN === NaN);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "NaN 不等于任何值，包括它自身，这是 IEEE 754 标准的规定。" },
        { question: "49. 以下代码输出什么？ console.log(isNaN('hello'));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "'hello' 无法转为数字，isNaN 返回 true。" },
        { question: "50. 以下代码输出什么？ console.log(isNaN('123'));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "'123' 可以转为数字 123，isNaN 返回 false。" },
        { question: "51. 以下代码输出什么？ console.log(Number.isNaN(NaN));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "Number.isNaN 严格判断是否为 NaN。" },
        { question: "52. 以下代码输出什么？ console.log(Number.isNaN('hello'));", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "Number.isNaN 不会将字符串转为数字，'hello' 不是 NaN，返回 false。" },
        { question: "53. 以下代码输出什么？ console.log(Number.isNaN(Number('hello')));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "Number('hello') 返回 NaN，Number.isNaN(NaN) 返回 true。" },
        { question: "54. 以下代码输出什么？ console.log(parseInt('10px'));", options: ["NaN", "10", "'10px'", "报错"], answer: 1, explanation: "parseInt 从左到右解析数字，遇到非数字停止，返回 10。" },
        { question: "55. 以下代码输出什么？ console.log(parseInt('px10'));", options: ["NaN", "10", "'px10'", "报错"], answer: 0, explanation: "第一个字符不是数字，parseInt 返回 NaN。" },
        { question: "56. 以下代码输出什么？ console.log(parseFloat('3.14abc'));", options: ["NaN", "3", "3.14", "'3.14abc'"], answer: 2, explanation: "parseFloat 解析浮点数，遇到非数字停止，返回 3.14。" },
        { question: "57. 以下代码输出什么？ console.log(Number('123'));", options: ["123", "'123'", "NaN", "报错"], answer: 0, explanation: "Number() 将字符串 '123' 转为数字 123。" },
        { question: "58. 以下代码输出什么？ console.log(Number(''));", options: ["0", "NaN", "''", "报错"], answer: 0, explanation: "空字符串转为数字是 0。" },
        { question: "59. 以下代码输出什么？ console.log(Number('  '));", options: ["0", "NaN", "''", "报错"], answer: 0, explanation: "空白字符串转为数字是 0。" },
        { question: "60. 以下代码输出什么？ console.log(Number(null));", options: ["0", "NaN", "null", "undefined"], answer: 0, explanation: "null 转为数字是 0。" },
        { question: "61. 以下代码输出什么？ console.log(Number(undefined));", options: ["0", "NaN", "undefined", "null"], answer: 1, explanation: "undefined 转为数字是 NaN。" },
        { question: "62. 以下代码输出什么？ console.log(Number(true));", options: ["0", "1", "true", "NaN"], answer: 1, explanation: "true 转为数字是 1。" },
        { question: "63. 以下代码输出什么？ console.log(Number(false));", options: ["0", "1", "false", "NaN"], answer: 0, explanation: "false 转为数字是 0。" },
        { question: "64. 以下代码输出什么？ console.log(String(123));", options: ["123", "'123'", "NaN", "报错"], answer: 1, explanation: "String(123) 将数字转为字符串 '123'。" },
        { question: "65. 以下代码输出什么？ console.log(String(null));", options: ["null", "'null'", "''", "报错"], answer: 1, explanation: "String(null) 返回 'null'。" },
        { question: "66. 以下代码输出什么？ console.log(String(undefined));", options: ["undefined", "'undefined'", "''", "报错"], answer: 1, explanation: "String(undefined) 返回 'undefined'。" },
        { question: "67. 以下代码输出什么？ console.log(Boolean(0));", options: ["true", "false", "0", "报错"], answer: 1, explanation: "0 是假值，Boolean(0) 返回 false。" },
        { question: "68. 以下代码输出什么？ console.log(Boolean(1));", options: ["true", "false", "1", "报错"], answer: 0, explanation: "1 是真值，Boolean(1) 返回 true。" },
        { question: "69. 以下代码输出什么？ console.log(Boolean(''));", options: ["true", "false", "''", "报错"], answer: 1, explanation: "空字符串是假值，Boolean('') 返回 false。" },
        { question: "70. 以下代码输出什么？ console.log(Boolean('0'));", options: ["true", "false", "'0'", "报错"], answer: 0, explanation: "非空字符串是真值，即使内容是 '0'。" },
        { question: "71. 以下哪些是假值？", options: ["0, '', null, undefined, NaN, false", "0, '', null, undefined, NaN", "0, null, undefined, false", "0, '', false"], answer: 0, explanation: "JavaScript 有 6 个假值：0、''、null、undefined、NaN、false。" },
        { question: "72. 以下代码输出什么？ console.log('hello'.length);", options: ["4", "5", "6", "undefined"], answer: 1, explanation: "'hello' 有 5 个字符，length 返回 5。" },
        { question: "73. 以下代码输出什么？ console.log('hello'.toUpperCase());", options: ["'hello'", "'HELLO'", "'Hello'", "报错"], answer: 1, explanation: "toUpperCase() 将字符串转为大写。" },
        { question: "74. 以下代码输出什么？ console.log('HELLO'.toLowerCase());", options: ["'HELLO'", "'hello'", "'Hello'", "报错"], answer: 1, explanation: "toLowerCase() 将字符串转为小写。" },
        { question: "75. 以下代码输出什么？ console.log('hello world'.indexOf('world'));", options: ["0", "5", "6", "-1"], answer: 2, explanation: "'world' 从索引 6 开始，indexOf 返回 6。" },
        { question: "76. 以下代码输出什么？ console.log('hello'.indexOf('xyz'));", options: ["0", "-1", "undefined", "NaN"], answer: 1, explanation: "找不到返回 -1。" },
        { question: "77. 以下代码输出什么？ console.log('hello world'.slice(0, 5));", options: ["'hello'", "' world'", "'hell'", "'hello '"], answer: 0, explanation: "slice(0, 5) 提取索引 0 到 4 的字符，即 'hello'。" },
        { question: "78. 以下代码输出什么？ console.log('hello'.slice(2));", options: ["'he'", "'llo'", "'hello'", "'ello'"], answer: 1, explanation: "slice(2) 从索引 2 开始到末尾，即 'llo'。" },
        { question: "79. 以下代码输出什么？ console.log('hello'.includes('ell'));", options: ["true", "false", "1", "-1"], answer: 0, explanation: "includes() 检查是否包含子串，包含返回 true。" },
        { question: "80. 以下代码输出什么？ console.log('hello'.startsWith('he'));", options: ["true", "false", "0", "-1"], answer: 0, explanation: "startsWith() 检查是否以指定字符串开头。" },
        { question: "81. 以下代码输出什么？ console.log('hello'.endsWith('lo'));", options: ["true", "false", "0", "-1"], answer: 0, explanation: "endsWith() 检查是否以指定字符串结尾。" },
        { question: "82. 以下代码输出什么？ console.log('  hello  '.trim());", options: ["'  hello  '", "'hello'", "' hello '", "报错"], answer: 1, explanation: "trim() 去除字符串两端的空白字符。" },
        { question: "83. 以下代码输出什么？ console.log('hello'.replace('l', 'L'));", options: ["'heLLo'", "'heLlo'", "'Hello'", "报错"], answer: 1, explanation: "replace() 只替换第一个匹配项，第一个 'l' 变为 'L'。" },
        { question: "84. 以下代码输出什么？ console.log('hello'.replaceAll('l', 'L'));", options: ["'heLLo'", "'heLlo'", "'Hello'", "报错"], answer: 0, explanation: "replaceAll() 替换所有匹配项，两个 'l' 都变为 'L'。" },
        { question: "85. 以下代码输出什么？ console.log('a,b,c'.split(','));", options: ["['a','b','c']", "'a,b,c'", "'abc'", "['abc']"], answer: 0, explanation: "split(',') 按逗号分割字符串，返回数组。" },
        { question: "86. 以下代码输出什么？ console.log(['a','b','c'].join('-'));", options: ["'a-b-c'", "'abc'", "'a,b,c'", "['a','b','c']"], answer: 0, explanation: "join('-') 用连字符连接数组元素。" },
        { question: "87. 以下代码输出什么？ console.log('abc'.repeat(3));", options: ["'abcabcabc'", "'abc3'", "'abc abc abc'", "报错"], answer: 0, explanation: "repeat(3) 重复字符串 3 次。" },
        { question: "88. 以下代码输出什么？ console.log('hello'[0]);", options: ["'h'", "'e'", "'o'", "undefined"], answer: 0, explanation: "可以用方括号按索引访问字符，索引从 0 开始。" },
        { question: "89. 以下代码输出什么？ console.log('hello'[10]);", options: ["'h'", "''", "undefined", "报错"], answer: 2, explanation: "索引超出范围返回 undefined。" },
        { question: "90. 以下代码输出什么？ console.log(Math.max(1, 3, 2));", options: ["1", "2", "3", "NaN"], answer: 2, explanation: "Math.max 返回参数中的最大值。" },
        { question: "91. 以下代码输出什么？ console.log(Math.min(1, 3, 2));", options: ["1", "2", "3", "NaN"], answer: 0, explanation: "Math.min 返回参数中的最小值。" },
        { question: "92. 以下代码输出什么？ console.log(Math.round(4.5));", options: ["4", "5", "4.5", "报错"], answer: 1, explanation: "Math.round 四舍五入，4.5 约为 5。" },
        { question: "93. 以下代码输出什么？ console.log(Math.floor(4.9));", options: ["4", "5", "4.9", "报错"], answer: 0, explanation: "Math.floor 向下取整，4.9 变为 4。" },
        { question: "94. 以下代码输出什么？ console.log(Math.ceil(4.1));", options: ["4", "5", "4.1", "报错"], answer: 1, explanation: "Math.ceil 向上取整，4.1 变为 5。" },
        { question: "95. 以下代码输出什么？ console.log(Math.random());", options: ["0", "1", "0-1之间的随机数", "报错"], answer: 2, explanation: "Math.random() 返回 0（含）到 1（不含）之间的随机数。" },
        { question: "96. 以下代码输出什么？ console.log(Math.abs(-5));", options: ["-5", "5", "0", "报错"], answer: 1, explanation: "Math.abs 返回绝对值。" },
        { question: "97. 以下代码输出什么？ console.log(Math.sqrt(16));", options: ["2", "4", "8", "256"], answer: 1, explanation: "Math.sqrt 返回平方根，√16 = 4。" },
        { question: "98. 以下代码输出什么？ console.log(Math.pow(2, 10));", options: ["20", "1024", "512", "2048"], answer: 1, explanation: "Math.pow(2, 10) = 2^10 = 1024。" },
        { question: "99. 以下代码输出什么？ console.log(parseInt('0xFF', 16));", options: ["0", "255", "NaN", "报错"], answer: 1, explanation: "parseInt('0xFF', 16) 按十六进制解析，结果为 255。" },
        { question: "100. 以下代码输出什么？ console.log((10).toString(2));", options: ["'10'", "'1010'", "'2'", "报错"], answer: 1, explanation: "toString(2) 将数字转为二进制字符串，10 的二进制是 1010。" }
    ],
    4: [
        { question: "1. 以下代码输出什么？ if (true) { console.log('A'); }", options: ["'A'", "无输出", "报错", "undefined"], answer: 0, explanation: "条件为 true，执行 if 内的代码。" },
        { question: "2. 以下代码输出什么？ if (false) { console.log('A'); } else { console.log('B'); }", options: ["'A'", "'B'", "无输出", "报错"], answer: 1, explanation: "条件为 false，执行 else 内的代码。" },
        { question: "3. 以下代码输出什么？ let x = 10; if (x > 5) { console.log('大'); } else { console.log('小'); }", options: ["'大'", "'小'", "无输出", "报错"], answer: 0, explanation: "10 > 5 为 true，输出 '大'。" },
        { question: "4. 以下代码输出什么？ let x = 3; if (x > 5) { console.log('大'); } else if (x > 2) { console.log('中'); } else { console.log('小'); }", options: ["'大'", "'中'", "'小'", "无输出"], answer: 1, explanation: "3 不大于 5，但大于 2，输出 '中'。" },
        { question: "5. if 语句的条件会被自动转换为什么类型？", options: ["string", "number", "boolean", "不会转换"], answer: 2, explanation: "if 的条件会被隐式转换为布尔值进行判断。" },
        { question: "6. 以下代码输出什么？ let x = 0; if (x) { console.log('真'); } else { console.log('假'); }", options: ["'真'", "'假'", "无输出", "报错"], answer: 1, explanation: "0 是假值，条件为 false，输出 '假'。" },
        { question: "7. 以下代码输出什么？ let x = ''; if (x) { console.log('真'); } else { console.log('假'); }", options: ["'真'", "'假'", "无输出", "报错"], answer: 1, explanation: "空字符串是假值，条件为 false。" },
        { question: "8. 以下代码输出什么？ let x = '0'; if (x) { console.log('真'); } else { console.log('假'); }", options: ["'真'", "'假'", "无输出", "报错"], answer: 0, explanation: "非空字符串 '0' 是真值。" },
        { question: "9. 以下代码输出什么？ let x = null; if (x) { console.log('真'); } else { console.log('假'); }", options: ["'真'", "'假'", "无输出", "报错"], answer: 1, explanation: "null 是假值。" },
        { question: "10. 以下代码输出什么？ switch(1) { case 1: console.log('A'); break; case 2: console.log('B'); break; }", options: ["'A'", "'B'", "'A' 和 'B'", "无输出"], answer: 0, explanation: "匹配 case 1，输出 'A' 后 break 跳出。" },
        { question: "11. 以下代码输出什么？ switch(3) { case 1: console.log('A'); break; case 2: console.log('B'); break; default: console.log('C'); }", options: ["'A'", "'B'", "'C'", "无输出"], answer: 2, explanation: "没有匹配的 case，执行 default。" },
        { question: "12. 以下代码输出什么？ switch(1) { case 1: console.log('A'); case 2: console.log('B'); case 3: console.log('C'); }", options: ["'A'", "'A' 'B' 'C'", "'A' 'B'", "无输出"], answer: 1, explanation: "没有 break，会穿透执行后续所有 case。" },
        { question: "13. switch 语句使用什么进行比较？", options: ["== =（宽松相等）", "==（严格相等）", ">", "<"], answer: 1, explanation: "switch 使用严格相等 === 进行比较。" },
        { question: "14. 以下代码输出什么？ for (let i = 0; i < 3; i++) { console.log(i); }", options: ["0 1 2", "0 1 2 3", "1 2 3", "无输出"], answer: 0, explanation: "i 从 0 开始，每次加 1，直到 i >= 3 停止。" },
        { question: "15. 以下代码输出什么？ for (let i = 5; i > 0; i--) { console.log(i); }", options: ["5 4 3 2 1", "5 4 3 2 1 0", "4 3 2 1 0", "1 2 3 4 5"], answer: 0, explanation: "i 从 5 递减到 1，i > 0 时继续。" },
        { question: "16. 以下代码输出什么？ let sum = 0; for (let i = 1; i <= 5; i++) { sum += i; } console.log(sum);", options: ["10", "15", "20", "5"], answer: 1, explanation: "1+2+3+4+5 = 15。" },
        { question: "17. 以下代码输出什么？ for (let i = 0; i < 5; i++) { if (i === 3) break; console.log(i); }", options: ["0 1 2", "0 1 2 3", "0 1 2 3 4", "0 1 2 4"], answer: 0, explanation: "i 等于 3 时 break 退出循环，只输出 0 1 2。" },
        { question: "18. 以下代码输出什么？ for (let i = 0; i < 5; i++) { if (i === 3) continue; console.log(i); }", options: ["0 1 2", "0 1 2 3", "0 1 2 4", "0 1 2 3 4"], answer: 2, explanation: "i 等于 3 时 continue 跳过本次循环，不输出 3。" },
        { question: "19. 以下代码输出什么？ let i = 0; while (i < 3) { console.log(i); i++; }", options: ["0 1 2", "0 1 2 3", "1 2 3", "无输出"], answer: 0, explanation: "while 循环，i 从 0 到 2。" },
        { question: "20. 以下代码输出什么？ let i = 0; do { console.log(i); i++; } while (i < 3);", options: ["0 1 2", "0 1 2 3", "1 2 3", "无输出"], answer: 0, explanation: "do...while 至少执行一次，然后检查条件。" },
        { question: "21. while 和 do...while 的区别是什么？", options: ["没有区别", "do...while 至少执行一次", "while 至少执行一次", "do...while 不能用 break"], answer: 1, explanation: "do...while 先执行再判断，所以至少执行一次。" },
        { question: "22. 以下代码输出什么？ let arr = [10, 20, 30]; for (let x of arr) { console.log(x); }", options: ["0 1 2", "10 20 30", "'10' '20' '30'", "报错"], answer: 1, explanation: "for...of 遍历数组的值。" },
        { question: "23. 以下代码输出什么？ let obj = {a: 1, b: 2}; for (let key in obj) { console.log(key); }", options: ["1 2", "'a' 'b'", "'a:1' 'b:2'", "报错"], answer: 1, explanation: "for...in 遍历对象的键名。" },
        { question: "24. for...of 和 for...in 的区别是什么？", options: ["没有区别", "for...of 遍历值，for...in 遍历键", "for...in 遍历值，for...of 遍历键", "for...of 只能用于对象"], answer: 1, explanation: "for...of 遍历可迭代对象的值，for...in 遍历对象的键。" },
        { question: "25. 以下代码输出什么？ for (let i = 0; i < 3; i++) { for (let j = 0; j < 2; j++) { console.log(i, j); } }", options: ["输出 6 组", "输出 5 组", "输出 3 组", "报错"], answer: 0, explanation: "外层 3 次 × 内层 2 次 = 6 次。" },
        { question: "26. break 可以跳出几层循环？", options: ["1 层", "所有层", "2 层", "取决于条件"], answer: 0, explanation: "break 只能跳出当前所在的最内层循环。" },
        { question: "27. 如何跳出多层循环？", options: ["使用多个 break", "使用标签 label", "使用 return", "不能跳出多层"], answer: 1, explanation: "可以使用标签（label）配合 break 跳出指定层循环。" },
        { question: "28. continue 的作用是什么？", options: ["退出整个循环", "跳过本次迭代，继续下一次", "暂停循环", "重新开始循环"], answer: 1, explanation: "continue 跳过当前迭代的剩余代码，进入下一次迭代。" },
        { question: "29. 以下代码输出什么？ let result = ''; for (let i = 0; i < 5; i++) { if (i % 2 === 0) continue; result += i; } console.log(result);", options: ["'13'", "'024'", "'1234'", "'135'"], answer: 0, explanation: "跳过偶数（0,2,4），只拼接奇数（1,3）。" },
        { question: "30. 以下代码输出什么？ let i = 100; while (i < 5) { console.log(i); i++; }", options: ["100", "无输出", "报错", "死循环"], answer: 1, explanation: "条件 100 < 5 为 false，循环体不执行。" },
        { question: "31. 以下代码的输出是什么？ console.log(1); setTimeout(() => console.log(2), 0); console.log(3);", options: ["1 2 3", "1 3 2", "2 1 3", "报错"], answer: 1, explanation: "即使延迟 0ms，setTimeout 的回调也会在同步代码之后执行。" },
        { question: "32. 以下代码输出什么？ for (var i = 0; i < 3; i++) { } console.log(i);", options: ["2", "3", "undefined", "报错"], answer: 1, explanation: "var 没有块级作用域，循环结束后 i 为 3。" },
        { question: "33. 以下代码输出什么？ for (let i = 0; i < 3; i++) { } console.log(i);", options: ["2", "3", "undefined", "报错"], answer: 3, explanation: "let 有块级作用域，循环外访问 i 会报错。" },
        { question: "34. for 循环的三个表达式哪些可以省略？", options: ["都不能省略", "都可以省略", "只能省略第三个", "只能省略第一个"], answer: 1, explanation: "for 的三个表达式（初始化、条件、更新）都可以省略。" },
        { question: "35. 以下代码是什么循环？ for (;;) { }", options: ["不执行", "执行一次", "死循环", "报错"], answer: 2, explanation: "省略所有表达式的 for 循环是死循环。" },
        { question: "36. 以下代码输出什么？ let x = 5; let y = x > 3 ? '大' : '小'; console.log(y);", options: ["'大'", "'小'", "true", "undefined"], answer: 0, explanation: "三元运算符：5 > 3 为 true，返回 '大'。" },
        { question: "37. 以下代码输出什么？ let x = null ?? '默认'; console.log(x);", options: ["null", "'默认'", "undefined", "报错"], answer: 1, explanation: "?? 空值合并运算符，null 返回右侧默认值。" },
        { question: "38. 以下代码输出什么？ let x = 0 ?? '默认'; console.log(x);", options: ["0", "'默认'", "undefined", "报错"], answer: 0, explanation: "0 不是 null/undefined，?? 返回左侧。" },
        { question: "39. 以下代码输出什么？ let x = 0 || '默认'; console.log(x);", options: ["0", "'默认'", "undefined", "报错"], answer: 1, explanation: "0 是假值，|| 返回右侧。" },
        { question: "40. ?? 和 || 的区别是什么？", options: ["没有区别", "?? 只检查 null/undefined，|| 检查所有假值", "|| 只检查 null", "?? 检查所有假值"], answer: 1, explanation: "?? 只在左侧为 null 或 undefined 时返回右侧；|| 对所有假值返回右侧。" },
        { question: "41. 以下代码输出什么？ let x = undefined ?? null ?? '默认'; console.log(x);", options: ["undefined", "null", "'默认'", "报错"], answer: 2, explanation: "undefined 触发 ??，继续评估 null，也触发 ??，返回 '默认'。" },
        { question: "42. 以下代码输出什么？ let obj = { a: 1 }; console.log(obj?.b?.c);", options: ["undefined", "1", "null", "报错"], answer: 0, explanation: "?. 可选链，obj.b 为 undefined，不再继续访问，返回 undefined。" },
        { question: "43. 以下代码输出什么？ let obj = null; console.log(obj?.a);", options: ["undefined", "null", "报错", "0"], answer: 0, explanation: "可选链遇到 null 返回 undefined，不会报错。" },
        { question: "44. 以下代码输出什么？ console.log(1 < 2 < 3);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "1 < 2 为 true（1），然后 true(1) < 3 为 true。" },
        { question: "45. 以下代码输出什么？ console.log(3 > 2 > 1);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "3 > 2 为 true（1），然后 true(1) > 1 为 false。" },
        { question: "46. 以下代码输出什么？ let count = 0; for (let i = 0; i < 10; i++) { if (i % 3 === 0) count++; } console.log(count);", options: ["3", "4", "5", "2"], answer: 1, explanation: "0,3,6,9 能被 3 整除，共 4 个。" },
        { question: "47. 以下代码输出什么？ let s = ''; for (let i = 0; i < 3; i++) { s += i; } console.log(s);", options: ["'3'", "'012'", "'123'", "'0123'"], answer: 1, explanation: "依次拼接 0、1、2，结果是 '012'。" },
        { question: "48. 以下哪个不是循环语句？", options: ["for", "while", "switch", "do...while"], answer: 2, explanation: "switch 是选择语句，不是循环语句。" },
        { question: "49. 以下代码输出什么？ let arr = [1, 2, 3]; for (let i in arr) { console.log(i); }", options: ["1 2 3", "'0' '1' '2'", "'1' '2' '3'", "报错"], answer: 1, explanation: "for...in 遍历数组的索引（字符串类型）。" },
        { question: "50. 以下代码输出什么？ let arr = [1, 2, 3]; for (let v of arr) { console.log(v); }", options: ["1 2 3", "'0' '1' '2'", "'1' '2' '3'", "报错"], answer: 0, explanation: "for...of 遍历数组的值。" },
        { question: "51. for...in 遍历数组时，索引是什么类型？", options: ["number", "string", "symbol", "取决于数组"], answer: 1, explanation: "for...in 遍历的键名始终是字符串类型。" },
        { question: "52. 以下代码输出什么？ let x = 10; if (x > 5) { let y = 20; } console.log(y);", options: ["20", "undefined", "报错", "null"], answer: 2, explanation: "let 有块级作用域，y 在 if 块外不可访问。" },
        { question: "53. 以下代码输出什么？ let x = 10; if (x > 5) { var y = 20; } console.log(y);", options: ["20", "undefined", "报错", "null"], answer: 0, explanation: "var 没有块级作用域，y 在外部可访问。" },
        { question: "54. 以下代码输出什么？ for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100); }", options: ["0 1 2", "3 3 3", "2 2 2", "报错"], answer: 0, explanation: "let 有块级作用域，每次循环的 i 是独立的。" },
        { question: "55. 以下代码输出什么？ for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100); }", options: ["0 1 2", "3 3 3", "2 2 2", "报错"], answer: 1, explanation: "var 没有块级作用域，循环结束时 i 为 3，三个回调都输出 3。" },
        { question: "56. 以下代码输出什么？ let a = 1; let b = 2; let c = 3; console.log(a, b, c);", options: ["'1 2 3'", "'1,2,3'", "1 2 3", "报错"], answer: 2, explanation: "console.log 多个参数用空格分隔输出。" },
        { question: "57. 以下代码输出什么？ let x = 1; switch(x) { case 1: console.log('A'); case 2: console.log('B'); break; default: console.log('C'); }", options: ["'A'", "'A' 'B'", "'A' 'B' 'C'", "'B'"], answer: 1, explanation: "匹配 case 1 后没有 break，穿透到 case 2 的 break 停止。" },
        { question: "58. 以下代码输出什么？ let i = 0; while (true) { if (i++ >= 3) break; } console.log(i);", options: ["3", "4", "2", "报错"], answer: 1, explanation: "i++ 先比较再加，i 为 0,1,2 时条件为 false，i 为 3 时条件为 true，break，此时 i 已经变成 4。" },
        { question: "59. 以下代码输出什么？ let result = 1; for (let i = 1; i <= 5; i++) { result *= i; } console.log(result);", options: ["15", "120", "60", "720"], answer: 1, explanation: "1*2*3*4*5 = 120，这是 5 的阶乘。" },
        { question: "60. 以下代码输出什么？ for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j === 1) break; console.log(i, j); } }", options: ["输出 9 组", "输出 6 组", "输出 3 组", "输出 1 组"], answer: 2, explanation: "内层 break 只跳出内层循环，外层继续，每次内层只输出 j=0。" },
        { question: "61. 以下代码输出什么？ let x = 1; if (x === 1) { console.log('A'); } if (x === 1) { console.log('B'); }", options: ["'A'", "'A' 'B'", "'B'", "无输出"], answer: 1, explanation: "两个独立的 if 都为 true，都执行。" },
        { question: "62. 以下代码输出什么？ let x = 1; if (x === 1) { console.log('A'); } else if (x === 1) { console.log('B'); }", options: ["'A'", "'A' 'B'", "'B'", "无输出"], answer: 0, explanation: "else if 只在前面的条件不满足时才检查，x===1 已经匹配了第一个。" },
        { question: "63. 以下代码输出什么？ let nums = [3, 1, 4, 1, 5]; let max = nums[0]; for (let n of nums) { if (n > max) max = n; } console.log(max);", options: ["3", "4", "5", "1"], answer: 2, explanation: "遍历数组找最大值，5 是最大的。" },
        { question: "64. 以下代码输出什么？ let count = 0; for (let i = 1; i <= 100; i++) { if (i % 7 === 0) count++; } console.log(count);", options: ["14", "15", "13", "7"], answer: 0, explanation: "100 ÷ 7 = 14 余 2，所以有 14 个 7 的倍数。" },
        { question: "65. 以下代码输出什么？ let n = 5; let fact = 1; for (let i = 2; i <= n; i++) { fact *= i; } console.log(fact);", options: ["24", "60", "120", "720"], answer: 2, explanation: "5! = 120。" },
        { question: "66. 以下代码输出什么？ let fib = [0, 1]; for (let i = 2; i < 6; i++) { fib[i] = fib[i-1] + fib[i-2]; } console.log(fib);", options: ["[0,1,1,2,3,5]", "[0,1,2,3,4,5]", "[1,1,2,3,5,8]", "[0,1,1,2,3,4]"], answer: 0, explanation: "斐波那契数列：0,1,1,2,3,5。" },
        { question: "67. 以下代码输出什么？ for (let i = 0; i < 3; i++) { console.log('A'); for (let j = 0; j < 2; j++) { console.log('B'); } }", options: ["输出 'A' 3次, 'B' 6次", "输出 'A' 3次, 'B' 2次", "输出 'A' 2次, 'B' 3次", "报错"], answer: 0, explanation: "外层 3 次输出 'A'，每次内层 2 次输出 'B'，共 3+6=9 次。" },
        { question: "68. 以下代码输出什么？ let str = 'hello'; let reversed = ''; for (let i = str.length - 1; i >= 0; i--) { reversed += str[i]; } console.log(reversed);", options: ["'hello'", "'olleh'", "'h ello'", "报错"], answer: 1, explanation: "从后往前遍历字符串，得到反转的 'olleh'。" },
        { question: "69. 以下代码输出什么？ let x = 1; console.log(x === 1 ? 'A' : x === 2 ? 'B' : 'C');", options: ["'A'", "'B'", "'C'", "报错"], answer: 0, explanation: "x===1 为 true，返回 'A'。" },
        { question: "70. 以下代码输出什么？ for (let i = 0; i < 5; i++) { if (i === 2) continue; if (i === 4) break; console.log(i); }", options: ["0 1 3", "0 1 3 4", "0 1 2 3", "0 1 2 3 4"], answer: 0, explanation: "跳过 2，到 4 时退出，输出 0 1 3。" },
        { question: "71. 以下代码输出什么？ let arr = []; for (let i = 0; i < 3; i++) { arr.push(i * 2); } console.log(arr);", options: ["[0,2,4]", "[0,1,2]", "[2,4,6]", "[0,2,4,6]"], answer: 0, explanation: "0*2=0, 1*2=2, 2*2=4。" },
        { question: "72. 以下代码输出什么？ let a = [1,2,3]; let b = []; for (let x of a) { b.push(x * x); } console.log(b);", options: ["[1,4,9]", "[2,4,6]", "[1,2,3]", "[1,8,27]"], answer: 0, explanation: "1²=1, 2²=4, 3²=9。" },
        { question: "73. 以下代码输出什么？ let x = 0; for (let i = 0; i < 5; i++) { x += i; } console.log(x);", options: ["10", "15", "5", "0"], answer: 0, explanation: "0+1+2+3+4 = 10。" },
        { question: "74. 以下代码输出什么？ let i = 0; while (i < 5) { i++; if (i === 3) continue; console.log(i); }", options: ["1 2 4 5", "1 2 3 4 5", "1 2 4", "0 1 2 4 5"], answer: 0, explanation: "i 先加 1，i 为 3 时跳过输出。" },
        { question: "75. 以下代码输出什么？ let s = 0; let i = 1; while (i <= 100) { s += i; i++; } console.log(s);", options: ["5050", "5000", "5150", "100"], answer: 0, explanation: "1 到 100 的和为 5050。" },
        { question: "76. 以下代码输出什么？ let arr = [1,2,3,4,5]; let evens = []; for (let x of arr) { if (x % 2 === 0) evens.push(x); } console.log(evens);", options: ["[2,4]", "[1,3,5]", "[1,2,3,4,5]", "[0,2,4]"], answer: 0, explanation: "筛选偶数：2 和 4。" },
        { question: "77. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let sum = 0; for (let key in obj) { sum += obj[key]; } console.log(sum);", options: ["6", "'123'", "3", "报错"], answer: 0, explanation: "1+2+3 = 6。" },
        { question: "78. 以下代码输出什么？ for (let i = 0; i < 3; i++) { console.log(i); } console.log('done');", options: ["0 1 2 'done'", "'done' 0 1 2", "0 1 2 3 'done'", "报错"], answer: 0, explanation: "循环结束后执行 console.log('done')。" },
        { question: "79. 以下代码输出什么？ let x = 5; let msg = x > 10 ? '大' : x > 3 ? '中' : '小'; console.log(msg);", options: ["'大'", "'中'", "'小'", "报错"], answer: 1, explanation: "5 不大于 10，但大于 3，返回 '中'。" },
        { question: "80. 以下代码输出什么？ let arr = [3,1,4,1,5,9]; let min = arr[0]; for (let n of arr) { if (n < min) min = n; } console.log(min);", options: ["1", "3", "9", "0"], answer: 0, explanation: "遍历找最小值，1 是最小的。" },
        { question: "81. 以下代码输出什么？ let result = []; for (let i = 0; i < 3; i++) { result.push(() => i); } console.log(result[0]());", options: ["0", "3", "undefined", "报错"], answer: 1, explanation: "闭包引用的是同一个 i，循环结束后 i 为 3。" },
        { question: "82. 以下代码输出什么？ let result = []; for (let i = 0; i < 3; i++) { result.push(() => i); } console.log(result[0]());", options: ["0", "3", "undefined", "报错"], answer: 0, explanation: "let 有块级作用域，每次循环的 i 是独立的，result[0]() 返回 0。" },
        { question: "83. 以下代码输出什么？ let n = 10; let isPrime = true; for (let i = 2; i < n; i++) { if (n % i === 0) { isPrime = false; break; } } console.log(isPrime);", options: ["true", "false", "报错", "undefined"], answer: 1, explanation: "10 能被 2 整除，不是质数。" },
        { question: "84. 以下代码输出什么？ let n = 7; let isPrime = true; for (let i = 2; i < n; i++) { if (n % i === 0) { isPrime = false; break; } } console.log(isPrime);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "7 不能被 2-6 整除，是质数。" },
        { question: "85. 以下代码输出什么？ for (let i = 1; i <= 3; i++) { for (let j = 1; j <= 3; j++) { if (i === j) continue; console.log(i, j); } }", options: ["输出 6 组", "输出 9 组", "输出 3 组", "报错"], answer: 0, explanation: "跳过 i===j 的情况（3种），剩下 9-3=6 组。" },
        { question: "86. 以下代码输出什么？ let x = '5'; if (x === 5) { console.log('A'); } else if (x == 5) { console.log('B'); } else { console.log('C'); }", options: ["'A'", "'B'", "'C'", "无输出"], answer: 1, explanation: "=== 类型不同为 false，== 类型转换后相等为 true。" },
        { question: "87. 以下代码输出什么？ let arr = []; for (let i = 0; i < 5; i++) { if (i % 2 === 0) arr.push(i); } console.log(arr);", options: ["[0,2,4]", "[1,3]", "[0,1,2,3,4]", "[2,4]"], answer: 0, explanation: "偶数：0、2、4。" },
        { question: "88. 以下代码输出什么？ let text = ''; for (let i = 0; i < 3; i++) { text += '*'; console.log(text); }", options: ["输出 '*' '**' '***'", "输出 '***'", "输出 '*' 三次", "报错"], answer: 0, explanation: "每次循环多加一个 *。" },
        { question: "89. 以下代码输出什么？ let total = 0; for (let i = 1; i <= 10; i++) { if (i > 5) break; total += i; } console.log(total);", options: ["15", "55", "10", "21"], answer: 0, explanation: "i > 5 时退出，只累加了 1+2+3+4+5=15。" },
        { question: "90. 以下代码输出什么？ let x = 0; let y = 0; outer: while (x < 3) { x++; y = 0; while (y < 3) { y++; if (y === 2) break outer; } } console.log(x, y);", options: ["1 2", "1 3", "2 2", "3 3"], answer: 0, explanation: "标签 outer 跳出外层循环，x=1, y=2。" },
        { question: "91. 以下代码输出什么？ for (let i = 0; i < 3; i++) { console.log('外层'); for (let j = 0; j < 3; j++) { if (j === 1) break; console.log('内层'); } }", options: ["输出 '外层'3次 '内层'3次", "输出 '外层'3次 '内层'6次", "输出 '外层'1次 '内层'1次", "报错"], answer: 0, explanation: "外层 3 次，每次内层只执行 j=0 就 break。" },
        { question: "92. 以下代码输出什么？ let arr = [1, [2, 3], [4, 5]]; let flat = []; for (let item of arr) { if (Array.isArray(item)) { for (let sub of item) { flat.push(sub); } } else { flat.push(item); } } console.log(flat);", options: ["[1,2,3,4,5]", "[1,[2,3],[4,5]]", "[1,2,3]", "报错"], answer: 0, explanation: "手动展平一层嵌套数组。" },
        { question: "93. 以下代码输出什么？ for (var i = 0; i < 3; i++) { (function(j) { setTimeout(() => console.log(j), 0); })(i); }", options: ["0 1 2", "3 3 3", "2 2 2", "报错"], answer: 0, explanation: "IIFE 创建独立作用域，j 保存了每次的 i 值。" },
        { question: "94. 以下代码输出什么？ let found = false; let arr = [3, 7, 2, 8, 1]; for (let n of arr) { if (n === 2) { found = true; break; } } console.log(found);", options: ["true", "false", "2", "undefined"], answer: 0, explanation: "找到 2 后设置 found=true 并退出。" },
        { question: "95. 以下代码输出什么？ for (let i = 1; i <= 3; i++) { console.log(i); i++; }", options: ["1 2 3", "1 3", "1 2", "2 3"], answer: 1, explanation: "循环体内也 i++，每次迭代 i 增加 2。" },
        { question: "96. 以下代码输出什么？ let arr = [1,2,3,4,5]; let sum = 0; for (let i = 0; i < arr.length; i++) { sum += arr[i]; } console.log(sum / arr.length);", options: ["3", "15", "5", "2.5"], answer: 0, explanation: "1+2+3+4+5=15，15/5=3。" },
        { question: "97. 以下代码输出什么？ let a = 1; if (a > 0) { if (a > 2) { console.log('A'); } else { console.log('B'); } }", options: ["'A'", "'B'", "无输出", "报错"], answer: 1, explanation: "外层 a>0 为 true，内层 a>2 为 false，执行 else。" },
        { question: "98. 以下代码输出什么？ for (let i = 0; i < 3; i++) { console.log('A' + i); if (i === 1) continue; console.log('B' + i); }", options: ["A0 B0 A1 A2 B2", "A0 B0 A1 B1 A2 B2", "A0 A1 A2 B0 B1 B2", "报错"], answer: 0, explanation: "i=1 时 continue 跳过 B1。" },
        { question: "99. 以下代码输出什么？ let str = 'abcde'; let result = ''; for (let i = 0; i < str.length; i += 2) { result += str[i]; } console.log(result);", options: ["'ace'", "'abcde'", "'bd'", "'abc'"], answer: 0, explanation: "每隔一个字符取一个：a(0), c(2), e(4)。" },
        { question: "100. 以下代码输出什么？ let x; switch(typeof x) { case 'number': console.log('数字'); break; case 'string': console.log('字符串'); break; default: console.log('其他'); }", options: ["'数字'", "'字符串'", "'其他'", "报错"], answer: 2, explanation: "typeof undefined 返回 'undefined'，不匹配前两个 case，执行 default。" }
    ],
    5: [
        { question: "1. 以下哪个是正确的函数声明？", options: ["function myFunc() {}", "func myFunc() {}", "def myFunc() {}", "method myFunc() {}"], answer: 0, explanation: "JavaScript 使用 function 关键字声明函数。" },
        { question: "2. 以下代码输出什么？ function add(a, b) { return a + b; } console.log(add(3, 4));", options: ["7", "34", "undefined", "报错"], answer: 0, explanation: "函数返回 3 + 4 = 7。" },
        { question: "3. 以下代码输出什么？ function greet() { return 'Hello'; } console.log(greet());", options: ["'Hello'", "undefined", "null", "报错"], answer: 0, explanation: "函数返回 'Hello'。" },
        { question: "4. 以下代码输出什么？ function greet() { console.log('Hello'); } console.log(greet());", options: ["'Hello' 然后 undefined", "'Hello'", "undefined", "报错"], answer: 0, explanation: "函数没有 return 语句，返回 undefined。先打印 'Hello'，再打印 undefined。" },
        { question: "5. 以下哪个是箭头函数？", options: ["() => {}", "() -> {}", "function => {}", "() =>> {}"], answer: 0, explanation: "箭头函数使用 => 语法。" },
        { question: "6. 以下代码输出什么？ const add = (a, b) => a + b; console.log(add(3, 4));", options: ["7", "34", "undefined", "报错"], answer: 0, explanation: "箭头函数省略了 return 和大括号，直接返回 a + b。" },
        { question: "7. 以下代码输出什么？ const double = x => x * 2; console.log(double(5));", options: ["10", "5", "undefined", "报错"], answer: 0, explanation: "单参数箭头函数可以省略括号。" },
        { question: "8. 以下代码输出什么？ function test(a, b) { console.log(a, b); } test(1);", options: ["1 undefined", "1 null", "1 0", "报错"], answer: 0, explanation: "未传的参数默认为 undefined。" },
        { question: "9. 以下代码输出什么？ function test(a = 10, b = 20) { return a + b; } console.log(test());", options: ["30", "undefined", "NaN", "0"], answer: 0, explanation: "使用默认参数，a=10, b=20。" },
        { question: "10. 以下代码输出什么？ function test(a = 10, b = 20) { return a + b; } console.log(test(5));", options: ["25", "30", "NaN", "5"], answer: 0, explanation: "a=5（传入），b=20（默认），5+20=25。" },
        { question: "11. 以下代码输出什么？ function sum(...nums) { return nums.reduce((a, b) => a + b, 0); } console.log(sum(1, 2, 3));", options: ["6", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "...nums 收集所有参数为数组，1+2+3=6。" },
        { question: "12. 什么是 rest 参数？", options: ["用 ... 收集剩余参数为数组", "用 * 收集参数", "用 arguments 对象", "用 [] 包裹参数"], answer: 0, explanation: "...args 是 rest 参数语法，将剩余参数收集为数组。" },
        { question: "13. 以下代码输出什么？ function greet(name) { return `Hello, ${name}!`; } console.log(greet('张三'));", options: ["'Hello, 张三!'", "'Hello, name!'", "undefined", "报错"], answer: 0, explanation: "模板字符串 ${name} 被替换为实际值。" },
        { question: "14. 函数声明和函数表达式的区别是什么？", options: ["没有区别", "函数声明会提升，函数表达式不会", "函数表达式会提升", "函数声明不能有名字"], answer: 1, explanation: "函数声明会被提升到作用域顶部，函数表达式不会。" },
        { question: "15. 以下代码输出什么？ console.log(add(3, 4)); function add(a, b) { return a + b; }", options: ["7", "undefined", "报错", "null"], answer: 0, explanation: "函数声明会提升，所以在声明前可以调用。" },
        { question: "16. 以下代码输出什么？ console.log(add(3, 4)); const add = (a, b) => a + b;", options: ["7", "undefined", "报错", "null"], answer: 2, explanation: "箭头函数是函数表达式，不会提升，在声明前调用会报错。" },
        { question: "17. 什么是回调函数？", options: ["被作为参数传递的函数", "被调用两次的函数", "异步函数", "匿名函数"], answer: 0, explanation: "回调函数是被作为参数传递给另一个函数的函数。" },
        { question: "18. 以下代码输出什么？ function doSomething(callback) { callback(); } doSomething(() => console.log('Done'));", options: ["'Done'", "undefined", "报错", "无输出"], answer: 0, explanation: "callback 被调用，执行箭头函数，输出 'Done'。" },
        { question: "19. 以下代码输出什么？ [1,2,3].forEach(x => console.log(x * 2));", options: ["2 4 6", "[2,4,6]", "undefined", "报错"], answer: 0, explanation: "forEach 对每个元素执行回调，输出 2、4、6。" },
        { question: "20. 以下代码输出什么？ const result = [1,2,3].map(x => x * 2); console.log(result);", options: ["[2,4,6]", "[1,2,3]", "2 4 6", "undefined"], answer: 0, explanation: "map 返回新数组，每个元素乘以 2。" },
        { question: "21. 以下代码输出什么？ const result = [1,2,3,4].filter(x => x > 2); console.log(result);", options: ["[3,4]", "[1,2]", "[1,2,3,4]", "[true,true,false,false]"], answer: 0, explanation: "filter 筛选大于 2 的元素。" },
        { question: "22. 以下代码输出什么？ const result = [1,2,3,4].reduce((acc, cur) => acc + cur, 0); console.log(result);", options: ["10", "[1,2,3,4]", "undefined", "报错"], answer: 0, explanation: "reduce 累加：0+1+2+3+4=10。" },
        { question: "23. 以下代码输出什么？ const result = [1,2,3].find(x => x > 1); console.log(result);", options: ["2", "[2,3]", "1", "undefined"], answer: 0, explanation: "find 返回第一个满足条件的元素。" },
        { question: "24. 以下代码输出什么？ const result = [1,2,3].some(x => x > 2); console.log(result);", options: ["true", "false", "3", "undefined"], answer: 0, explanation: "some 检查是否有元素满足条件，3 > 2 为 true。" },
        { question: "25. 以下代码输出什么？ const result = [1,2,3].every(x => x > 0); console.log(result);", options: ["true", "false", "3", "undefined"], answer: 0, explanation: "every 检查是否所有元素都满足条件。" },
        { question: "26. 什么是闭包？", options: ["函数能够访问其外部作用域的变量", "函数内部定义的变量", "全局变量", "私有变量"], answer: 0, explanation: "闭包是指函数可以记住并访问其定义时的作用域，即使在该作用域外执行。" },
        { question: "27. 以下代码输出什么？ function outer() { let count = 0; return function() { return ++count; }; } const counter = outer(); console.log(counter()); console.log(counter());", options: ["1 2", "0 1", "1 1", "undefined undefined"], answer: 0, explanation: "闭包记住了 count 变量，每次调用递增。" },
        { question: "28. 以下代码输出什么？ function makeAdder(x) { return function(y) { return x + y; }; } const add5 = makeAdder(5); console.log(add5(3));", options: ["8", "5", "3", "undefined"], answer: 0, explanation: "闭包记住了 x=5，add5(3) 返回 5+3=8。" },
        { question: "29. 以下代码输出什么？ for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }", options: ["0 1 2", "3 3 3", "2 2 2", "报错"], answer: 1, explanation: "var 没有块级作用域，闭包引用同一个 i，循环结束后 i=3。" },
        { question: "30. 以下代码输出什么？ for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }", options: ["0 1 2", "3 3 3", "2 2 2", "报错"], answer: 0, explanation: "let 有块级作用域，每次循环的 i 是独立的。" },
        { question: "31. 以下代码输出什么？ let fns = []; for (let i = 0; i < 3; i++) { fns.push(() => i); } console.log(fns.map(f => f()));", options: ["[0,1,2]", "[3,3,3]", "[2,2,2]", "[0,1,2,3]"], answer: 0, explanation: "let 创建独立作用域，每个函数捕获不同的 i。" },
        { question: "32. 以下代码输出什么？ function counter() { let n = 0; return { increment() { return ++n; }, decrement() { return --n; } }; } const c = counter(); console.log(c.increment()); console.log(c.increment()); console.log(c.decrement());", options: ["1 2 1", "1 1 1", "0 1 0", "1 2 0"], answer: 0, explanation: "闭包共享同一个 n 变量。" },
        { question: "33. 以下代码输出什么？ const obj = { name: '张三', greet() { console.log(this.name); } }; obj.greet();", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "方法调用时 this 指向调用者 obj。" },
        { question: "34. 以下代码输出什么？ const obj = { name: '张三', greet: () => { console.log(this.name); } }; obj.greet();", options: ["'张三'", "undefined", "报错", "null"], answer: 1, explanation: "箭头函数没有自己的 this，this 指向外层作用域（全局），全局没有 name。" },
        { question: "35. 箭头函数和普通函数的 this 有什么区别？", options: ["没有区别", "箭头函数没有自己的 this，继承外层", "普通函数没有 this", "箭头函数的 this 始终指向 window"], answer: 1, explanation: "箭头函数不创建自己的 this，它继承外层作用域的 this。" },
        { question: "36. 以下代码输出什么？ function Person(name) { this.name = name; } const p = new Person('张三'); console.log(p.name);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "构造函数用 new 调用时，this 指向新创建的对象。" },
        { question: "37. new 关键字的作用是什么？", options: ["创建新对象并绑定 this", "声明新变量", "定义新函数", "导入模块"], answer: 0, explanation: "new 创建一个新对象，将 this 绑定到该对象，返回该对象。" },
        { question: "38. 以下代码输出什么？ function test() { console.log(this); } test();", options: ["window 对象", "undefined", "null", "报错"], answer: 0, explanation: "普通函数调用时，非严格模式下 this 指向 window。" },
        { question: "39. 以下代码输出什么？ 'use strict'; function test() { console.log(this); } test();", options: ["window 对象", "undefined", "null", "报错"], answer: 1, explanation: "严格模式下，普通函数调用时 this 为 undefined。" },
        { question: "40. call 和 apply 的区别是什么？", options: ["没有区别", "call 接收参数列表，apply 接收参数数组", "apply 接收参数列表，call 接收参数数组", "call 用于构造函数，apply 用于普通函数"], answer: 1, explanation: "call(a, b, c) 接收参数列表，apply(a, [b, c]) 接收参数数组。" },
        { question: "41. 以下代码输出什么？ function greet(greeting) { console.log(greeting + ', ' + this.name); } const obj = { name: '张三' }; greet.call(obj, 'Hello');", options: ["'Hello, 张三'", "'Hello, undefined'", "报错", "undefined"], answer: 0, explanation: "call 将 this 绑定到 obj。" },
        { question: "42. bind 的作用是什么？", options: ["创建一个新函数并绑定 this", "调用函数", "删除函数", "定义函数"], answer: 0, explanation: "bind 返回一个新函数，this 被永久绑定到指定对象。" },
        { question: "43. 以下代码输出什么？ const obj = { name: '张三' }; function greet() { console.log(this.name); } const bound = greet.bind(obj); bound();", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "bind 创建了 this 绑定到 obj 的新函数。" },
        { question: "44. 以下代码输出什么？ function sum(a, b, c) { return a + b + c; } const partial = sum.bind(null, 1, 2); console.log(partial(3));", options: ["6", "NaN", "1", "报错"], answer: 0, explanation: "bind 预设了前两个参数 a=1, b=2，partial(3) 传入 c=3，1+2+3=6。" },
        { question: "45. IIFE 是什么？", options: ["立即执行的函数表达式", "内部函数表达式", "索引函数", "异步函数"], answer: 0, explanation: "IIFE（Immediately Invoked Function Expression）是定义后立即执行的函数。" },
        { question: "46. 以下代码输出什么？ (function() { console.log('IIFE'); })();", options: ["'IIFE'", "undefined", "报错", "无输出"], answer: 0, explanation: "IIFE 立即执行。" },
        { question: "47. 以下代码输出什么？ const result = (function(x) { return x * x; })(5); console.log(result);", options: ["25", "5", "undefined", "报错"], answer: 0, explanation: "IIFE 接收参数 5 并返回 25。" },
        { question: "48. 什么是高阶函数？", options: ["接收函数作为参数或返回函数的函数", "执行速度快的函数", "嵌套层数多的函数", "异步函数"], answer: 0, explanation: "高阶函数是接收函数作为参数或返回函数的函数，如 map、filter、reduce。" },
        { question: "49. 以下代码输出什么？ function compose(f, g) { return x => f(g(x)); } const double = x => x * 2; const addOne = x => x + 1; const f = compose(double, addOne); console.log(f(3));", options: ["8", "7", "6", "9"], answer: 0, explanation: "f(3) = double(addOne(3)) = double(4) = 8。" },
        { question: "50. 以下代码输出什么？ function once(fn) { let called = false; return function(...args) { if (!called) { called = true; return fn(...args); } }; } const init = once(() => 'done'); console.log(init()); console.log(init());", options: ["'done' 'done'", "'done' undefined", "'done' null", "报错"], answer: 1, explanation: "第一次调用返回结果，之后返回 undefined（因为没有 return）。" },
        { question: "51. 以下代码输出什么？ const add = (a, b) => a + b; const curried = a => b => a + b; console.log(curried(3)(4));", options: ["7", "3", "4", "undefined"], answer: 0, explanation: "柯里化：curried(3) 返回 b => 3 + b，然后 (4) 返回 7。" },
        { question: "52. 什么是函数柯里化？", options: ["将多参数函数转为一系列单参数函数", "将函数转为箭头函数", "将函数绑定到对象", "将函数转为异步"], answer: 0, explanation: "柯里化是将 f(a, b, c) 转为 f(a)(b)(c) 的技术。" },
        { question: "53. 以下代码输出什么？ function memoize(fn) { const cache = {}; return function(x) { if (!(x in cache)) cache[x] = fn(x); return cache[x]; }; } const square = memoize(x => x * x); console.log(square(5)); console.log(square(5));", options: ["25 25", "25 50", "报错", "undefined"], answer: 0, explanation: "第一次计算并缓存，第二次直接返回缓存结果。" },
        { question: "54. arguments 对象是什么？", options: ["函数内可用的类数组对象，包含所有参数", "全局对象", "数组对象", "错误对象"], answer: 0, explanation: "arguments 是函数内可用的类数组对象，包含传入的所有参数。" },
        { question: "55. 以下代码输出什么？ function test() { console.log(arguments.length); } test(1, 2, 3);", options: ["3", "2", "undefined", "报错"], answer: 0, explanation: "arguments.length 返回传入参数的数量。" },
        { question: "56. 箭头函数有 arguments 对象吗？", options: ["有", "没有", "取决于参数", "只有在严格模式下有"], answer: 1, explanation: "箭头函数没有自己的 arguments 对象，可以使用 rest 参数代替。" },
        { question: "57. 以下代码输出什么？ const obj = { value: 42, getValue: function() { return this.value; } }; const fn = obj.getValue; console.log(fn());", options: ["42", "undefined", "报错", "null"], answer: 1, explanation: "将方法赋值给变量后调用，this 不再指向 obj。" },
        { question: "58. 以下代码输出什么？ const obj = { value: 42, getValue() { return this.value; } }; console.log(obj.getValue());", options: ["42", "undefined", "报错", "null"], answer: 0, explanation: "直接调用对象方法时 this 指向 obj。" },
        { question: "59. 以下代码输出什么？ function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); } console.log(typeof delay(100));", options: ['"object"', '"undefined"', '"function"', '"promise"'], answer: 0, explanation: "Promise 是对象，typeof 返回 'object'。" },
        { question: "60. 以下代码输出什么？ const arr = [3, 1, 4]; arr.sort(); console.log(arr);", options: ["[1,3,4]", "[1,4,3]", "[3,1,4]", "报错"], answer: 1, explanation: "无参 sort 按字符串排序，'1' < '3' < '4'。" },
        { question: "61. 以下代码输出什么？ const arr = [3, 1, 4]; arr.sort((a, b) => a - b); console.log(arr);", options: ["[1,3,4]", "[4,3,1]", "[3,1,4]", "报错"], answer: 0, explanation: "比较函数 a-b 实现数字升序排序。" },
        { question: "62. 以下代码输出什么？ const arr = [3, 1, 4]; arr.sort((a, b) => b - a); console.log(arr);", options: ["[1,3,4]", "[4,3,1]", "[3,1,4]", "报错"], answer: 1, explanation: "比较函数 b-a 实现数字降序排序。" },
        { question: "63. 以下代码输出什么？ function range(n) { return Array.from({length: n}, (_, i) => i); } console.log(range(5));", options: ["[0,1,2,3,4]", "[1,2,3,4,5]", "[0,1,2,3,4,5]", "报错"], answer: 0, explanation: "Array.from 创建长度为 5 的数组，用 map 填充索引。" },
        { question: "64. 以下代码输出什么？ const arr = [1, [2, [3, 4]]]; console.log(arr.flat(Infinity));", options: ["[1,2,3,4]", "[1,2,[3,4]]", "[1,[2,3,4]]", "报错"], answer: 0, explanation: "flat(Infinity) 完全展平嵌套数组。" },
        { question: "65. 以下代码输出什么？ const arr = [1, 2, 3]; const [a, ...rest] = arr; console.log(rest);", options: ["[2,3]", "[1,2,3]", "[1]", "undefined"], answer: 0, explanation: "...rest 收集剩余元素为数组。" },
        { question: "66. 以下代码输出什么？ const {name, ...others} = {name: '张三', age: 25, city: '北京'}; console.log(others);", options: ["{age:25, city:'北京'}", "{name:'张三'}", "undefined", "报错"], answer: 0, explanation: "解构剩余属性到 others 对象。" },
        { question: "67. 以下代码输出什么？ function fib(n) { if (n <= 1) return n; return fib(n - 1) + fib(n - 2); } console.log(fib(6));", options: ["8", "13", "5", "21"], answer: 0, explanation: "fib(6) = fib(5) + fib(4) = 5 + 3 = 8。" },
        { question: "68. 以下代码输出什么？ function factorial(n) { if (n <= 1) return 1; return n * factorial(n - 1); } console.log(factorial(5));", options: ["120", "60", "24", "720"], answer: 0, explanation: "5! = 5*4*3*2*1 = 120。" },
        { question: "69. 递归的两个必要条件是什么？", options: ["基本情况和递归情况", "输入和输出", "开始和结束", "条件和循环"], answer: 0, explanation: "递归需要基本情况（终止条件）和递归情况（自我调用）。" },
        { question: "70. 以下代码输出什么？ function countdown(n) { if (n <= 0) return; console.log(n); countdown(n - 1); } countdown(3);", options: ["3 2 1", "1 2 3", "3 2 1 0", "报错"], answer: 0, explanation: "递归倒数：3, 2, 1。" },
        { question: "71. 以下代码输出什么？ const greet = function hello() { console.log('hi'); }; greet(); hello();", options: ["'hi' 然后报错", "'hi' 'hi'", "报错", "'hi'"], answer: 0, explanation: "命名函数表达式的名字只能在函数内部访问，外部调用 hello() 会报错。" },
        { question: "72. 以下代码输出什么？ const obj = { x: 10, getX: function() { const inner = () => this.x; return inner(); } }; console.log(obj.getX());", options: ["10", "undefined", "报错", "null"], answer: 0, explanation: "箭头函数继承外层 this（即 obj），所以 this.x = 10。" },
        { question: "73. 以下代码输出什么？ function sum(a) { return function(b) { return a + b; }; } console.log(sum(3)(4));", options: ["7", "3", "4", "undefined"], answer: 0, explanation: "sum(3) 返回 b => 3+b，然后 (4) 返回 7。" },
        { question: "74. 以下代码输出什么？ const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x); const add1 = x => x + 1; const double = x => x * 2; console.log(pipe(add1, double)(3));", options: ["8", "7", "6", "9"], answer: 0, explanation: "pipe(add1, double)(3) = double(add1(3)) = double(4) = 8。" },
        { question: "75. 以下代码输出什么？ const add = (a, b) => a + b; const nums = [1, 2, 3, 4]; console.log(nums.reduce(add));", options: ["10", "[1,2,3,4]", "undefined", "报错"], answer: 0, explanation: "reduce 不提供初始值时，第一个元素作为初始值，然后累加其余元素。" },
        { question: "76. 以下代码输出什么？ function makeCounter() { let count = 0; return { get: () => count, inc: () => ++count }; } const c = makeCounter(); c.inc(); c.inc(); console.log(c.get());", options: ["2", "1", "0", "undefined"], answer: 0, explanation: "闭包中的 count 被 inc 两次，get 返回 2。" },
        { question: "77. 以下代码输出什么？ const fn = () => ({ x: 1 }); console.log(fn());", options: ["{x:1}", "undefined", "报错", "1"], answer: 0, explanation: "返回对象字面量需要用括号包裹，否则 {} 会被解析为函数体。" },
        { question: "78. 以下代码输出什么？ const fn = () => { x: 1 }; console.log(fn());", options: ["{x:1}", "undefined", "1", "报错"], answer: 1, explanation: "没有括号，{} 被解析为函数体，x: 1 是标签语句，没有 return。" },
        { question: "79. 以下代码输出什么？ const arr = [1, 2, 3]; const result = arr.map(x => x * 2).filter(x => x > 3); console.log(result);", options: ["[4,6]", "[2,4,6]", "[4]", "[6]"], answer: 0, explanation: "map 后 [2,4,6]，filter 大于 3 得 [4,6]。" },
        { question: "80. 以下代码输出什么？ const arr = [1, 2, 3, 4, 5]; const result = arr.filter(x => x % 2 !== 0).map(x => x * x); console.log(result);", options: ["[1,9,25]", "[1,4,9,16,25]", "[2,4,6,8,10]", "[4,16]"], answer: 0, explanation: "筛选奇数 [1,3,5]，然后平方 [1,9,25]。" },
        { question: "81. 以下代码输出什么？ function sum(...args) { return args.flat(Infinity).reduce((a, b) => a + b, 0); } console.log(sum(1, [2, 3], [[4]]));", options: ["10", "[1,2,3,4]", "报错", "1"], answer: 0, explanation: "flat(Infinity) 展平为 [1,2,3,4]，然后求和为 10。" },
        { question: "82. 以下代码输出什么？ const arr = [1, 2, 3]; console.log(arr.includes(2)); console.log(arr.includes(4));", options: ["true false", "false true", "true true", "报错"], answer: 0, explanation: "includes 检查数组是否包含指定元素。" },
        { question: "83. 以下代码输出什么？ const arr = [1, 2, 3, 4, 5]; const index = arr.findIndex(x => x > 3); console.log(index);", options: ["3", "4", "2", "-1"], answer: 0, explanation: "findIndex 返回第一个满足条件的元素的索引，4 的索引是 3。" },
        { question: "84. 以下代码输出什么？ const arr = [1, 2, 3]; arr.splice(1, 1); console.log(arr);", options: ["[1,3]", "[2]", "[1,2,3]", "[1,2]"], answer: 0, explanation: "splice(1,1) 从索引 1 开始删除 1 个元素。" },
        { question: "85. 以下代码输出什么？ const arr = [1, 2, 3]; arr.splice(1, 0, 'a'); console.log(arr);", options: ["[1,'a',2,3]", "[1,2,3,'a']", "['a',1,2,3]", "[1,'a',3]"], answer: 0, explanation: "splice(1,0,'a') 在索引 1 处插入 'a'，不删除。" },
        { question: "86. 以下代码输出什么？ const arr = [1, 2, 3]; const sliced = arr.slice(1, 2); console.log(sliced);", options: ["[2]", "[2,3]", "[1,2]", "[1]"], answer: 0, explanation: "slice(1,2) 提取索引 1 到 2（不含）的元素。" },
        { question: "87. 以下代码输出什么？ const arr1 = [1, 2]; const arr2 = [3, 4]; const merged = [...arr1, ...arr2]; console.log(merged);", options: ["[1,2,3,4]", "[[1,2],[3,4]]", "[1,2]", "[3,4]"], answer: 0, explanation: "展开运算符合并数组。" },
        { question: "88. 以下代码输出什么？ const arr = [3, 1, 4, 1, 5]; const unique = [...new Set(arr)]; console.log(unique);", options: ["[3,1,4,5]", "[3,1,4,1,5]", "[1,3,4,5]", "报错"], answer: 0, explanation: "Set 去重，然后展开为数组。" },
        { question: "89. 以下代码输出什么？ const matrix = [[1,2],[3,4]]; const flat = matrix.reduce((acc, row) => acc.concat(row), []); console.log(flat);", options: ["[1,2,3,4]", "[[1,2],[3,4]]", "[1,3,2,4]", "报错"], answer: 0, explanation: "reduce + concat 展平一层。" },
        { question: "90. 以下代码输出什么？ const arr = [1, 2, 3, 4, 5]; const result = arr.reduce((acc, cur) => { if (cur % 2 === 0) acc.evens.push(cur); else acc.odds.push(cur); return acc; }, { evens: [], odds: [] }); console.log(result);", options: ["{evens:[2,4], odds:[1,3,5]}", "[2,4]", "[1,3,5]", "报错"], answer: 0, explanation: "reduce 分组：偶数和奇数。" },
        { question: "91. 以下代码输出什么？ const obj = { a: 1, b: 2 }; const entries = Object.entries(obj); const doubled = entries.map(([k, v]) => [k, v * 2]); console.log(Object.fromEntries(doubled));", options: ["{a:2, b:4}", "{a:1, b:2}", "[['a',2],['b',4]]", "报错"], answer: 0, explanation: "转为 entries，值翻倍，再转回对象。" },
        { question: "92. 以下代码输出什么？ const arr = [Promise.resolve(1), Promise.resolve(2)]; Promise.all(arr).then(console.log);", options: ["[1,2]", "1 2", "[Promise, Promise]", "报错"], answer: 0, explanation: "Promise.all 等待所有 Promise 完成，返回结果数组。" },
        { question: "93. 以下代码输出什么？ async function getData() { return 42; } getData().then(console.log);", options: ["42", "Promise {42}", "undefined", "报错"], answer: 0, explanation: "async 函数返回 Promise，.then 获取值。" },
        { question: "94. 以下代码输出什么？ const arr = [1, 2, 3]; const [first, second] = arr; console.log(first, second);", options: ["1 2", "1 2 3", "[1,2]", "undefined"], answer: 0, explanation: "数组解构，按顺序赋值。" },
        { question: "95. 以下代码输出什么？ const arr = [1, 2, 3]; const [, , third] = arr; console.log(third);", options: ["3", "1", "undefined", "[3]"], answer: 0, explanation: "跳过前两个元素，解构第三个。" },
        { question: "96. 以下代码输出什么？ const [a, b, ...rest] = [1, 2, 3, 4, 5]; console.log(rest);", options: ["[3,4,5]", "[1,2,3,4,5]", "[4,5]", "undefined"], answer: 0, explanation: "...rest 收集剩余元素。" },
        { question: "97. 以下代码输出什么？ const arr = [1, 2, 3]; arr.length = 0; console.log(arr);", options: ["[]", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "设置 length 为 0 会清空数组。" },
        { question: "98. 以下代码输出什么？ const arr = [1, 2, 3]; delete arr[1]; console.log(arr); console.log(arr.length);", options: ["[1,undefined,3] 3", "[1,3] 2", "[1,undefined,3] 2", "报错"], answer: 0, explanation: "delete 删除元素但不改变长度，留下空位。" },
        { question: "99. 以下代码输出什么？ const arr = [1, 2, 3]; arr[10] = 10; console.log(arr.length);", options: ["11", "4", "10", "3"], answer: 0, explanation: "设置索引 10 的值，length 变为 11。" },
        { question: "100. 以下代码输出什么？ const fn = Function('a', 'b', 'return a + b'); console.log(fn(3, 4));", options: ["7", "'34'", "undefined", "报错"], answer: 0, explanation: "Function 构造函数创建函数，不推荐使用（安全问题）。" }
    ],
    6: [
        { question: "1. 以下哪个创建数组的方式是正确的？", options: ["let arr = []", "let arr = {}", "let arr = ()", "let arr = <>"], answer: 0, explanation: "数组用 [] 创建，对象用 {} 创建。" },
        { question: "2. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.length);", options: ["2", "3", "4", "undefined"], answer: 1, explanation: "数组有 3 个元素，length 为 3。" },
        { question: "3. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr[0]);", options: ["1", "2", "3", "undefined"], answer: 0, explanation: "数组索引从 0 开始。" },
        { question: "4. 以下代码输出什么？ let arr = [1, 2, 3]; arr.push(4); console.log(arr);", options: ["[1,2,3,4]", "[4,1,2,3]", "[1,2,3]", "报错"], answer: 0, explanation: "push 在数组末尾添加元素。" },
        { question: "5. 以下代码输出什么？ let arr = [1, 2, 3]; arr.pop(); console.log(arr);", options: ["[1,2]", "[2,3]", "[1,2,3]", "报错"], answer: 0, explanation: "pop 移除数组最后一个元素。" },
        { question: "6. 以下代码输出什么？ let arr = [1, 2, 3]; arr.unshift(0); console.log(arr);", options: ["[0,1,2,3]", "[1,2,3,0]", "[0,1,2]", "报错"], answer: 0, explanation: "unshift 在数组开头添加元素。" },
        { question: "7. 以下代码输出什么？ let arr = [1, 2, 3]; arr.shift(); console.log(arr);", options: ["[2,3]", "[1,2]", "[1,2,3]", "报错"], answer: 0, explanation: "shift 移除数组第一个元素。" },
        { question: "8. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let sub = arr.slice(1, 3); console.log(sub);", options: ["[2,3]", "[1,2,3]", "[2,3,4]", "[1,2]"], answer: 0, explanation: "slice(1,3) 提取索引 1 到 3（不含）的元素。" },
        { question: "9. 以下代码输出什么？ let arr = [1, 2, 3]; arr.splice(1, 1); console.log(arr);", options: ["[1,3]", "[2]", "[1,2,3]", "[1,2]"], answer: 0, explanation: "splice(1,1) 从索引 1 开始删除 1 个元素。" },
        { question: "10. 以下代码输出什么？ let arr = [1, 2, 3]; arr.splice(1, 0, 'a'); console.log(arr);", options: ["[1,'a',2,3]", "[1,2,3,'a']", "['a',1,2,3]", "[1,'a',3]"], answer: 0, explanation: "splice(1,0,'a') 在索引 1 处插入，不删除。" },
        { question: "11. 以下代码输出什么？ let arr = [1, 2, 3]; let found = arr.indexOf(2); console.log(found);", options: ["1", "2", "0", "-1"], answer: 0, explanation: "indexOf 返回元素的索引，2 的索引是 1。" },
        { question: "12. 以下代码输出什么？ let arr = [1, 2, 3]; let found = arr.indexOf(5); console.log(found);", options: ["-1", "undefined", "null", "0"], answer: 0, explanation: "找不到返回 -1。" },
        { question: "13. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.includes(2));", options: ["true", "false", "1", "-1"], answer: 0, explanation: "includes 检查是否包含元素。" },
        { question: "14. 以下代码输出什么？ let arr = [1, 2, 3]; arr.reverse(); console.log(arr);", options: ["[3,2,1]", "[1,2,3]", "[2,1,3]", "报错"], answer: 0, explanation: "reverse 反转数组。" },
        { question: "15. 以下代码输出什么？ let arr = [3, 1, 4, 1, 5]; arr.sort(); console.log(arr);", options: ["[1,1,3,4,5]", "[1,3,4,1,5]", "[5,4,3,1,1]", "报错"], answer: 0, explanation: "sort() 默认按字符串排序，但数字排序碰巧正确。" },
        { question: "16. 以下代码输出什么？ let arr = [1, 2, 3]; let joined = arr.join('-'); console.log(joined);", options: ["'1-2-3'", "'1,2,3'", "'123'", "[1,2,3]"], answer: 0, explanation: "join('-') 用连字符连接。" },
        { question: "17. 以下代码输出什么？ let arr = [1, 2, 3]; let str = arr.toString(); console.log(str);", options: ["'1,2,3'", "'[1,2,3]'", "'123'", "报错"], answer: 0, explanation: "toString 用逗号连接元素。" },
        { question: "18. 以下代码输出什么？ let arr = [1, 2, 3]; arr.forEach(x => console.log(x * 2));", options: ["2 4 6", "[2,4,6]", "undefined", "报错"], answer: 0, explanation: "forEach 遍历数组，对每个元素执行回调。" },
        { question: "19. 以下代码输出什么？ let arr = [1, 2, 3]; let result = arr.map(x => x * 2); console.log(result);", options: ["[2,4,6]", "[1,2,3]", "2 4 6", "undefined"], answer: 0, explanation: "map 返回新数组，每个元素乘以 2。" },
        { question: "20. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let result = arr.filter(x => x > 3); console.log(result);", options: ["[4,5]", "[1,2,3]", "[1,2,3,4,5]", "[3,4,5]"], answer: 0, explanation: "filter 筛选大于 3 的元素。" },
        { question: "21. 以下代码输出什么？ let arr = [1, 2, 3, 4]; let sum = arr.reduce((acc, cur) => acc + cur, 0); console.log(sum);", options: ["10", "[1,2,3,4]", "4", "undefined"], answer: 0, explanation: "reduce 累加：0+1+2+3+4=10。" },
        { question: "22. 以下代码输出什么？ let arr = [1, 2, 3]; let found = arr.find(x => x > 1); console.log(found);", options: ["2", "[2,3]", "1", "undefined"], answer: 0, explanation: "find 返回第一个满足条件的元素。" },
        { question: "23. 以下代码输出什么？ let arr = [1, 2, 3]; let idx = arr.findIndex(x => x > 1); console.log(idx);", options: ["1", "2", "0", "-1"], answer: 0, explanation: "findIndex 返回第一个满足条件的索引。" },
        { question: "24. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.some(x => x > 2));", options: ["true", "false", "3", "undefined"], answer: 0, explanation: "some 检查是否有元素满足条件。" },
        { question: "25. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.every(x => x > 0));", options: ["true", "false", "3", "undefined"], answer: 0, explanation: "every 检查是否所有元素都满足条件。" },
        { question: "26. 以下代码输出什么？ let arr = [1, 2, 3]; let copy = arr.concat(); console.log(copy === arr);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "concat 创建新数组，引用不同。" },
        { question: "27. 以下代码输出什么？ let arr = [1, 2, 3]; let copy = [...arr]; console.log(copy === arr);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "展开运算符创建新数组。" },
        { question: "28. 以下代码输出什么？ let arr = [1, 2, 3]; let copy = arr.slice(); console.log(copy === arr);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "slice() 无参创建副本。" },
        { question: "29. 以下代码输出什么？ let arr = [[1, 2], [3, 4]]; let flat = arr.flat(); console.log(flat);", options: ["[1,2,3,4]", "[[1,2],[3,4]]", "[1,2]", "报错"], answer: 0, explanation: "flat() 展平一层嵌套。" },
        { question: "30. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.at(0)); console.log(arr.at(-1));", options: ["1 3", "1 undefined", "undefined 3", "报错"], answer: 0, explanation: "at() 支持负索引，-1 是最后一个。" },
        { question: "31. 以下代码输出什么？ let arr = [1, 2, 3]; arr.fill(0); console.log(arr);", options: ["[0,0,0]", "[1,2,3]", "[0,2,3]", "报错"], answer: 0, explanation: "fill(0) 用 0 填充整个数组。" },
        { question: "32. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; arr.fill(0, 1, 3); console.log(arr);", options: ["[1,0,0,4,5]", "[0,0,0,4,5]", "[1,0,0,0,5]", "[1,2,3,4,5]"], answer: 0, explanation: "fill(0,1,3) 将索引 1 到 3（不含）填充为 0。" },
        { question: "33. 以下代码输出什么？ let arr = [1, 2, 3]; let flat = arr.flatMap(x => [x, x * 2]); console.log(flat);", options: ["[1,2,2,4,3,6]", "[[1,2],[2,4],[3,6]]", "[1,2,3]", "[2,4,6]"], answer: 0, explanation: "flatMap 先 map 再 flat，展开一层。" },
        { question: "34. 以下代码输出什么？ let arr = [3, 1, 4, 1, 5]; let unique = [...new Set(arr)]; console.log(unique);", options: ["[3,1,4,5]", "[3,1,4,1,5]", "[1,3,4,5]", "报错"], answer: 0, explanation: "Set 去重后展开为数组。" },
        { question: "35. 以下代码输出什么？ let arr = [1, 2, 3]; let [a, b, c] = arr; console.log(a, b, c);", options: ["1 2 3", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "数组解构赋值。" },
        { question: "36. 以下代码输出什么？ let arr = [1, 2, 3]; let [first, ...rest] = arr; console.log(rest);", options: ["[2,3]", "[1,2,3]", "[1]", "undefined"], answer: 0, explanation: "...rest 收集剩余元素。" },
        { question: "37. 以下代码输出什么？ let arr = [1, 2, 3]; let [, , third] = arr; console.log(third);", options: ["3", "1", "undefined", "[3]"], answer: 0, explanation: "跳过前两个元素。" },
        { question: "38. 以下代码输出什么？ let arr = [1, 2, 3]; let [a = 10, b = 20, c = 30, d = 40] = arr; console.log(d);", options: ["40", "undefined", "3", "报错"], answer: 0, explanation: "数组长度不够时使用默认值。" },
        { question: "39. Array.isArray([]) 返回什么？", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "Array.isArray 判断是否为数组。" },
        { question: "40. 以下代码输出什么？ console.log(Array.isArray({}));", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "空对象不是数组。" },
        { question: "41. 以下代码输出什么？ console.log(Array.isArray('hello'));", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "字符串不是数组。" },
        { question: "42. 以下代码输出什么？ let arr = Array.from('hello'); console.log(arr);", options: ["['h','e','l','l','o']", "['hello']", "[undefined]", "报错"], answer: 0, explanation: "Array.from 将可迭代对象转为数组。" },
        { question: "43. 以下代码输出什么？ let arr = Array.from({length: 5}, (_, i) => i); console.log(arr);", options: ["[0,1,2,3,4]", "[1,2,3,4,5]", "[undefined x 5]", "报错"], answer: 0, explanation: "创建长度为 5 的数组，用 map 填充。" },
        { question: "44. 以下代码输出什么？ let arr = Array.of(1, 2, 3); console.log(arr);", options: ["[1,2,3]", "[[1,2,3]]", "[1]", "报错"], answer: 0, explanation: "Array.of 将参数转为数组。" },
        { question: "45. 以下代码输出什么？ let arr = [1, 2, 3]; let max = Math.max(...arr); console.log(max);", options: ["3", "NaN", "[1,2,3]", "报错"], answer: 0, explanation: "展开运算符将数组展开为参数。" },
        { question: "46. 以下代码输出什么？ let arr1 = [1, 2]; let arr2 = [3, 4]; let merged = arr1.concat(arr2); console.log(merged);", options: ["[1,2,3,4]", "[[1,2],[3,4]]", "[1,2]", "[3,4]"], answer: 0, explanation: "concat 合并数组。" },
        { question: "47. 以下代码输出什么？ let arr = [1, 2, 3]; arr.push(4, 5); console.log(arr);", options: ["[1,2,3,4,5]", "[1,2,3,[4,5]]", "[1,2,3,4]", "报错"], answer: 0, explanation: "push 可以一次添加多个元素。" },
        { question: "48. 以下代码输出什么？ let arr = [1, 2, 3]; let removed = arr.splice(1, 1); console.log(removed); console.log(arr);", options: ["[2] [1,3]", "[1,3] [2]", "[2] [1,2,3]", "报错"], answer: 0, explanation: "splice 返回被删除的元素数组。" },
        { question: "49. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; arr.splice(2, 2, 'a', 'b'); console.log(arr);", options: ["[1,2,'a','b',5]", "['a','b',1,2,5]", "[1,2,3,4,5,'a','b']", "报错"], answer: 0, explanation: "splice 替换：删除索引 2-3，插入 'a','b'。" },
        { question: "50. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.join());", options: ["'1,2,3'", "'123'", "'1-2-3'", "[1,2,3]"], answer: 0, explanation: "join() 默认用逗号连接。" },
        { question: "51. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.join(''));", options: ["'123'", "'1,2,3'", "'1 2 3'", "[1,2,3]"], answer: 0, explanation: "join('') 无分隔符连接。" },
        { question: "52. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.indexOf(2, 2));", options: ["-1", "1", "2", "undefined"], answer: 0, explanation: "从索引 2 开始搜索，2 不在该位置之后，返回 -1。" },
        { question: "53. 以下代码输出什么？ let arr = [1, 2, 3, 2, 1]; console.log(arr.lastIndexOf(2));", options: ["3", "1", "2", "-1"], answer: 0, explanation: "lastIndexOf 从后往前找，最后一个 2 的索引是 3。" },
        { question: "54. 以下代码输出什么？ let arr = [1, 2, 3]; arr.copyWithin(0, 2); console.log(arr);", options: ["[3,2,3]", "[1,2,3]", "[3,3,3]", "报错"], answer: 0, explanation: "copyWithin(0,2) 将索引 2 开始的元素复制到索引 0。" },
        { question: "55. 以下代码输出什么？ let arr = [1, 2, 3, 4]; let entries = arr.entries(); console.log([...entries]);", options: ["[[0,1],[1,2],[2,3],[3,4]]", "[1,2,3,4]", "['0:1','1:2','2:3','3:4']", "报错"], answer: 0, explanation: "entries 返回索引-值对的迭代器。" },
        { question: "56. 以下代码输出什么？ let arr = [1, 2, 3]; let keys = arr.keys(); console.log([...keys]);", options: ["[0,1,2]", "[1,2,3]", "['0','1','2']", "报错"], answer: 0, explanation: "keys 返回索引的迭代器。" },
        { question: "57. 以下代码输出什么？ let arr = [1, 2, 3]; let values = arr.values(); console.log([...values]);", options: ["[1,2,3]", "[0,1,2]", "['1','2','3']", "报错"], answer: 0, explanation: "values 返回值的迭代器。" },
        { question: "58. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.toString());", options: ["'1,2,3'", "'[1,2,3]'", "'123'", "报错"], answer: 0, explanation: "toString 用逗号连接。" },
        { question: "59. 以下代码输出什么？ let arr = []; console.log(arr.length);", options: ["0", "undefined", "null", "报错"], answer: 0, explanation: "空数组长度为 0。" },
        { question: "60. 以下代码输出什么？ let arr = [1, 2, 3]; arr.length = 5; console.log(arr);", options: ["[1,2,3,undefined,undefined]", "[1,2,3]", "报错", "[1,2,3,0,0]"], answer: 0, explanation: "增加 length 会用 undefined 填充。" },
        { question: "61. 以下代码输出什么？ let arr = [1, 2, 3]; arr.length = 1; console.log(arr);", options: ["[1]", "[1,2,3]", "报错", "[undefined]"], answer: 0, explanation: "减小 length 会截断数组。" },
        { question: "62. 以下代码输出什么？ let arr = [1, 2, 3]; arr[5] = 6; console.log(arr); console.log(arr.length);", options: ["[1,2,3,undefined,undefined,6] 6", "[1,2,3,6] 4", "[1,2,3,0,0,6] 6", "报错"], answer: 0, explanation: "跳过索引会创建空位，length 变为 6。" },
        { question: "63. 以下代码输出什么？ let arr = [1, 2, 3]; for (let x of arr) console.log(x);", options: ["1 2 3", "'0' '1' '2'", "undefined", "报错"], answer: 0, explanation: "for...of 遍历值。" },
        { question: "64. 以下代码输出什么？ let arr = [1, 2, 3]; for (let i in arr) console.log(i);", options: ["'0' '1' '2'", "1 2 3", "undefined", "报错"], answer: 0, explanation: "for...in 遍历索引（字符串）。" },
        { question: "65. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.map(x => x * x));", options: ["[1,4,9]", "[2,4,6]", "[1,2,3]", "undefined"], answer: 0, explanation: "map 返回每个元素的平方。" },
        { question: "66. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let result = arr.filter(x => x % 2 === 0); console.log(result);", options: ["[2,4]", "[1,3,5]", "[1,2,3,4,5]", "[0,2,4]"], answer: 0, explanation: "筛选偶数。" },
        { question: "67. 以下代码输出什么？ let arr = [1, 2, 3]; let sum = arr.reduce((a, b) => a + b); console.log(sum);", options: ["6", "3", "[1,2,3]", "undefined"], answer: 0, explanation: "不提供初始值，第一个元素作为初始值。" },
        { question: "68. 以下代码输出什么？ let arr = []; let sum = arr.reduce((a, b) => a + b, 0); console.log(sum);", options: ["0", "undefined", "报错", "null"], answer: 0, explanation: "空数组使用初始值 0。" },
        { question: "69. 以下代码输出什么？ let arr = [1, 2, 3]; let max = arr.reduce((a, b) => a > b ? a : b); console.log(max);", options: ["3", "1", "6", "undefined"], answer: 0, explanation: "reduce 求最大值。" },
        { question: "70. 以下代码输出什么？ let arr = ['a', 'b', 'a', 'c', 'b']; let counts = arr.reduce((acc, cur) => { acc[cur] = (acc[cur] || 0) + 1; return acc; }, {}); console.log(counts);", options: ["{a:2,b:2,c:1}", "{a:'2',b:'2',c:'1'}", "[2,2,1]", "报错"], answer: 0, explanation: "reduce 统计每个元素出现次数。" },
        { question: "71. 以下代码输出什么？ let arr = [1, [2, [3]]]; console.log(arr.flat(Infinity));", options: ["[1,2,3]", "[1,[2,3]]", "[1,2,[3]]", "报错"], answer: 0, explanation: "flat(Infinity) 完全展平。" },
        { question: "72. 以下代码输出什么？ let arr = [1, 2, 3]; let result = arr.flatMap(x => [x, x * 2]); console.log(result);", options: ["[1,2,2,4,3,6]", "[[1,2],[2,4],[3,6]]", "[1,2,3]", "[2,4,6]"], answer: 0, explanation: "flatMap 先 map 再 flat 一层。" },
        { question: "73. 以下代码输出什么？ let arr = [1, 2, 3]; arr.forEach((x, i) => console.log(i, x));", options: ["0 1  1 2  2 3", "1 2 3", "[0,1,2]", "报错"], answer: 0, explanation: "forEach 回调可接收索引和值。" },
        { question: "74. 以下代码输出什么？ let arr = [1, 2, 3]; let result = arr.map((x, i) => x + i); console.log(result);", options: ["[1,3,5]", "[1,2,3]", "[0,1,2]", "[2,4,6]"], answer: 0, explanation: "1+0=1, 2+1=3, 3+2=5。" },
        { question: "75. 以下代码输出什么？ let arr = [1, 2, 3, 4]; let result = arr.reduce((acc, cur, i) => { acc.push(cur + i); return acc; }, []); console.log(result);", options: ["[1,3,5,7]", "[1,2,3,4]", "[0,1,2,3]", "[2,4,6,8]"], answer: 0, explanation: "1+0=1, 2+1=3, 3+2=5, 4+3=7。" },
        { question: "76. 以下代码输出什么？ let arr = [1, 2, 3]; let result = arr.find(x => x > 2); console.log(result);", options: ["3", "2", "[3]", "undefined"], answer: 0, explanation: "find 返回第一个大于 2 的元素。" },
        { question: "77. 以下代码输出什么？ let arr = [1, 2, 3]; let result = arr.find(x => x > 5); console.log(result);", options: ["undefined", "null", "false", "-1"], answer: 0, explanation: "找不到返回 undefined。" },
        { question: "78. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.findIndex(x => x === 2));", options: ["1", "2", "0", "-1"], answer: 0, explanation: "2 的索引是 1。" },
        { question: "79. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.findIndex(x => x === 5));", options: ["-1", "undefined", "null", "0"], answer: 0, explanation: "找不到返回 -1。" },
        { question: "80. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.every(x => x > 0)); console.log(arr.every(x => x > 1));", options: ["true false", "true true", "false false", "报错"], answer: 0, explanation: "所有元素 > 0 为 true，不是所有元素 > 1。" },
        { question: "81. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.some(x => x > 2)); console.log(arr.some(x => x > 5));", options: ["true false", "true true", "false false", "报错"], answer: 0, explanation: "有元素 > 2 为 true，没有元素 > 5。" },
        { question: "82. 以下代码输出什么？ let arr = [3, 1, 4]; arr.sort((a, b) => a - b); console.log(arr);", options: ["[1,3,4]", "[4,3,1]", "[3,1,4]", "报错"], answer: 0, explanation: "数字升序排序。" },
        { question: "83. 以下代码输出什么？ let arr = ['banana', 'apple', 'cherry']; arr.sort(); console.log(arr);", options: ["['apple','banana','cherry']", "['banana','apple','cherry']", "['cherry','banana','apple']", "报错"], answer: 0, explanation: "字符串按字母顺序排序。" },
        { question: "84. 以下代码输出什么？ let arr = [1, 2, 3]; let reversed = arr.slice().reverse(); console.log(reversed); console.log(arr);", options: ["[3,2,1] [1,2,3]", "[3,2,1] [3,2,1]", "[1,2,3] [3,2,1]", "报错"], answer: 0, explanation: "slice() 创建副本再反转，原数组不变。" },
        { question: "85. 以下代码输出什么？ let arr = [1, 2, 3]; let arr2 = arr; arr2.push(4); console.log(arr);", options: ["[1,2,3,4]", "[1,2,3]", "报错", "undefined"], answer: 0, explanation: "赋值是引用传递，arr2 和 arr 指向同一数组。" },
        { question: "86. 以下代码输出什么？ console.log([1, 2] + [3, 4]);", options: ["'1,23,4'", "[1,2,3,4]", "'1,2,3,4'", "NaN"], answer: 0, explanation: "数组转为字符串后拼接：'1,2' + '3,4' = '1,23,4'。" },
        { question: "87. 以下代码输出什么？ console.log([1, 2] == [1, 2]);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "数组是引用类型，比较的是引用，不是内容。" },
        { question: "88. 以下代码输出什么？ console.log(JSON.stringify([1, 2]) === JSON.stringify([1, 2]));", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "字符串比较内容相同。" },
        { question: "89. 以下代码输出什么？ let arr = new Array(3); console.log(arr); console.log(arr.length);", options: ["[undefined x 3] 3", "[3] 1", "[] 0", "报错"], answer: 0, explanation: "new Array(3) 创建长度为 3 的空数组。" },
        { question: "90. 以下代码输出什么？ let arr = new Array(1, 2, 3); console.log(arr);", options: ["[1,2,3]", "[[1,2,3]]", "[3]", "报错"], answer: 0, explanation: "多个参数时直接作为数组元素。" },
        { question: "91. 以下代码输出什么？ let arr = [1, 2, 3]; let sum = 0; arr.forEach(x => { sum += x; }); console.log(sum);", options: ["6", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "forEach 累加。" },
        { question: "92. 以下代码输出什么？ let arr = [1, 2, 3]; let result = arr.map(String); console.log(result);", options: ["['1','2','3']", "[1,2,3]", "['123']", "报错"], answer: 0, explanation: "map 用 String 函数将每个元素转为字符串。" },
        { question: "93. 以下代码输出什么？ let arr = ['1', '2', '3']; let result = arr.map(Number); console.log(result);", options: ["[1,2,3]", "['1','2','3']", "[NaN,NaN,NaN]", "报错"], answer: 0, explanation: "map 用 Number 函数将每个元素转为数字。" },
        { question: "94. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let result = arr.filter(x => x % 2 !== 0).map(x => x * x); console.log(result);", options: ["[1,9,25]", "[1,4,9,16,25]", "[2,4,6,8,10]", "[4,16]"], answer: 0, explanation: "筛选奇数 [1,3,5]，平方 [1,9,25]。" },
        { question: "95. 以下代码输出什么？ let arr = [1, 2, 3]; arr.splice(1, 1, 'a', 'b'); console.log(arr);", options: ["[1,'a','b',3]", "[1,'a','b',2,3]", "[1,2,'a','b',3]", "报错"], answer: 0, explanation: "删除索引 1 的元素，插入 'a' 和 'b'。" },
        { question: "96. 以下代码输出什么？ let arr = [1, 2, 3]; let copy = JSON.parse(JSON.stringify(arr)); console.log(copy === arr);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "深拷贝创建新数组。" },
        { question: "97. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr[4]);", options: ["undefined", "null", "0", "报错"], answer: 0, explanation: "超出索引返回 undefined。" },
        { question: "98. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr[-1]);", options: ["undefined", "3", "报错", "null"], answer: 0, explanation: "负索引不会从末尾取，返回 undefined。用 at(-1) 可以。" },
        { question: "99. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr.at(-1));", options: ["3", "1", "undefined", "报错"], answer: 0, explanation: "at() 支持负索引，-1 是最后一个元素。" },
        { question: "100. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let [a, , b, , c] = arr; console.log(a, b, c);", options: ["1 3 5", "1 2 3", "undefined", "报错"], answer: 0, explanation: "解构时跳过某些元素。" }
    ],
    7: [
        { question: "1. 以下哪个创建对象的方式是正确的？", options: ["let obj = {}", "let obj = []", "let obj = ()", "let obj = <>"], answer: 0, explanation: "对象用 {} 创建。" },
        { question: "2. 以下代码输出什么？ let obj = {name: '张三', age: 25}; console.log(obj.name);", options: ["'张三'", "25", "undefined", "报错"], answer: 0, explanation: "用点号访问对象属性。" },
        { question: "3. 以下代码输出什么？ let obj = {name: '张三'}; console.log(obj['name']);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "用方括号访问属性。" },
        { question: "4. 以下代码输出什么？ let obj = {}; obj.name = '张三'; console.log(obj.name);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "动态添加属性。" },
        { question: "5. 以下代码输出什么？ let obj = {name: '张三', age: 25}; delete obj.age; console.log(obj);", options: ["{name:'张三'}", "{name:'张三',age:25}", "报错", "{age:25}"], answer: 0, explanation: "delete 删除属性。" },
        { question: "6. 以下代码输出什么？ let obj = {name: '张三'}; console.log('name' in obj);", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "in 运算符检查属性是否存在。" },
        { question: "7. 以下代码输出什么？ let obj = {name: '张三'}; console.log(obj.hasOwnProperty('name'));", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "hasOwnProperty 检查自身属性。" },
        { question: "8. 以下代码输出什么？ let obj = {a: 1, b: 2}; for (let key in obj) { console.log(key); }", options: ["'a' 'b'", "1 2", "'a:1' 'b:2'", "报错"], answer: 0, explanation: "for...in 遍历键名。" },
        { question: "9. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log(Object.keys(obj));", options: ["['a','b']", "[1,2]", "['a:1','b:2']", "报错"], answer: 0, explanation: "Object.keys 返回键名数组。" },
        { question: "10. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log(Object.values(obj));", options: ["[1,2]", "['a','b']", "['a:1','b:2']", "报错"], answer: 0, explanation: "Object.values 返回值数组。" },
        { question: "11. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log(Object.entries(obj));", options: ["[['a',1],['b',2]]", "{a:1,b:2}", "['a','b']", "[1,2]"], answer: 0, explanation: "Object.entries 返回键值对数组。" },
        { question: "12. 以下代码输出什么？ let obj = {a: 1, b: 2}; let copy = Object.assign({}, obj); console.log(copy === obj);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "Object.assign 创建浅拷贝。" },
        { question: "13. 以下代码输出什么？ let obj = {a: 1, b: 2}; let copy = {...obj}; console.log(copy === obj);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "展开运算符创建浅拷贝。" },
        { question: "14. JSON.stringify 的作用是什么？", options: ["将对象转为 JSON 字符串", "将 JSON 字符串转为对象", "创建新对象", "删除对象属性"], answer: 0, explanation: "JSON.stringify 将 JavaScript 值转为 JSON 字符串。" },
        { question: "15. 以下代码输出什么？ let json = '{\"name\":\"张三\"}'; let obj = JSON.parse(json); console.log(obj.name);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "JSON.parse 将 JSON 字符串转为对象。" },
        { question: "16. 以下代码输出什么？ let obj = {name: '张三', age: 25}; let json = JSON.stringify(obj); console.log(json);", options: ["'{\"name\":\"张三\",\"age\":25}'", "{name:'张三',age:25}", "报错", "undefined"], answer: 0, explanation: "JSON.stringify 输出 JSON 格式字符串。" },
        { question: "17. 以下代码输出什么？ let obj = {name: '张三', age: 25}; let {name, age} = obj; console.log(name);", options: ["'张三'", "25", "undefined", "报错"], answer: 0, explanation: "对象解构赋值。" },
        { question: "18. 以下代码输出什么？ let obj = {name: '张三', age: 25}; let {name: myName} = obj; console.log(myName);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "解构并重命名。" },
        { question: "19. 以下代码输出什么？ let obj = {name: '张三'}; let {name, age = 18} = obj; console.log(age);", options: ["18", "undefined", "null", "报错"], answer: 0, explanation: "解构时设置默认值。" },
        { question: "20. 以下代码输出什么？ let {a, b, ...rest} = {a: 1, b: 2, c: 3, d: 4}; console.log(rest);", options: ["{c:3,d:4}", "{a:1,b:2}", "[3,4]", "报错"], answer: 0, explanation: "...rest 收集剩余属性。" },
        { question: "21. 以下代码输出什么？ let obj = {a: 1}; let obj2 = {b: 2}; let merged = {...obj, ...obj2}; console.log(merged);", options: ["{a:1,b:2}", "{a:1}", "{b:2}", "报错"], answer: 0, explanation: "展开运算符合并对象。" },
        { question: "22. 以下代码输出什么？ let obj = {a: 1, b: 2}; let merged = {...obj, b: 3}; console.log(merged);", options: ["{a:1,b:3}", "{a:1,b:2}", "{a:1,b:2,b:3}", "报错"], answer: 0, explanation: "后面的属性覆盖前面的。" },
        { question: "23. Object.freeze 的作用是什么？", options: ["冻结对象，不能修改", "删除对象", "复制对象", "合并对象"], answer: 0, explanation: "Object.freeze 冻结对象，使其不可修改。" },
        { question: "24. 以下代码输出什么？ let obj = Object.freeze({a: 1}); obj.a = 2; console.log(obj.a);", options: ["1", "2", "undefined", "报错"], answer: 0, explanation: "冻结后修改无效（严格模式下会报错）。" },
        { question: "25. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log(Object.keys(obj).length);", options: ["2", "1", "undefined", "报错"], answer: 0, explanation: "Object.keys 获取键数组，length 获取长度。" },
        { question: "26. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let result = {}; for (let key in obj) { result[key] = obj[key] * 2; } console.log(result);", options: ["{a:2,b:4,c:6}", "{a:1,b:2,c:3}", "[2,4,6]", "报错"], answer: 0, explanation: "遍历对象并修改值。" },
        { question: "27. 以下代码输出什么？ let obj = {a: 1, b: 2}; let result = Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v * 2])); console.log(result);", options: ["{a:2,b:4}", "{a:1,b:2}", "[['a',2],['b',4]]", "报错"], answer: 0, explanation: "转为 entries，修改值，再转回对象。" },
        { question: "28. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log(Object.entries(obj).map(([k, v]) => k + ':' + v).join(', '));", options: ["'a:1, b:2'", "'{a:1,b:2}'", "'a,b'", "报错"], answer: 0, explanation: "手动格式化对象。" },
        { question: "29. 以下代码输出什么？ let person = {name: '张三', address: {city: '北京'}}; let {address: {city}} = person; console.log(city);", options: ["'北京'", "undefined", "报错", "null"], answer: 0, explanation: "嵌套解构。" },
        { question: "30. 以下代码输出什么？ let obj = {a: 1, b: 2}; let obj2 = Object.assign({}, obj, {c: 3}); console.log(obj2);", options: ["{a:1,b:2,c:3}", "{a:1,b:2}", "{c:3}", "报错"], answer: 0, explanation: "Object.assign 合并多个源对象。" },
        { question: "31. 以下代码输出什么？ let obj = {a: 1, b: 2}; Object.defineProperty(obj, 'c', {value: 3, writable: false}); console.log(obj.c); obj.c = 4; console.log(obj.c);", options: ["3 3", "3 4", "undefined", "报错"], answer: 0, explanation: "writable: false 使属性不可写。" },
        { question: "32. 以下代码输出什么？ let arr = [1, 2, 3]; let obj = {...arr}; console.log(obj);", options: ["{'0':1,'1':2,'2':3}", "{1,2,3}", "[1,2,3]", "报错"], answer: 0, explanation: "展开数组到对象，索引成为键。" },
        { question: "33. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let {a, ...rest} = obj; console.log(rest);", options: ["{b:2,c:3}", "{a:1}", "[2,3]", "报错"], answer: 0, explanation: "解构剩余属性。" },
        { question: "34. 以下代码输出什么？ let obj1 = {a: 1}; let obj2 = {a: 1}; console.log(obj1 === obj2);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "对象比较的是引用，不是内容。" },
        { question: "35. 以下代码输出什么？ let obj1 = {a: {b: 1}}; let obj2 = {...obj1}; obj2.a.b = 2; console.log(obj1.a.b);", options: ["2", "1", "undefined", "报错"], answer: 0, explanation: "展开运算符是浅拷贝，嵌套对象仍是引用。" },
        { question: "36. 深拷贝和浅拷贝的区别是什么？", options: ["深拷贝复制所有层级，浅拷贝只复制第一层", "没有区别", "浅拷贝更快但不安全", "深拷贝只用于数组"], answer: 0, explanation: "深拷贝递归复制所有嵌套层级，浅拷贝只复制第一层。" },
        { question: "37. 以下代码输出什么？ let obj = {a: 1, b: 2}; let json = JSON.stringify(obj); let copy = JSON.parse(json); copy.a = 10; console.log(obj.a);", options: ["1", "10", "undefined", "报错"], answer: 0, explanation: "JSON 序列化/反序列化是深拷贝，修改 copy 不影响原对象。" },
        { question: "38. 以下代码输出什么？ let obj = {a: 1}; obj.b = obj; console.log(JSON.stringify(obj));", options: ["报错（循环引用）", "{a:1,b:{a:1,...}}", "{a:1}", "undefined"], answer: 0, explanation: "JSON.stringify 不能处理循环引用。" },
        { question: "39. 以下代码输出什么？ let obj = {a: 1, b: undefined, c: null}; console.log(JSON.stringify(obj));", options: ["'{\"a\":1,\"c\":null}'", "'{\"a\":1,\"b\":undefined,\"c\":null}'", "'{a:1,c:null}'", "报错"], answer: 0, explanation: "JSON.stringify 忽略 undefined 值的属性。" },
        { question: "40. 以下代码输出什么？ let obj = {a: 1, b: 2}; let keys = Object.keys(obj); let values = Object.values(obj); console.log(keys.length === values.length);", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "键和值数量相同。" },
        { question: "41. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let result = Object.entries(obj).filter(([k, v]) => v > 1); console.log(Object.fromEntries(result));", options: ["{b:2,c:3}", "{a:1}", "[['b',2],['c',3]]", "报错"], answer: 0, explanation: "过滤 entries 后转回对象。" },
        { question: "42. 以下代码输出什么？ let obj = {a: 1}; let handler = {get(target, prop) { return prop in target ? target[prop] : 0; }}; let proxy = new Proxy(obj, handler); console.log(proxy.a); console.log(proxy.b);", options: ["1 0", "1 undefined", "undefined", "报错"], answer: 0, explanation: "Proxy 拦截属性访问，不存在时返回 0。" },
        { question: "43. 以下代码输出什么？ let obj = {}; Object.defineProperty(obj, 'hidden', {value: 42, enumerable: false}); console.log(Object.keys(obj)); console.log(obj.hidden);", options: ["[] 42", "['hidden'] 42", "[] undefined", "报错"], answer: 0, explanation: "enumerable: false 使属性不可枚举，keys 不会列出。" },
        { question: "44. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log(Object.getOwnPropertyNames(obj));", options: ["['a','b']", "[1,2]", "['a:1','b:2']", "报错"], answer: 0, explanation: "getOwnPropertyNames 返回所有自身属性名。" },
        { question: "45. 以下代码输出什么？ let obj = Object.create({a: 1}); console.log(obj.a); console.log(obj.hasOwnProperty('a'));", options: ["1 false", "1 true", "undefined false", "报错"], answer: 0, explanation: "Object.create 创建的对象，a 是原型属性，不是自身属性。" },
        { question: "46. 以下代码输出什么？ let obj = {a: 1, b: 2}; let {a: x = 10, b: y = 20, c: z = 30} = obj; console.log(x, y, z);", options: ["1 2 30", "10 20 30", "1 2 undefined", "报错"], answer: 0, explanation: "解构并设置默认值，已有值不用默认。" },
        { question: "47. 以下代码输出什么？ function greet({name, age}) { console.log(name, age); } greet({name: '张三', age: 25});", options: ["'张三' 25", "undefined undefined", "报错", "null"], answer: 0, explanation: "函数参数解构。" },
        { question: "48. 以下代码输出什么？ let obj = {a: 1, b: 2}; for (let [key, value] of Object.entries(obj)) { console.log(key, value); }", options: ["'a' 1  'b' 2", "'a' 'b'", "1 2", "报错"], answer: 0, explanation: "用 for...of 遍历 entries。" },
        { question: "49. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let sum = Object.values(obj).reduce((a, b) => a + b, 0); console.log(sum);", options: ["6", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "Object.values 获取值数组，reduce 求和。" },
        { question: "50. 以下代码输出什么？ let map = new Map(); map.set('a', 1); map.set('b', 2); console.log(map.get('a'));", options: ["1", "2", "undefined", "报错"], answer: 0, explanation: "Map 用 set/get 操作。" },
        { question: "51. Map 和普通对象的区别是什么？", options: ["Map 的键可以是任何类型，对象的键只能是字符串/Symbol", "没有区别", "Map 更快", "对象更灵活"], answer: 0, explanation: "Map 支持任何类型的键，包括对象、函数等。" },
        { question: "52. 以下代码输出什么？ let set = new Set([1, 2, 2, 3, 3]); console.log(set.size);", options: ["3", "5", "2", "报错"], answer: 0, explanation: "Set 自动去重，只有 3 个唯一值。" },
        { question: "53. 以下代码输出什么？ let set = new Set([1, 2, 3]); set.add(2); console.log(set.size);", options: ["3", "4", "2", "报错"], answer: 0, explanation: "添加重复值无效。" },
        { question: "54. 以下代码输出什么？ let obj = {a: 1}; let weakMap = new WeakMap(); weakMap.set(obj, 'hello'); console.log(weakMap.get(obj));", options: ["'hello'", "undefined", "报错", "null"], answer: 0, explanation: "WeakMap 以对象为键。" },
        { question: "55. WeakMap 和 Map 的区别是什么？", options: ["WeakMap 的键必须是对象，且是弱引用", "没有区别", "WeakMap 更快", "Map 的键必须是对象"], answer: 0, explanation: "WeakMap 键必须是对象，弱引用意味着键可被垃圾回收。" },
        { question: "56. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log('c' in obj); console.log(obj.c);", options: ["false undefined", "true undefined", "false null", "报错"], answer: 0, explanation: "不存在的属性返回 undefined，in 返回 false。" },
        { question: "57. 以下代码输出什么？ let obj = {a: 1}; obj.a = 2; obj.b = 3; console.log(obj);", options: ["{a:2,b:3}", "{a:1,b:3}", "{a:1}", "报错"], answer: 0, explanation: "修改和添加属性。" },
        { question: "58. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; delete obj.b; console.log(Object.keys(obj));", options: ["['a','c']", "['a','b','c']", "['b']", "报错"], answer: 0, explanation: "delete 删除属性 b。" },
        { question: "59. 以下代码输出什么？ let obj = {a: 1}; console.log(Object.getOwnPropertyDescriptor(obj, 'a'));", options: ["{value:1, writable:true, enumerable:true, configurable:true}", "{value:1}", "1", "报错"], answer: 0, explanation: "返回属性描述符对象。" },
        { question: "60. 以下代码输出什么？ let obj = {}; Object.defineProperty(obj, 'x', {get() { return 42; }}); console.log(obj.x);", options: ["42", "undefined", "报错", "null"], answer: 0, explanation: "定义 getter。" },
        { question: "61. 以下代码输出什么？ let obj = {get name() { return '张三'; }}; console.log(obj.name);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "对象字面量中定义 getter。" },
        { question: "62. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(typeof arr); console.log(Array.isArray(arr));", options: ["'object' true", "'array' true", "'object' false", "报错"], answer: 0, explanation: "typeof 数组返回 'object'，Array.isArray 判断是否为数组。" },
        { question: "63. 以下代码输出什么？ let obj = {a: 1, b: {c: 2}}; let deep = JSON.parse(JSON.stringify(obj)); deep.b.c = 99; console.log(obj.b.c);", options: ["2", "99", "undefined", "报错"], answer: 0, explanation: "JSON 深拷贝，修改不影响原对象。" },
        { question: "64. 以下代码输出什么？ let obj = {a: 1}; let symbol = Symbol('key'); obj[symbol] = 'secret'; console.log(obj[symbol]);", options: ["'secret'", "undefined", "报错", "null"], answer: 0, explanation: "Symbol 作为属性键。" },
        { question: "65. 以下代码输出什么？ let obj = {a: 1, [Symbol.iterator]: function*() { yield 1; yield 2; }}; console.log([...obj]);", options: ["[1,2]", "[undefined,undefined]", "报错", "[]"], answer: 0, explanation: "对象可定义 Symbol.iterator 变为可迭代。" },
        { question: "66. 以下代码输出什么？ let obj = {a: 1, b: 2}; let str = JSON.stringify(obj, null, 2); console.log(str);", options: ["美化输出的 JSON", "压缩的 JSON", "报错", "undefined"], answer: 0, explanation: "第三个参数 2 表示缩进空格数。" },
        { question: "67. 以下代码输出什么？ let obj = {a: 1}; let json = JSON.stringify(obj, ['a']); console.log(json);", options: ["'{\"a\":1}'", "'{}'", "报错", "undefined"], answer: 0, explanation: "第二个参数可以是过滤数组。" },
        { question: "68. 以下代码输出什么？ let obj = {a: 1, b: 2}; let json = JSON.stringify(obj, (key, value) => { if (key === 'b') return undefined; return value; }); console.log(json);", options: ["'{\"a\":1}'", "'{\"a\":1,\"b\":2}'", "'{}'", "报错"], answer: 0, explanation: "replacer 函数返回 undefined 会排除该属性。" },
        { question: "69. 以下代码输出什么？ let date = new Date(); let json = JSON.stringify(date); console.log(json);", options: ["ISO 格式日期字符串", "Date 对象", "时间戳", "报错"], answer: 0, explanation: "Date 的 toJSON 返回 ISO 格式字符串。" },
        { question: "70. 以下代码输出什么？ let obj = {a: 1, b: 2}; Object.preventExtensions(obj); obj.c = 3; console.log(obj.c);", options: ["undefined", "3", "报错", "null"], answer: 0, explanation: "preventExtensions 阻止添加新属性。" },
        { question: "71. 以下代码输出什么？ let obj = {a: 1}; Object.seal(obj); delete obj.a; console.log(obj.a);", options: ["1", "undefined", "报错", "null"], answer: 0, explanation: "seal 阻止添加和删除属性。" },
        { question: "72. Object.freeze、Object.seal、Object.preventExtensions 的区别是什么？", options: ["freeze 完全不可变，seal 不能增删但可改，preventExtensions 不能增", "没有区别", "freeze 最宽松", "preventExtensions 最严格"], answer: 0, explanation: "freeze 最严格：不能增删改；seal：不能增删但可改；preventExtensions：不能增。" },
        { question: "73. 以下代码输出什么？ let obj = {a: 1}; console.log(Object.isFrozen(obj)); Object.freeze(obj); console.log(Object.isFrozen(obj));", options: ["false true", "true true", "false false", "报错"], answer: 0, explanation: "冻结前后检查。" },
        { question: "74. 以下代码输出什么？ let obj = {a: 1}; let handler = {set(target, prop, value) { if (typeof value !== 'number') throw new TypeError('必须是数字'); target[prop] = value; }}; let proxy = new Proxy(obj, handler); proxy.a = 2; console.log(proxy.a);", options: ["2", "1", "报错", "undefined"], answer: 0, explanation: "Proxy set 拦截成功设置。" },
        { question: "75. 以下代码输出什么？ let target = {}; let handler = {get: () => 42}; let proxy = new Proxy(target, handler); console.log(proxy.anything);", options: ["42", "undefined", "报错", "null"], answer: 0, explanation: "Proxy get 拦截所有属性访问。" },
        { question: "76. 以下代码输出什么？ let obj = {a: 1, b: 2}; let result = {}; for (let key of Object.keys(obj)) { result[key] = obj[key] + 1; } console.log(result);", options: ["{a:2,b:3}", "{a:1,b:2}", "[2,3]", "报错"], answer: 0, explanation: "用 for...of 遍历 keys 并修改。" },
        { question: "77. 以下代码输出什么？ let obj = {x: 10, y: 20}; let {x: a, y: b} = obj; console.log(a + b);", options: ["30", "'1020'", "undefined", "报错"], answer: 0, explanation: "解构后相加。" },
        { question: "78. 以下代码输出什么？ function fn({a = 1, b = 2} = {}) { return a + b; } console.log(fn());", options: ["3", "undefined", "报错", "0"], answer: 0, explanation: "默认参数和解构结合。" },
        { question: "79. 以下代码输出什么？ let obj = {a: 1, b: 2}; let copy = Object.assign(Object.create(Object.getPrototypeOf(obj)), obj); console.log(copy);", options: ["{a:1,b:2}", "报错", "undefined", "{}"], answer: 0, explanation: "Object.assign 保留原型的拷贝。" },
        { question: "80. 以下代码输出什么？ let obj = {a: 1}; console.log(Object.getPrototypeOf(obj) === Object.prototype);", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "普通对象的原型是 Object.prototype。" },
        { question: "81. 以下代码输出什么？ let arr = [1, 2, 3]; let obj = Object.fromEntries(arr.entries()); console.log(obj);", options: ["{'0':1,'1':2,'2':3}", "{1,2,3}", "[1,2,3]", "报错"], answer: 0, explanation: "数组 entries 转为对象。" },
        { question: "82. 以下代码输出什么？ let map = new Map([['a', 1], ['b', 2]]); let obj = Object.fromEntries(map); console.log(obj);", options: ["{a:1,b:2}", "Map{'a':1,'b':2}", "报错", "undefined"], answer: 0, explanation: "Map 转为对象。" },
        { question: "83. 以下代码输出什么？ let obj = {a: 1, b: 2}; let map = new Map(Object.entries(obj)); console.log(map.get('a'));", options: ["1", "undefined", "报错", "null"], answer: 0, explanation: "对象转为 Map。" },
        { question: "84. 以下代码输出什么？ let obj = {a: 1}; let sym = Symbol('test'); obj[sym] = 'hello'; console.log(Object.keys(obj));", options: ["['a']", "['a','test']", "['a',sym]", "报错"], answer: 0, explanation: "Symbol 键不会出现在 Object.keys 中。" },
        { question: "85. 以下代码输出什么？ let obj = {a: 1}; let sym = Symbol('test'); obj[sym] = 'hello'; console.log(Object.getOwnPropertySymbols(obj));", options: ["[sym]", "['test']", "[]", "报错"], answer: 0, explanation: "getOwnPropertySymbols 返回 Symbol 属性。" },
        { question: "86. 以下代码输出什么？ let obj = {a: 1}; console.log(Reflect.ownKeys(obj));", options: ["['a']", "[1]", "[]", "报错"], answer: 0, explanation: "Reflect.ownKeys 返回所有自身属性键。" },
        { question: "87. 以下代码输出什么？ class Person { constructor(name) { this.name = name; } } let p = new Person('张三'); console.log(p.name);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "class 构造函数初始化属性。" },
        { question: "88. 以下代码输出什么？ class Person { constructor(name) { this.name = name; } greet() { return `Hi, ${this.name}`; } } let p = new Person('张三'); console.log(p.greet());", options: ["'Hi, 张三'", "'Hi, undefined'", "报错", "undefined"], answer: 0, explanation: "class 方法通过 this 访问属性。" },
        { question: "89. 以下代码输出什么？ class Animal { constructor(name) { this.name = name; } } class Dog extends Animal { bark() { return 'Woof!'; } } let d = new Dog('Buddy'); console.log(d.name, d.bark());", options: ["'Buddy' 'Woof!'", "undefined 'Woof!'", "报错", "'Buddy' undefined"], answer: 0, explanation: "继承父类属性和方法。" },
        { question: "90. 以下代码输出什么？ class Counter { #count = 0; increment() { this.#count++; } get value() { return this.#count; } } let c = new Counter(); c.increment(); c.increment(); console.log(c.value);", options: ["2", "1", "0", "报错"], answer: 0, explanation: "私有属性 #count 通过 getter 访问。" },
        { question: "91. 以下代码输出什么？ class MathUtil { static add(a, b) { return a + b; } } console.log(MathUtil.add(3, 4));", options: ["7", "undefined", "报错", "null"], answer: 0, explanation: "static 方法通过类名调用。" },
        { question: "92. 以下代码输出什么？ let obj = {a: 1, b: 2}; console.log('a' in obj); console.log('toString' in obj);", options: ["true true", "true false", "false true", "报错"], answer: 0, explanation: "in 检查原型链上的属性。" },
        { question: "93. 以下代码输出什么？ let obj = {a: 1}; console.log(obj.hasOwnProperty('a')); console.log(obj.hasOwnProperty('toString'));", options: ["true false", "true true", "false false", "报错"], answer: 0, explanation: "hasOwnProperty 只检查自身属性。" },
        { question: "94. 以下代码输出什么？ let obj = {a: 1, b: 2}; let {a, b, c = 3} = obj; console.log(a, b, c);", options: ["1 2 3", "1 2 undefined", "undefined undefined 3", "报错"], answer: 0, explanation: "解构带默认值。" },
        { question: "95. 以下代码输出什么？ let obj = {a: 1}; let arr = Object.entries(obj); console.log(arr);", options: ["[['a',1]]", "[{a:1}]", "['a']", "[1]"], answer: 0, explanation: "entries 返回 [key, value] 数组。" },
        { question: "96. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let sum = 0; for (let value of Object.values(obj)) { sum += value; } console.log(sum);", options: ["6", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "遍历 values 求和。" },
        { question: "97. 以下代码输出什么？ let obj = {a: 1}; obj[Symbol.toPrimitive] = function(hint) { return hint === 'number' ? 42 : 'hello'; }; console.log(obj + '');", options: ["'hello'", "'42'", "报错", "undefined"], answer: 0, explanation: "Symbol.toPrimitive 控制类型转换，hint 为 'default' 时返回 'hello'。" },
        { question: "98. 以下代码输出什么？ let obj = {a: 1}; console.log(JSON.stringify(obj, null, '  '));", options: ["美化输出", "压缩输出", "报错", "undefined"], answer: 0, explanation: "第三个参数可以是字符串缩进。" },
        { question: "99. 以下代码输出什么？ let json = '[1,2,3]'; let arr = JSON.parse(json); console.log(Array.isArray(arr));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "JSON.parse 解析数组。" },
        { question: "100. 以下代码输出什么？ let json = 'true'; let val = JSON.parse(json); console.log(typeof val);", options: ["'boolean'", "'string'", "'object'", "报错"], answer: 0, explanation: "JSON.parse 解析布尔值。" }
    ],
    8: [
        { question: "1. 以下代码输出什么？ let name = '张三'; console.log(`Hello, ${name}!`);", options: ["'Hello, 张三!'", "'Hello, ${name}!'", "'Hello, name!'", "报错"], answer: 0, explanation: "模板字符串用 ${} 插入变量。" },
        { question: "2. 模板字符串用什么字符包裹？", options: ["反引号 `", "单引号 '", "双引号 \"", "括号 ()"], answer: 0, explanation: "模板字符串使用反引号 `` 包裹。" },
        { question: "3. 以下代码输出什么？ let a = 1; let b = 2; console.log(`${a} + ${b} = ${a + b}`);", options: ["'1 + 2 = 3'", "'a + b = 3'", "'1 + 2 = a + b'", "报错"], answer: 0, explanation: "模板字符串中可以写表达式。" },
        { question: "4. 以下代码输出什么？ let arr = [1, 2, 3]; let [a, b, c] = arr; console.log(a, b, c);", options: ["1 2 3", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "数组解构赋值。" },
        { question: "5. 以下代码输出什么？ let obj = {x: 10, y: 20}; let {x, y} = obj; console.log(x, y);", options: ["10 20", "undefined undefined", "报错", "{x:10,y:20}"], answer: 0, explanation: "对象解构赋值。" },
        { question: "6. 以下代码输出什么？ let arr1 = [1, 2]; let arr2 = [...arr1, 3, 4]; console.log(arr2);", options: ["[1,2,3,4]", "[[1,2],3,4]", "[1,2]", "报错"], answer: 0, explanation: "展开运算符合并数组。" },
        { question: "7. 以下代码输出什么？ let obj1 = {a: 1}; let obj2 = {...obj1, b: 2}; console.log(obj2);", options: ["{a:1,b:2}", "{a:1}", "{b:2}", "报错"], answer: 0, explanation: "展开运算符合并对象。" },
        { question: "8. 展开运算符用什么符号？", options: ["...", "***", "+++", ">>>"], answer: 0, explanation: "展开运算符是三个点 ...。" },
        { question: "9. 以下代码输出什么？ function sum(...args) { return args.reduce((a, b) => a + b, 0); } console.log(sum(1, 2, 3));", options: ["6", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "rest 参数收集为数组。" },
        { question: "10. 以下代码输出什么？ let {a, b, ...rest} = {a: 1, b: 2, c: 3, d: 4}; console.log(rest);", options: ["{c:3,d:4}", "{a:1,b:2}", "[3,4]", "报错"], answer: 0, explanation: "对象解构 rest 参数。" },
        { question: "11. 以下代码输出什么？ let arr = [1, 2, 3]; let [first, ...others] = arr; console.log(others);", options: ["[2,3]", "[1,2,3]", "[1]", "undefined"], answer: 0, explanation: "数组解构 rest 参数。" },
        { question: "12. 以下代码输出什么？ class Person { constructor(name) { this.name = name; } greet() { return `Hi, ${this.name}`; } } let p = new Person('张三'); console.log(p.greet());", options: ["'Hi, 张三'", "'Hi, undefined'", "报错", "undefined"], answer: 0, explanation: "ES6 class 定义类。" },
        { question: "13. class 中 constructor 的作用是什么？", options: ["初始化对象", "定义方法", "继承父类", "静态方法"], answer: 0, explanation: "constructor 是构造方法，创建实例时自动调用。" },
        { question: "14. 以下代码输出什么？ class Animal { constructor(name) { this.name = name; } } class Dog extends Animal { bark() { return 'Woof!'; } } let d = new Dog('Buddy'); console.log(d.name);", options: ["'Buddy'", "undefined", "报错", "null"], answer: 0, explanation: "extends 实现继承。" },
        { question: "15. 以下代码输出什么？ class Animal { constructor(name) { this.name = name; } } class Dog extends Animal { constructor(name, breed) { super(name); this.breed = breed; } } let d = new Dog('Buddy', 'Golden'); console.log(d.breed);", options: ["'Golden'", "undefined", "报错", "null"], answer: 0, explanation: "super 调用父类构造函数。" },
        { question: "16. 以下代码输出什么？ class MathUtil { static PI = 3.14; static area(r) { return this.PI * r * r; } } console.log(MathUtil.area(5));", options: ["78.5", "undefined", "报错", "null"], answer: 0, explanation: "static 方法和属性通过类名访问。" },
        { question: "17. 以下代码输出什么？ class Counter { #count = 0; increment() { this.#count++; } get value() { return this.#count; } } let c = new Counter(); c.increment(); console.log(c.value);", options: ["1", "0", "undefined", "报错"], answer: 0, explanation: "# 开头是私有属性。" },
        { question: "18. Promise 的三种状态是什么？", options: ["pending, fulfilled, rejected", "start, end, error", "loading, success, fail", "init, running, done"], answer: 0, explanation: "Promise 有 pending（进行中）、fulfilled（已成功）、rejected（已失败）三种状态。" },
        { question: "19. 以下代码输出什么？ let p = new Promise((resolve, reject) => { resolve('成功'); }); p.then(result => console.log(result));", options: ["'成功'", "undefined", "报错", "null"], answer: 0, explanation: "resolve 触发 then 回调。" },
        { question: "20. 以下代码输出什么？ let p = new Promise((resolve, reject) => { reject('失败'); }); p.catch(error => console.log(error));", options: ["'失败'", "undefined", "报错", "null"], answer: 0, explanation: "reject 触发 catch 回调。" },
        { question: "21. 以下代码输出什么？ let p = Promise.resolve(42); p.then(v => console.log(v));", options: ["42", "undefined", "报错", "null"], answer: 0, explanation: "Promise.resolve 创建已成功的 Promise。" },
        { question: "22. 以下代码输出什么？ let p = Promise.reject('error'); p.catch(e => console.log(e));", options: ["'error'", "undefined", "报错", "null"], answer: 0, explanation: "Promise.reject 创建已失败的 Promise。" },
        { question: "23. Promise.all 的作用是什么？", options: ["等待所有 Promise 完成", "等待第一个 Promise 完成", "等待任意一个 Promise 完成", "重试失败的 Promise"], answer: 0, explanation: "Promise.all 等待所有 Promise 都成功，或第一个失败。" },
        { question: "24. 以下代码输出什么？ Promise.all([Promise.resolve(1), Promise.resolve(2)]).then(console.log);", options: ["[1,2]", "1 2", "[Promise, Promise]", "报错"], answer: 0, explanation: "Promise.all 返回结果数组。" },
        { question: "25. Promise.race 的作用是什么？", options: ["返回第一个完成的 Promise", "等待所有 Promise 完成", "重试失败的 Promise", "取消 Promise"], answer: 0, explanation: "Promise.race 返回最先完成（无论成功或失败）的 Promise。" },
        { question: "26. async 函数返回什么？", options: ["Promise", "undefined", "普通值", "回调函数"], answer: 0, explanation: "async 函数总是返回 Promise。" },
        { question: "27. 以下代码输出什么？ async function getData() { return 42; } getData().then(console.log);", options: ["42", "Promise {42}", "undefined", "报错"], answer: 0, explanation: "async 函数的返回值包装在 Promise 中。" },
        { question: "28. await 可以在哪里使用？", options: ["async 函数内部", "任何函数内部", "全局作用域", "for 循环中"], answer: 0, explanation: "await 只能在 async 函数内部使用。" },
        { question: "29. 以下代码输出什么？ async function test() { let p = Promise.resolve(42); let result = await p; console.log(result); } test();", options: ["42", "Promise", "undefined", "报错"], answer: 0, explanation: "await 等待 Promise 完成并获取值。" },
        { question: "30. 以下代码输出什么？ async function test() { try { let result = await Promise.reject('error'); } catch (e) { console.log(e); } } test();", options: ["'error'", "undefined", "报错", "null"], answer: 0, explanation: "用 try...catch 捕获 await 的错误。" },
        { question: "31. 以下代码输出什么？ async function test() { let results = await Promise.all([Promise.resolve(1), Promise.resolve(2)]); console.log(results); } test();", options: ["[1,2]", "1 2", "[Promise, Promise]", "报错"], answer: 0, explanation: "await Promise.all 等待所有结果。" },
        { question: "32. 以下代码输出什么？ function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); } async function test() { console.log('start'); await delay(100); console.log('end'); } test();", options: ["'start' 然后 'end'", "'start' 'end' 同时", "'end' 'start'", "报错"], answer: 0, explanation: "await 暂停执行，等待异步操作完成。" },
        { question: "33. 以下代码输出什么？ let arr = [1, 2, 3]; let [a, b] = arr; console.log(a + b);", options: ["3", "undefined", "[1,2]", "报错"], answer: 0, explanation: "解构前两个元素并相加。" },
        { question: "34. 以下代码输出什么？ let obj = {a: 1, b: 2, c: 3}; let {a, ...rest} = obj; console.log(rest);", options: ["{b:2,c:3}", "{a:1}", "[2,3]", "报错"], answer: 0, explanation: "对象 rest 解构。" },
        { question: "35. 以下代码输出什么？ let map = new Map(); map.set('key1', 'value1'); map.set('key2', 'value2'); for (let [key, value] of map) { console.log(key, value); }", options: ["'key1' 'value1'  'key2' 'value2'", "undefined", "报错", "[]"], answer: 0, explanation: "Map 可以用 for...of 遍历。" },
        { question: "36. 以下代码输出什么？ let set = new Set([1, 2, 3, 2, 1]); console.log([...set]);", options: ["[1,2,3]", "[1,2,3,2,1]", "[1,1,2,2,3]", "报错"], answer: 0, explanation: "Set 去重后展开为数组。" },
        { question: "37. 以下代码输出什么？ let s1 = new Set([1, 2, 3]); let s2 = new Set([2, 3, 4]); let union = new Set([...s1, ...s2]); console.log([...union]);", options: ["[1,2,3,4]", "[2,3]", "[1,4]", "报错"], answer: 0, explanation: "Set 并集。" },
        { question: "38. 以下代码输出什么？ let s1 = new Set([1, 2, 3]); let s2 = new Set([2, 3, 4]); let intersection = new Set([...s1].filter(x => s2.has(x))); console.log([...intersection]);", options: ["[2,3]", "[1,4]", "[1,2,3,4]", "报错"], answer: 0, explanation: "Set 交集。" },
        { question: "39. Symbol 的特点是什么？", options: ["每个 Symbol 都是唯一的", "Symbol 可以被隐式转为字符串", "Symbol 可以用 new 创建", "Symbol 是对象"], answer: 0, explanation: "每个 Symbol 值都是唯一的。" },
        { question: "40. 以下代码输出什么？ let s = Symbol('desc'); console.log(typeof s);", options: ["'symbol'", "'string'", "'object'", "报错"], answer: 0, explanation: "typeof Symbol 返回 'symbol'。" },
        { question: "41. 以下代码输出什么？ let s1 = Symbol('key'); let s2 = Symbol('key'); console.log(s1 === s2);", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "即使描述相同，每个 Symbol 也唯一。" },
        { question: "42. Symbol.for 的作用是什么？", options: ["创建或获取全局共享的 Symbol", "创建唯一 Symbol", "检查 Symbol 是否存在", "删除 Symbol"], answer: 0, explanation: "Symbol.for 在全局注册表中查找或创建 Symbol。" },
        { question: "43. 以下代码输出什么？ let s1 = Symbol.for('key'); let s2 = Symbol.for('key'); console.log(s1 === s2);", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "Symbol.for 返回相同的 Symbol。" },
        { question: "44. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(Symbol.iterator in arr);", options: ["true", "false", "undefined", "报错"], answer: 0, explanation: "数组实现了 Symbol.iterator，是可迭代对象。" },
        { question: "45. 以下代码输出什么？ let obj = { [Symbol.toPrimitive](hint) { return hint === 'number' ? 42 : 'hello'; } }; console.log(obj + '');", options: ["'hello'", "'42'", "报错", "undefined"], answer: 0, explanation: "Symbol.toPrimitive 控制类型转换。" },
        { question: "46. 以下代码输出什么？ function* gen() { yield 1; yield 2; yield 3; } let it = gen(); console.log(it.next()); console.log(it.next());", options: ["{value:1,done:false} {value:2,done:false}", "1 2", "[1,2]", "报错"], answer: 0, explanation: "生成器的 next 返回 {value, done}。" },
        { question: "47. function* 是什么？", options: ["生成器函数", "异步函数", "箭头函数", "构造函数"], answer: 0, explanation: "function* 定义生成器函数。" },
        { question: "48. yield 关键字的作用是什么？", options: ["暂停生成器执行并返回值", "终止函数", "抛出错误", "等待异步"], answer: 0, explanation: "yield 暂停生成器，返回一个值。" },
        { question: "49. 以下代码输出什么？ function* range(start, end) { for (let i = start; i <= end; i++) yield i; } console.log([...range(1, 5)]);", options: ["[1,2,3,4,5]", "[1,5]", "undefined", "报错"], answer: 0, explanation: "生成器可以用展开运算符转为数组。" },
        { question: "50. 以下代码输出什么？ let arr = [3, 1, 4]; console.log(Math.max(...arr));", options: ["4", "3", "[3,1,4]", "报错"], answer: 0, explanation: "展开运算符用于函数调用。" },
        { question: "51. 以下代码输出什么？ let arr1 = [1, 2]; let arr2 = [3, 4]; let combined = [...arr1, ...arr2]; console.log(combined);", options: ["[1,2,3,4]", "[[1,2],[3,4]]", "[1,2]", "报错"], answer: 0, explanation: "展开运算符合并数组。" },
        { question: "52. 以下代码输出什么？ let obj = {a: 1, b: 2}; let copy = {...obj, c: 3}; console.log(copy);", options: ["{a:1,b:2,c:3}", "{a:1,b:2}", "{c:3}", "报错"], answer: 0, explanation: "展开运算符复制并扩展对象。" },
        { question: "53. 以下代码输出什么？ let original = {a: 1, b: {c: 2}}; let copy = {...original}; copy.b.c = 99; console.log(original.b.c);", options: ["99", "2", "undefined", "报错"], answer: 0, explanation: "展开运算符是浅拷贝，嵌套对象仍是引用。" },
        { question: "54. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let [first, second, ...rest] = arr; console.log(first, rest);", options: ["1 [3,4,5]", "1 [2,3,4,5]", "[1,2] [3,4,5]", "报错"], answer: 0, explanation: "解构并用 rest 收集剩余。" },
        { question: "55. 以下代码输出什么？ let {a, b = 10, c = 20} = {a: 1}; console.log(a, b, c);", options: ["1 10 20", "1 undefined undefined", "undefined 10 20", "报错"], answer: 0, explanation: "解构默认值。" },
        { question: "56. 以下代码输出什么？ function f({x = 0, y = 0} = {}) { return [x, y]; } console.log(f());", options: ["[0,0]", "[undefined,undefined]", "报错", "[]"], answer: 0, explanation: "参数解构带默认值。" },
        { question: "57. 以下代码输出什么？ let [a, b, c] = 'hello'; console.log(a, b, c);", options: ["'h' 'e' 'l'", "['h','e','l']", "undefined", "报错"], answer: 0, explanation: "字符串也可以解构。" },
        { question: "58. 以下代码输出什么？ let {length} = 'hello'; console.log(length);", options: ["5", "undefined", "报错", "null"], answer: 0, explanation: "字符串有 length 属性，可以解构。" },
        { question: "59. 以下代码输出什么？ for (let [key, value] of Object.entries({a: 1, b: 2})) { console.log(key, value); }", options: ["'a' 1  'b' 2", "'a' 'b'", "1 2", "报错"], answer: 0, explanation: "Object.entries + for...of 遍历对象。" },
        { question: "60. 以下代码输出什么？ let arr = [1, 2, 3]; let doubled = arr.map(x => x * 2); let sum = doubled.reduce((a, b) => a + b); console.log(sum);", options: ["12", "6", "[2,4,6]", "报错"], answer: 0, explanation: "map + reduce 链式调用。" },
        { question: "61. 以下代码输出什么？ let arr = [1, 2, 3, 4, 5]; let result = arr.filter(x => x % 2 !== 0).map(x => x * x).reduce((a, b) => a + b); console.log(result);", options: ["35", "55", "15", "报错"], answer: 0, explanation: "filter → map → reduce 链式：1²+3²+5²=1+9+25=35。" },
        { question: "62. 以下代码输出什么？ const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x); const add1 = x => x + 1; const double = x => x * 2; console.log(compose(double, add1)(3));", options: ["8", "7", "6", "9"], answer: 0, explanation: "compose 从右到左执行：double(add1(3)) = double(4) = 8。" },
        { question: "63. 以下代码输出什么？ const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x); const add1 = x => x + 1; const double = x => x * 2; console.log(pipe(add1, double)(3));", options: ["8", "7", "6", "9"], answer: 0, explanation: "pipe 从左到右执行：double(add1(3)) = double(4) = 8。" },
        { question: "64. 以下代码输出什么？ let map = new Map([['a', 1], ['b', 2]]); console.log(map.size);", options: ["2", "1", "undefined", "报错"], answer: 0, explanation: "Map 的 size 属性返回元素数量。" },
        { question: "65. 以下代码输出什么？ let map = new Map(); map.set('a', 1); map.delete('a'); console.log(map.has('a'));", options: ["false", "true", "undefined", "报错"], answer: 0, explanation: "delete 删除后 has 返回 false。" },
        { question: "66. 以下代码输出什么？ let set = new Set([1, 2, 3]); set.add(4); set.delete(2); console.log([...set]);", options: ["[1,3,4]", "[1,2,3,4]", "[1,2,3]", "报错"], answer: 0, explanation: "Set 的增删操作。" },
        { question: "67. 以下代码输出什么？ let set = new Set(); set.add(1).add(2).add(3); console.log(set.size);", options: ["3", "undefined", "报错", "null"], answer: 0, explanation: "add 返回 Set 本身，可以链式调用。" },
        { question: "68. 以下代码输出什么？ let map = new Map(); let objKey = {}; map.set(objKey, 'hello'); console.log(map.get(objKey));", options: ["'hello'", "undefined", "报错", "null"], answer: 0, explanation: "对象可以作为 Map 的键。" },
        { question: "69. WeakSet 和 Set 的区别是什么？", options: ["WeakSet 只能存对象，且是弱引用", "没有区别", "WeakSet 更大", "Set 只能存对象"], answer: 0, explanation: "WeakSet 只能存对象，弱引用意味着对象可被垃圾回收。" },
        { question: "70. 以下代码输出什么？ async function fetchData() { return new Promise(resolve => setTimeout(() => resolve('data'), 100)); } async function main() { let data = await fetchData(); console.log(data); } main();", options: ["'data'", "undefined", "报错", "Promise"], answer: 0, explanation: "async/await 等待异步操作。" },
        { question: "71. 以下代码输出什么？ async function test() { let [a, b] = await Promise.all([Promise.resolve(1), Promise.resolve(2)]); console.log(a, b); } test();", options: ["1 2", "[1,2]", "undefined", "报错"], answer: 0, explanation: "await + Promise.all + 解构。" },
        { question: "72. 以下代码输出什么？ let obj = { * [Symbol.iterator]() { yield 1; yield 2; yield 3; } }; console.log([...obj]);", options: ["[1,2,3]", "[undefined,undefined,undefined]", "报错", "[]"], answer: 0, explanation: "对象定义 Symbol.iterator 变为可迭代。" },
        { question: "73. for...of 可以遍历什么？", options: ["可迭代对象（数组、字符串、Map、Set等）", "任何对象", "只有数组", "只有字符串"], answer: 0, explanation: "for...of 遍历实现了 Symbol.iterator 的可迭代对象。" },
        { question: "74. 以下代码输出什么？ for (let char of 'hello') { console.log(char); }", options: ["'h' 'e' 'l' 'l' 'o'", "['h','e','l','l','o']", "0 1 2 3 4", "报错"], answer: 0, explanation: "字符串是可迭代的。" },
        { question: "75. 以下代码输出什么？ let iter = [1, 2, 3][Symbol.iterator](); console.log(iter.next()); console.log(iter.next());", options: ["{value:1,done:false} {value:2,done:false}", "1 2", "[1,2]", "报错"], answer: 0, explanation: "手动调用迭代器的 next。" },
        { question: "76. 以下代码输出什么？ let arr = Array.from({length: 5}, (_, i) => i * 2); console.log(arr);", options: ["[0,2,4,6,8]", "[0,1,2,3,4]", "[1,2,3,4,5]", "报错"], answer: 0, explanation: "Array.from 创建并映射。" },
        { question: "77. 以下代码输出什么？ let arr = [1, 2, 3]; console.log(arr[Symbol.iterator]);", options: ["function", "undefined", "报错", "null"], answer: 0, explanation: "数组有内置的 Symbol.iterator。" },
        { question: "78. 以下代码输出什么？ let p1 = Promise.resolve(1); let p2 = Promise.reject('error'); Promise.allSettled([p1, p2]).then(results => console.log(results));", options: ["[{status:'fulfilled',value:1},{status:'rejected',reason:'error'}]", "[1,'error']", "报错", "undefined"], answer: 0, explanation: "Promise.allSettled 等待所有 Promise 完成（不管成功或失败）。" },
        { question: "79. Promise.allSettled 和 Promise.all 的区别是什么？", options: ["allSettled 等待全部完成，all 有一个失败就失败", "没有区别", "allSettled 更快", "all 更安全"], answer: 0, explanation: "allSettled 不会因为一个失败而短路。" },
        { question: "80. 以下代码输出什么？ Promise.any([Promise.reject('a'), Promise.reject('b'), Promise.resolve(3)]).then(console.log);", options: ["3", "'a'", "'b'", "报错"], answer: 0, explanation: "Promise.any 返回第一个成功的 Promise。" },
        { question: "81. 以下代码输出什么？ class Foo { static [Symbol.hasInstance](obj) { return typeof obj === 'number'; } } console.log(42 instanceof Foo);", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "自定义 instanceof 行为。" },
        { question: "82. 以下代码输出什么？ let obj = { toString() { return 'hello'; } }; console.log(`${obj}`);", options: ["'hello'", "'[object Object]'", "报错", "undefined"], answer: 0, explanation: "模板字符串调用 toString。" },
        { question: "83. 以下代码输出什么？ let arr = [1, 2, 3]; arr[Symbol.toPrimitive] = () => 42; console.log(arr + 0);", options: ["42", "'1,2,30'", "报错", "undefined"], answer: 0, explanation: "Symbol.toPrimitive 控制类型转换。" },
        { question: "84. 以下代码输出什么？ class Validator { static isEmail(str) { return str.includes('@'); } } console.log(Validator.isEmail('test@test.com'));", options: ["true", "false", "报错", "undefined"], answer: 0, explanation: "静态方法用于工具函数。" },
        { question: "85. 以下代码输出什么？ class Animal { constructor(name) { this.name = name; } toString() { return `Animal: ${this.name}`; } } console.log(new Animal('Cat') + '');", options: ["'Animal: Cat'", "'[object Object]'", "报错", "undefined"], answer: 0, explanation: "重写 toString 方法。" },
        { question: "86. 以下代码输出什么？ class MyArray extends Array { last() { return this[this.length - 1]; } } let arr = new MyArray(1, 2, 3); console.log(arr.last());", options: ["3", "undefined", "报错", "null"], answer: 0, explanation: "继承内置 Array 类。" },
        { question: "87. 以下代码输出什么？ let map = new Map(); map.set('a', {count: 1}); map.get('a').count++; console.log(map.get('a').count);", options: ["2", "1", "undefined", "报错"], answer: 0, explanation: "Map 值是对象时，修改对象会影响 Map。" },
        { question: "88. 以下代码输出什么？ let weakRef = new WeakRef({data: 'test'}); console.log(weakRef.deref());", options: ["{data:'test'}", "undefined", "报错", "null"], answer: 0, explanation: "WeakRef.deref() 获取引用的对象。" },
        { question: "89. 以下代码输出什么？ let obj = {a: 1}; let proxy = new Proxy(obj, { get(target, prop) { console.log(`访问了 ${prop}`); return target[prop]; } }); proxy.a;", options: ["'访问了 a' 然后 1", "1", "undefined", "报错"], answer: 0, explanation: "Proxy get 拦截属性访问。" },
        { question: "90. 以下代码输出什么？ let handler = { apply(target, thisArg, args) { console.log('called with', args); return target(...args); } }; function add(a, b) { return a + b; } let proxy = new Proxy(add, handler); proxy(1, 2);", options: ["'called with [1,2]' 然后 3", "3", "undefined", "报错"], answer: 0, explanation: "Proxy apply 拦截函数调用。" },
        { question: "91. 以下代码输出什么？ let arr = [1, 2, 3]; let handler = { get(target, prop) { if (prop === 'last') return target[target.length - 1]; return target[prop]; } }; let proxy = new Proxy(arr, handler); console.log(proxy.last);", options: ["3", "undefined", "报错", "null"], answer: 0, explanation: "Proxy 添加自定义属性。" },
        { question: "92. 以下代码输出什么？ class EventEmitter { constructor() { this.events = {}; } on(event, fn) { (this.events[event] = this.events[event] || []).push(fn); } emit(event) { (this.events[event] || []).forEach(fn => fn()); } } let em = new EventEmitter(); let count = 0; em.on('test', () => count++); em.emit('test'); console.log(count);", options: ["1", "0", "undefined", "报错"], answer: 0, explanation: "自定义事件系统。" },
        { question: "93. 以下代码输出什么？ let p = new Promise(resolve => setTimeout(() => resolve(42), 0)); p.then(v => console.log(v)); console.log('done');", options: ["'done' 然后 42", "42 然后 'done'", "42", "'done'"], answer: 0, explanation: "Promise 回调是异步的，先执行同步代码。" },
        { question: "94. 以下代码输出什么？ async function* asyncRange(start, end) { for (let i = start; i <= end; i++) { yield i; } } (async () => { for await (let n of asyncRange(1, 3)) { console.log(n); } })();", options: ["1 2 3", "[1,2,3]", "undefined", "报错"], answer: 0, explanation: "异步生成器 + for await...of。" },
        { question: "95. 以下代码输出什么？ let obj = {a: 1, b: 2}; let {a: x = 10, b: y = 20} = obj; console.log(x, y);", options: ["1 2", "10 20", "undefined", "报错"], answer: 0, explanation: "解构重命名带默认值。" },
        { question: "96. 以下代码输出什么？ let [a = 1, b = 2, c = 3] = [10, 20]; console.log(a, b, c);", options: ["10 20 3", "10 20 undefined", "1 2 3", "报错"], answer: 0, explanation: "前两个有值，c 用默认值 3。" },
        { question: "97. 以下代码输出什么？ function sum(a, b, c) { return a + b + c; } let nums = [1, 2, 3]; console.log(sum(...nums));", options: ["6", "[1,2,3]", "NaN", "报错"], answer: 0, explanation: "展开运算符用于函数调用。" },
        { question: "98. 以下代码输出什么？ let obj = {a: 1}; let clone = Object.assign({}, obj); clone.a = 99; console.log(obj.a);", options: ["1", "99", "undefined", "报错"], answer: 0, explanation: "Object.assign 浅拷贝。" },
        { question: "99. 以下代码输出什么？ class Person { #name; constructor(name) { this.#name = name; } get name() { return this.#name; } } let p = new Person('张三'); console.log(p.name);", options: ["'张三'", "undefined", "报错", "null"], answer: 0, explanation: "私有属性 + getter。" },
        { question: "100. 以下代码输出什么？ async function main() { try { let res = await fetch('https://invalid.url'); } catch (e) { console.log('caught'); } } main();", options: ["'caught'（如果网络错误）", "undefined", "报错", "Promise"], answer: 0, explanation: "try...catch 捕获 await 的网络错误。" }
    ]
};



// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 从 URL 获取章节参数
    const urlParams = new URLSearchParams(window.location.search);
    const chapter = urlParams.get('chapter');
    if (chapter) {
        loadChapter(parseInt(chapter));
    } else {
        loadChapter(1);
    }
});

// 加载章节
function loadChapter(chapter) {
    currentChapter = parseInt(chapter);

    // 更新侧边栏高亮
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#chapter-' + currentChapter) {
            link.classList.add('active');
        }
    });

    // 更新下拉选择
    let chapterSelect = document.getElementById('chapter-select');
    if (chapterSelect) chapterSelect.value = currentChapter;

    // 更新标题
    let codeTitle = document.getElementById('code-title');
    if (codeTitle) codeTitle.textContent = '第' + currentChapter + '章 代码练习';
    let quizTitle = document.getElementById('quiz-title');
    if (quizTitle) quizTitle.textContent = '第' + currentChapter + '章 选择题';

    // 加载代码练习
    loadCodeExercises();

    // 加载选择题
    loadQuiz();
}

// 切换练习类型
function switchTab(tab) {
    document.querySelectorAll('.practice-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    if (tab === 'code') {
        document.getElementById('practice-code').style.display = 'block';
        document.getElementById('practice-quiz').style.display = 'none';
    } else {
        document.getElementById('practice-code').style.display = 'none';
        document.getElementById('practice-quiz').style.display = 'block';
    }
}

// 加载代码练习
function loadCodeExercises() {
    const exercises = codeExercises[currentChapter];
    const container = document.getElementById('code-exercises');
    container.innerHTML = '';

    exercises.forEach((exercise, index) => {
        const div = document.createElement('div');
        div.className = 'code-exercise';
        const answerBtn = exercise.answer ? `<button class="btn btn-answer" onclick="toggleAnswer(${index})">💡 显示答案</button>` : '';
        const answerBlock = exercise.answer ? `<div id="exercise-answer-${index}" class="exercise-answer" style="display:none"><pre>${escapeHtml(exercise.answer)}</pre></div>` : '';
        div.innerHTML = `
            <div class="code-exercise-header">
                <h3>${exercise.title}</h3>
                <p>${exercise.desc}</p>
            </div>
            <div class="playground">
                <div class="playground-header">
                    <span class="playground-title">代码编辑器</span>
                    <div class="playground-actions">
                        <button class="btn btn-run" onclick="runExercise(${index})">▶ 运行</button>
                        <button class="btn btn-reset" onclick="resetExercise(${index})">↺ 重置</button>
                        ${answerBtn}
                    </div>
                </div>
                <textarea id="exercise-code-${index}" class="playground-editor">${exercise.code}</textarea>
                ${answerBlock}
                <div class="playground-output">
                    <div class="playground-output-header">输出结果</div>
                    <div id="exercise-result-${index}" class="playground-result">
                        <div class="output-line output-info">// 点击"运行"查看结果</div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// 运行代码练习
function runExercise(index) {
    const code = document.getElementById('exercise-code-' + index).value;
    const resultDiv = document.getElementById('exercise-result-' + index);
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

// 显示/隐藏答案
function toggleAnswer(index) {
    const el = document.getElementById('exercise-answer-' + index);
    if (!el) return;
    const btn = el.previousElementSibling.querySelector('.btn-answer');
    if (el.style.display === 'none') {
        el.style.display = 'block';
        if (btn) btn.textContent = '🙈 隐藏答案';
    } else {
        el.style.display = 'none';
        if (btn) btn.textContent = '💡 显示答案';
    }
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 重置代码练习
function resetExercise(index) {
    const exercises = codeExercises[currentChapter];
    document.getElementById('exercise-code-' + index).value = exercises[index].code;
    document.getElementById('exercise-result-' + index).innerHTML = '<div class="output-line output-info">// 点击"运行"查看结果</div>';
}

// Fisher-Yates 洗牌算法
function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 加载选择题
function loadQuiz() {
    const allQuestions = quizData[currentChapter];
    currentQuizQuestions = shuffleArray(allQuestions).slice(0, 10);
    const questions = currentQuizQuestions;
    const container = document.getElementById('quiz-list');
    container.innerHTML = '';

    questions.forEach((q, index) => {
        const div = document.createElement('div');
        div.className = 'quiz-item';
        div.innerHTML = `
            <h3>${index + 1}. ${q.question.replace(/^\d+\.\s*/, '')}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <div class="quiz-option" onclick="selectOption(${index}, ${i})">
                        <input type="radio" name="quiz-${index}" id="quiz-${index}-${i}" value="${i}">
                        <label for="quiz-${index}-${i}">${opt}</label>
                    </div>
                `).join('')}
            </div>
            <div class="quiz-explanation" id="explanation-${index}">
                <p><strong>解析：</strong>${q.explanation}</p>
            </div>
        `;
        container.appendChild(div);
    });

    // 隐藏成绩
    document.getElementById('quiz-result').style.display = 'none';
}

// 选择选项
function selectOption(questionIndex, optionIndex) {
    // 清除该题的选中状态
    const options = document.querySelectorAll(`#quiz-list .quiz-item:nth-child(${questionIndex + 1}) .quiz-option`);
    options.forEach(opt => opt.classList.remove('selected'));

    // 设置选中状态
    options[optionIndex].classList.add('selected');

    // 选中 radio
    document.getElementById(`quiz-${questionIndex}-${optionIndex}`).checked = true;
}

// 提交答案
function submitQuiz() {
    const questions = currentQuizQuestions;
    let correct = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="quiz-${index}"]:checked`);
        const options = document.querySelectorAll(`#quiz-list .quiz-item:nth-child(${index + 1}) .quiz-option`);

        // 显示解析
        document.getElementById('explanation-' + index).classList.add('show');

        if (selected) {
            const answer = parseInt(selected.value);
            if (answer === q.answer) {
                correct++;
                options[answer].classList.add('correct');
            } else {
                options[answer].classList.add('wrong');
                options[q.answer].classList.add('correct');
            }
        } else {
            options[q.answer].classList.add('correct');
        }
    });

    // 显示成绩
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    const percentage = Math.round(correct / questions.length * 100);
    let comment = '';
    if (percentage >= 90) comment = '太棒了！';
    else if (percentage >= 70) comment = '不错！';
    else if (percentage >= 60) comment = '及格了！';
    else comment = '继续努力！';

    resultDiv.innerHTML = `
        <h3>答题结果</h3>
        <div class="score">${correct}/${questions.length}</div>
        <p>正确率：${percentage}% ${comment}</p>
    `;

    // 滚动到顶部
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// 重置选择题
function resetQuiz() {
    loadQuiz();
}
