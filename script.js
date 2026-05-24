// 主页面脚本
console.log("欢迎来到 JavaScript 学习指南！");
console.log("按 F12 打开控制台查看输出");

// 页面加载完成后的欢迎信息
document.addEventListener('DOMContentLoaded', function() {
    console.log("页面加载完成！");
    console.log("点击章节卡片开始学习");
});

// 为章节卡片添加点击效果
document.querySelectorAll('.chapter-card').forEach(card => {
    card.addEventListener('click', function(e) {
        console.log('正在进入: ' + this.querySelector('h3').textContent);
    });
});
