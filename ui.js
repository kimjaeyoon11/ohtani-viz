// ui.js - UI 인터랙션 및 네비게이션 로직 통합

// 1. 네비게이션 메뉴 설정 (열기/닫기 + 클릭 시 스크롤 이동)
function setupNavigationMenu() {
    const navHam = document.querySelector('.nav-ham');
    const navMenu = document.querySelector('.nav-menu-w');
    const navLinks = document.querySelectorAll('.nav-menu-link-w, .nav-name-link, .nav-logo-link'); 
    const navOverlay = document.querySelector('.nav-menu-bg');
    
    let menuTl = gsap.timeline({ paused: true, reversed: true });

    menuTl
        .to('.nav-menu-link-w', { 
            y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' 
        })
        .to('.nav-menu-social-link', { 
            y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' 
        }, "-=0.6");

    gsap.set('.nav-menu-link-w', { y: 50, opacity: 0 });
    gsap.set('.nav-menu-social-link', { y: 20, opacity: 0 });

    const openMenu = () => {
        navHam.classList.add('active');
        navMenu.classList.add('active');
        document.body.classList.add('menu-open');
        navHam.setAttribute('aria-expanded', 'true');
        if (typeof lenis !== 'undefined' && lenis) lenis.stop();
        menuTl.play();
    };

    const closeMenu = (immediate = false) => {
        navHam.classList.remove('active');
        navHam.setAttribute('aria-expanded', 'false');
        
        if (immediate && typeof lenis !== 'undefined' && lenis) lenis.start();

        menuTl.reverse().then(() => {
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
            if (!immediate && typeof lenis !== 'undefined' && lenis) lenis.start();
        });
    };

    if (navHam && navMenu) {
        navHam.addEventListener('click', () => {
            const isActive = navHam.classList.contains('active');
            if (!isActive) openMenu();
            else closeMenu();
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');

            if (navHam.classList.contains('active')) closeMenu(true); 

            if (typeof lenis !== 'undefined') {
                if (!targetId || targetId === '#') {
                    lenis.scrollTo(0, { duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
                } else {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        lenis.scrollTo(targetElement, { offset: 0, duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
                    }
                }
            } else {
                if (!targetId || targetId === '#') window.scrollTo({ top: 0, behavior: 'smooth' });
                else document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (navOverlay) navOverlay.addEventListener('click', () => closeMenu(false));
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navHam.classList.contains('active')) closeMenu(false);
    });
}

// 2. 스크롤 스파이
function setupChapterNavigation() {

    const sections = document.querySelectorAll('section[data-chapter], .hero-section');
    const navLinks = document.querySelectorAll('.nav-menu-link-w');

    function onScroll() {
        // 화면 높이의 40% 지점을 '감지선'으로 설정 (눈높이 쯤)
        const triggerPoint = window.innerHeight * 0.4;
        let currentChapter = 'home'; // 기본값

        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            
            if (rect.top <= triggerPoint && rect.bottom > triggerPoint) {
                if (section.classList.contains('hero-section')) {
                    currentChapter = 'home';
                } else {
                    currentChapter = section.getAttribute('data-chapter');
                }
            }
        });

        if (window.scrollY < 100) currentChapter = 'home';

        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('data-chapter') === currentChapter) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', onScroll);
    onScroll(); // 로드 시 한번 실행
}


// 4. 스크롤 페이드인 애니메이션
function setupFadeInAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in-section');
    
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
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}