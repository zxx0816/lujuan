// 花瓣飘落效果实现
class PetalEffect {
    constructor() {
        this.container = document.getElementById('petal-container');
        this.petalCount = 30; // 花瓣数量
        this.petalColors = [
            '#ff99cc', // 浅粉
            '#ff6699', // 深粉
            '#ffb3d9', // 极浅粉
            '#ff80aa'  // 中粉
        ];
        this.init();
    }

    // 创建单个花瓣
    createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // 随机花瓣样式
        const size = Math.random() * 15 + 10; // 大小：10-25px
        const color = this.petalColors[Math.floor(Math.random() * this.petalColors.length)];
        const left = Math.random() * 100; // 水平位置：0-100%
        const duration = Math.random() * 15 + 10; // 飘落时长：10-25秒
        const delay = Math.random() * 10; // 延迟：0-10秒
        const rotate = Math.random() * 360; // 初始旋转角度

        // 设置花瓣样式
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.backgroundColor = color;
        petal.style.left = `${left}%`;
        petal.style.top = `-${size}px`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.transform = `rotate(${rotate}deg)`;

        // 添加到容器
        this.container.appendChild(petal);

        // 花瓣落地后移除并重新创建
        setTimeout(() => {
            petal.remove();
            this.createPetal();
        }, (duration + delay) * 1000);
    }

    // 初始化花瓣
    init() {
        for (let i = 0; i < this.petalCount; i++) {
            this.createPetal();
        }
    }
}

// 移动端菜单切换
class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navLinks = document.querySelector('.nav-links');
        this.init();
    }

    init() {
        this.menuToggle.addEventListener('click', () => {
            this.navLinks.classList.toggle('active');
            // 切换菜单图标
            const icon = this.menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // 点击导航链接关闭菜单
        const links = this.navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                this.navLinks.classList.remove('active');
                const icon = this.menuToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }
}

// 页面滚动平滑效果
function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // 偏移导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    new PetalEffect(); // 初始化花瓣效果
    new MobileMenu();  // 初始化移动端菜单
    smoothScroll();    // 初始化平滑滚动
});