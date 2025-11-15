// Добавьте этот код перед закрывающим тегом </body> или в отдельный файл script.js

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Функция для наблюдения за элементами
function observeElements() {
    const elementsToAnimate = document.querySelectorAll('.b2-miniBlocks, .b5-Boxes, .b6-content, .b8-content, .block-9');

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// // Параллакс эффект для баннера (обновленная версия)
// function initParallax() {
//     const bannerImg = document.querySelector('.banner-img');
//     const bannerBg = document.querySelector('.banner-bg');
//     const bannerOpacity = document.querySelector('.banner-opacity');

//     // Ждем завершения начальной анимации
//     setTimeout(() => {
//         window.addEventListener('scroll', () => {
//             const scrolled = window.pageYOffset;
//             const rate = scrolled * -0.5;

//             if (bannerImg) {
//                 bannerImg.style.transform = `rotate(-8deg) translateY(${rate}px)`;
//             }

//             if (bannerBg) {
//                 bannerBg.style.transform = `rotate(-7deg) translateY(${rate * 0.3}px)`;
//             }

//             if (bannerOpacity) {
//                 bannerOpacity.style.transform = `translateY(${rate * 0.2}px)`;
//             }
//         });
//     }, 2000); // Запускаем параллакс после начальной анимации
// }

// Автоматическая анимация для блока 6 (табы) - исправленная версия
function initBlock6Tabs() {
    const strokes = document.querySelectorAll('.b6cm-stroke');
    const b6Image = document.querySelector('.b6c-image img');

    // Массив изображений для каждого таба (замените на свои пути)
    const tabImages = [
        './assets/image/kolonka2.png',
        './assets/image/people-listening.png', // добавьте свои изображения
        './assets/image/b6-3.png'  // добавьте свои изображения
    ];

    let currentIndex = 0;
    let autoPlayInterval = null;
    let isAutoPlayActive = true;

    // Функция переключения на конкретный таб
    function switchToTab(index) {
        // Убираем активный класс у всех
        strokes.forEach(s => {
            s.classList.remove('active');
            s.querySelector('.number').classList.remove('active');
            s.querySelector('.secret-text').classList.remove('active');
        });

        // Добавляем активный класс текущему
        strokes[index].classList.add('active');
        strokes[index].querySelector('.number').classList.add('active');
        strokes[index].querySelector('.secret-text').classList.add('active');

        // Плавно меняем изображение
        if (b6Image && tabImages[index]) {
            b6Image.style.opacity = '0';
            setTimeout(() => {
                b6Image.src = tabImages[index];
                b6Image.style.opacity = '1';
            }, 300);
        }

        currentIndex = index;
    }

    // Функция для автоматического переключения
    function startAutoPlay() {
        // Очищаем предыдущий интервал перед созданием нового
        stopAutoPlay();

        if (isAutoPlayActive) {
            autoPlayInterval = setInterval(() => {
                const nextIndex = (currentIndex + 1) % strokes.length;
                switchToTab(nextIndex);
            }, 4000); // Меняем каждые 4 секунды
        }
    }

    // Функция остановки авто-переключения
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }

    // Останавливаем авто-переключение при наведении
    function setupHoverPause() {
        const block6 = document.querySelector('.block-6');
        if (block6) {
            block6.addEventListener('mouseenter', () => {
                isAutoPlayActive = false;
                stopAutoPlay();
            });

            block6.addEventListener('mouseleave', () => {
                isAutoPlayActive = true;
                startAutoPlay();
            });
        }
    }

    // Обработчики кликов для ручного переключения
    strokes.forEach((stroke, index) => {
        stroke.addEventListener('click', () => {
            // Останавливаем авто-переключение при клике
            isAutoPlayActive = false;
            stopAutoPlay();

            switchToTab(index);

            // Перезапускаем авто-переключение через паузу
            setTimeout(() => {
                isAutoPlayActive = true;
                startAutoPlay();
            }, 2000); // Перезапуск через 6 секунд
        });
    });

    // Запускаем автоматическое переключение
    startAutoPlay();
    setupHoverPause();

    // Инициализируем первый таб как активный
    switchToTab(0);

    // Очистка при размонтировании (если нужно)
    return () => {
        stopAutoPlay();
    };
}


// Анимация кнопок
function initButtonHover() {
    const buttons = document.querySelectorAll('.header-btn, .banner-btn, .b3cr-btn');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

// Бесконечная анимация логотипов в блоке 4
function initLogoCarousel() {
    const blocksContainer = document.querySelector('.b4-blocks');
    if (!blocksContainer) return;

    // Клонируем блоки для бесконечной анимации
    const blocks = blocksContainer.innerHTML;
    blocksContainer.innerHTML += blocks;

    // Анимация
    let position = 0;
    function animateLogos() {
        position -= 1;
        if (position <= -blocksContainer.scrollWidth / 2) {
            position = 0;
        }
        blocksContainer.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(animateLogos);
    }

    blocksContainer.style.display = 'flex';
    blocksContainer.style.width = '200%';
    animateLogos();
}

// Плавная прокрутка для якорей
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Инициализация всех функций когда DOM загружен
document.addEventListener('DOMContentLoaded', function() {
    initBannerAnimation();
    initB2TitleAnimation(); // Добавляем эту строку
    observeElements();
    initBlock6Tabs();
    initParallax();
    initHeaderScroll();
    initButtonHover();
    initLogoCarousel();
    initSmoothScroll();

    // Добавляем CSS для анимаций
    const style = document.createElement('style');
    style.textContent = `
        .b4-blocks {
            animation: scrollLogos 30s linear infinite;
        }
        
        @keyframes scrollLogos {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        
        .header-btn, .banner-btn, .b3cr-btn {
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        header {
            transition: all 0.3s ease;
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1000;
            border-radius: 50px;
            padding: 10px 20px;
            width: calc(100% - 40px);
            max-width: 1200px;
        }
        
        .b6c-image img {
            transition: opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});

// Опционально: Lazy loading для изображений
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

// Добавьте класс "lazy" и data-src атрибут к вашим изображениям
document.addEventListener('DOMContentLoaded', function () {
    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
});



// Анимация появления элементов баннера при загрузке
function initBannerAnimation() {
    const banner = document.querySelector('.banner');
    const bannerTitle = document.querySelector('.banner-title');
    const subtitle = document.querySelector('.subtitle');
    const mainTitle = document.querySelector('.bt-zagalovok');
    const bannerText = document.querySelector('.banner-text');
    const bannerBtn = document.querySelector('.banner-btn');
    const bannerImg = document.querySelector('.banner-img');
    const bannerBg = document.querySelector('.banner-bg');
    const bannerOpacity = document.querySelector('.banner-opacity');

    // Сначала скрываем все элементы
    const bannerElements = [subtitle, mainTitle, bannerText, bannerBtn, bannerImg];

    bannerElements.forEach(element => {
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
    });

    // Запускаем анимацию последовательно
    setTimeout(() => {
        if (subtitle) {
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }
    }, 300);

    setTimeout(() => {
        if (mainTitle) {
            mainTitle.style.opacity = '1';
            mainTitle.style.transform = 'translateY(0)';
        }
    }, 600);

    setTimeout(() => {
        if (bannerText) {
            bannerText.style.opacity = '0.5';
            bannerText.style.transform = 'translateY(0)';
        }
    }, 900);

    setTimeout(() => {
        if (bannerBtn) {
            bannerBtn.style.opacity = '1';
            bannerBtn.style.transform = 'translateY(0)';
        }
    }, 1200);

    setTimeout(() => {
        if (bannerImg) {
            bannerImg.style.opacity = '1';
            bannerImg.style.transform = 'translateY(0) rotate(-8deg)';
        }
    }, 1500);

    // Анимация для фоновых элементов
    if (bannerBg) {
        bannerBg.style.opacity = '0';
        bannerBg.style.transition = 'opacity 1s ease';
        setTimeout(() => {
            bannerBg.style.opacity = '1';
        }, 500);
    }

    if (bannerOpacity) {
        bannerOpacity.style.opacity = '0';
        bannerOpacity.style.transition = 'opacity 1s ease';
        setTimeout(() => {
            bannerOpacity.style.opacity = '1';
        }, 1000);
    }
}

// Анимация для b2-title - левая часть слева, правая справа
function initB2TitleAnimation() {
    const b2Title = document.querySelector('.b2-title');
    if (!b2Title) return;

    const b2Btext = b2Title.querySelector('.b2-btext');
    const b2Ltext = b2Title.querySelector('.b2-ltext');

    // Скрываем элементы и устанавливаем начальные позиции
    if (b2Btext) {
        b2Btext.style.opacity = '0';
        b2Btext.style.transform = 'translateX(-100px)';
        b2Btext.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }

    if (b2Ltext) {
        b2Ltext.style.opacity = '0';
        b2Ltext.style.transform = 'translateX(100px)';
        b2Ltext.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }

    // Создаем наблюдатель для анимации при скролле
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    if (b2Btext) {
                        b2Btext.style.opacity = '1';
                        b2Btext.style.transform = 'translateX(0)';
                    }
                }, 200);

                setTimeout(() => {
                    if (b2Ltext) {
                        b2Ltext.style.opacity = '1';
                        b2Ltext.style.transform = 'translateX(0)';
                    }
                }, 500);

                // Отключаем наблюдатель после первой анимации
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });

    observer.observe(b2Title);
}