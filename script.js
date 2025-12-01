document.addEventListener('DOMContentLoaded', () => {
    // --- Added: Text Split Animation for Main Copy ---
    const mainCopy = document.querySelector('.p-mv__main-copy');
    if (mainCopy) {
        // Get original text content (with HTML tags like <br>)
        const htmlContent = mainCopy.innerHTML;
        let newHtml = '';
        let count = 0;
        const startDelay = 0.5; // Start animation after 0.5s
        const delayStep = 0.08; // 80ms interval per char

        // Split by <br> to handle lines correctly
        // Note: simple text node handling.
        const lines = htmlContent.split('<br>');

        lines.forEach((line, index) => {
            // Trim whitespace from ends but keep internal spaces
            const text = line.trim();

            // Process each character
            [...text].forEach(char => {
                if (char === ' ') {
                    newHtml += ' '; // Preserve spaces
                } else {
                    const delay = startDelay + (count * delayStep);
                    newHtml += `<span style="animation-delay: ${delay}s">${char}</span>`;
                    count++;
                }
            });

            // Add break tag back if it's not the last line
            if (index < lines.length - 1) {
                newHtml += '<br>';
            }
        });

        mainCopy.innerHTML = newHtml;
        // Reveal the container
        mainCopy.classList.add('is-loaded');
    }
    // ------------------------------------------------


    // Scroll Fade In Effect
    const fadeElements = document.querySelectorAll('.js-fade-up');
    const imgZoomElements = document.querySelectorAll('.js-img-zoom');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
    imgZoomElements.forEach(el => observer.observe(el));


    // Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    });

    // Mobile Menu
    const menuTrigger = document.getElementById('menu-trigger');
    const mobileNav = document.getElementById('mobile-nav');
    const navLinks = mobileNav.querySelectorAll('a');

    if (menuTrigger && mobileNav) {
        menuTrigger.addEventListener('click', () => {
            menuTrigger.classList.toggle('is-active');
            mobileNav.classList.toggle('is-active');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuTrigger.classList.remove('is-active');
                mobileNav.classList.remove('is-active');
            });
        });
    }

    // Infinite Carousel Logic
    const carousel = document.querySelector('.p-gallery__carousel');
    if (carousel) {
        const items = Array.from(carousel.children);
        items.forEach(item => {
            const clone = item.cloneNode(true);
            carousel.appendChild(clone);
        });

        // Duplicate again for smooth infinite feel if screen is wide
        items.forEach(item => {
            const clone = item.cloneNode(true);
            carousel.appendChild(clone);
        });

        let scrollPos = 0;
        const speed = 0.5; // Slower speed for elegance

        function animateCarousel() {
            scrollPos += speed;
            if (scrollPos >= carousel.scrollWidth / 3) { // Adjusted based on duplication
                scrollPos = 0;
            }
            carousel.style.transform = `translateX(-${scrollPos}px)`;
            requestAnimationFrame(animateCarousel);
        }
        animateCarousel();
    }

    // Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('is-visible');
            } else {
                backToTopButton.classList.remove('is-visible');
            }
        });

        // Scroll to top when clicked
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- MicroCMS Voice Fetch ---
    const voiceList = document.getElementById('voice-list');
    if (voiceList) {
        // ↓ MicroCMS情報（正しいサービスID）
        const SERVICE_ID = 'wys20tvzwf';  // 正しいサービスID
        const API_KEY = 'MEzYNUnrfbhRgQG62Eq01bU7NxW0fuYDvYcm';

        fetch(`https://${SERVICE_ID}.microcms.io/api/v1/voice?limit=3`, {
            headers: {
                'X-MICROCMS-API-KEY': API_KEY
            }
        })
            .then(response => {
                console.log('Response Status:', response.status);
                console.log('Response OK:', response.ok);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('MicroCMS Data:', data);

                // データがない場合
                if (!data.contents || data.contents.length === 0) {
                    voiceList.innerHTML = '<p>現在、お客様の声はありません。</p>';
                    return;
                }

                let html = '';
                data.contents.forEach(item => {
                    // 画像がない場合のダミー画像設定（必要なら変更してください）
                    const imgUrl = item.image ? item.image.url : 'https://placehold.jp/600x400.png?text=NoImage';

                    // 元のデザインクラスをそのまま適用
                    // ポイント: 'js-fade-up' に加えて 'is-visible' もつけることで、読み込み完了と同時に表示させます
                    html += `
                    <article class="p-voice__item js-fade-up is-visible">
                        <div class="p-voice__img-wrapper">
                            <img src="${imgUrl}" class="p-voice__img" alt="${item.meta}">
                        </div>
                        <h3 class="p-voice__title">${item.title}</h3>
                        <p class="p-voice__meta">${item.meta}</p>
                    </article>
                `;
                });
                voiceList.innerHTML = html;
            })
            .catch(error => {
                console.error('MicroCMS Error:', error);
                voiceList.innerHTML = `<p>読み込みに失敗しました。(${error.message})</p>`;
            });
    }
});