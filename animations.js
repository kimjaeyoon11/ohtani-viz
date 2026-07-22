// animations.js - GSAP 애니메이션 관련 코드 통합

// [메인] GSAP 애니메이션 설정 및 실행 함수
function setupGSAPAnimations() {
    const heroSection = document.querySelector('.hero-section');
    const heroVideo = document.querySelector('.hero-video');
    const heroVideoContainer = document.querySelector('.hero-background');
    const heroTextOverlay = document.querySelector('.hero-text-overlay');
    const heroSignature = document.querySelector('.hero-signature-wrapper');
    const chapter1 = document.querySelector('#chapter-1');

    if (!heroSection) return;

    // 1. Hero 섹션 스크롤 애니메이션
    const heroTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "+=600vh",
            scrub: 1,
            pin: true,
        }
    });

    if (heroVideoContainer) {
        heroTimeline.to(heroVideoContainer, { scale: 0.3, duration: 5.0, ease: "power2.inOut", transformOrigin: "center center" });
    }
    if (heroVideo) {
        heroTimeline.to(heroVideo, { filter: "grayscale(100%)", duration: 5.0, ease: "power2.inOut" }, 0);
    }
    if (heroTextOverlay) {
        heroTimeline.to(heroTextOverlay, { opacity: 0, scale: 0.3, duration: 5.0, ease: "power2.inOut" }, 0);
    }

    const navNameLink = document.querySelector('.nav-name-link');
    const navNameText = document.querySelectorAll('.nav-name-first, .nav-name-last');
    if (navNameLink) {
        heroTimeline.to(navNameLink, { scale: 0.75, duration: 5.0, ease: "power2.inOut", transformOrigin: "left top" }, 0);
        if (navNameText.length > 0) {
            heroTimeline.to(navNameText, { color: "#ffffff", textShadow: "none", duration: 5.0, ease: "power2.inOut" }, 0);
        }
    }
    
    const navLogoLink = document.querySelector('.nav-logo-link');
    if (navLogoLink) {
        heroTimeline.to(navLogoLink, { scale: 0.3, opacity: 0, duration: 5.0, ease: "power2.inOut", transformOrigin: "center top" }, 0);
    }

    if (heroSignature) {
        heroTimeline.to(heroSignature, {
            opacity: 1, scale: 1, duration: 1.5, ease: "power2.out",
            onComplete: () => { if (typeof initSignatureTilt === 'function') initSignatureTilt(); }
        }, 2.5);
    }

    const fadeInSections = document.querySelectorAll('.fade-in-section');
    fadeInSections.forEach(section => {
        ScrollTrigger.create({ trigger: section, start: "top 80%", onEnter: () => section.classList.add('is-visible'), once: true });
    });

    if (chapter1) {
        gsap.fromTo(chapter1, { opacity: 0, y: 100 }, {
            opacity: 1, y: 0, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: chapter1, start: "top 80%", end: "top 50%", toggleActions: "play none none reverse" }
        });
    }
    
    setupHorizontalScrollWithGSAP();
    renderStats();
    setupDualSection();

    const otherChapters = document.querySelectorAll('.chapter-section:not(#chapter-1):not(.dual-wielder-section):not(#chapter-4)');
    otherChapters.forEach((chapter) => {
        gsap.fromTo(chapter, { opacity: 0, y: 50 }, {
            opacity: 1, y: 0, duration: 1, ease: "power2.out",
            scrollTrigger: { trigger: chapter, start: "top 80%", toggleActions: "play none none reverse" }
        });
    });

    setupEndingAnimation();
    
    // ★ 미디어 팬 애니메이션 실행
    setupMediaFanAnimation();
}

/* =================================================================
   [PART 1] 데이터 및 렌더링
   ================================================================= */
const pitcherRecords = [
    { YEAR: 2013, IP:61.2, ERA: "4.23", W: 3,  SO: 46 }, { YEAR: 2014, IP:155.1, ERA: "2.61", W: 11,  SO: 179 },
    { YEAR: 2015, IP:160.2, ERA: "2.24", W: 15,  SO: 196 }, { YEAR: 2016, IP:140.0, ERA: "1.86", W: 10,  SO: 174 },
    { YEAR: 2017, IP:25.1, ERA: "3.20", W: 3,  SO: 29 }, { YEAR: 2018, IP:51.2, ERA: "3.31", W: 4,  SO: 63 },
    { YEAR: 2020, IP:1.2, ERA: "37.80", W: 0, SO: 3 }, { YEAR: 2021, IP:130.1, ERA: "3.18", W: 9,  SO: 156 },
    { YEAR: 2022, IP:166.0, ERA: "2.33", W: 15, SO: 219 }, { YEAR: 2023, IP:132.0, ERA: "3.14", W: 10, SO: 167 },
    { YEAR: 2025, IP:47, ERA: "2.87", W: 1,  SO: 62 }
];
const hitterRecords = [
    { YEAR: 2013, AVG: ".238", HR: 3, RBI: 20,  SB: 10, OPS: 0.643 }, { YEAR: 2014, AVG: ".274", HR: 10, RBI: 31,  SB: 10, OPS: 0.842 },
    { YEAR: 2015, AVG: ".202", HR: 5, RBI: 17,  SB: 10, OPS: 0.628 }, { YEAR: 2016, AVG: ".322", HR: 22, RBI: 67,  SB: 10, OPS: 1.004 },
    { YEAR: 2017, AVG: ".332", HR: 8, RBI: 31,  SB: 10, OPS: 0.942 }, { YEAR: 2018, AVG: ".285", HR: 22, RBI: 61,  SB: 10, OPS: 0.925 },
    { YEAR: 2019, AVG: ".286", HR: 18, RBI: 62,  SB: 12, OPS: 0.848 }, { YEAR: 2020, AVG: ".190", HR: 7,  RBI: 24,  SB: 7, OPS: 0.657 },
    { YEAR: 2021, AVG: ".257", HR: 46, RBI: 100, SB: 26, OPS: 0.964 }, { YEAR: 2022, AVG: ".273", HR: 34, RBI: 95,  SB: 11, OPS: 0.875 },
    { YEAR: 2023, AVG: ".304", HR: 44, RBI: 95,  SB: 20, OPS: 1.066 }, { YEAR: 2024, AVG: ".310", HR: 54, RBI: 130, SB: 59, OPS: 1.036 },
    { YEAR: 2025, AVG: ".282", HR: 55, RBI: 102, SB: 20, OPS: 1.014 }
];

function renderStats() {
    const pBody = document.getElementById('pitcher-data-body');
    if(pBody) {
        let pHtml = '';
        pitcherRecords.forEach(rec => { pHtml += `<tr><td>${rec.YEAR}</td><td>${rec.IP}</td><td>${rec.ERA}</td><td>${rec.W}</td><td>${rec.SO}</td></tr>`; });
        pBody.innerHTML = pHtml;
    }
    const hBody = document.getElementById('hitter-data-body');
    if(hBody) {
        let hHtml = '';
        hitterRecords.forEach(rec => { hHtml += `<tr><td>${rec.YEAR}</td><td>${rec.AVG}</td><td>${rec.HR}</td><td>${rec.RBI}</td><td>${rec.SB}</td><td>${rec.OPS}</td></tr>`; });
        hBody.innerHTML = hHtml;
    }
}

/* =================================================================
   [PART 2] 이도류 섹션
   ================================================================= */
function setupDualSection() {
    const section = document.querySelector('.dual-wielder-section');
    if (!section) return;
    const pitcherContainer = document.querySelector('.pitcher-side');
    const hitterContainer = document.querySelector('.hitter-side');
    const centerContent = document.querySelector('.dual-center-content');
    const pitcherBtn = document.querySelector('.pitcher-btn');
    const hitterBtn = document.querySelector('.hitter-btn');
    const pitcherText = pitcherContainer.querySelector('.bg-text');
    const hitterText = hitterContainer.querySelector('.bg-text');

    let isPitcherOn = false;
    let isHitterOn = false;

    if(pitcherText) gsap.set(pitcherText, { rotation: 90, xPercent: -350, scale: 0.8, autoAlpha: 0.3 });
    if(hitterText) gsap.set(hitterText, { rotation: -90, xPercent: 350, scale: 0.8, autoAlpha: 0.3 });

    const introTl = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 70%", end: "top 20%", scrub: 1.5 } });
    introTl.fromTo(pitcherContainer, { xPercent: -80, opacity: 0 }, { xPercent: -20, opacity: 1, ease: "power2.out" }, 0);
    introTl.fromTo(hitterContainer, { xPercent: 80, opacity: 0 }, { xPercent: 20, opacity: 1, ease: "power2.out" }, 0);
    introTl.fromTo(centerContent, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, ease: "back.out(1.7)" }, 0.2);

    const updateView = () => {
        if (isPitcherOn && isHitterOn) {
            gsap.to([pitcherContainer, hitterContainer], { flex: 1, zIndex: 1, filter: "brightness(1)", overwrite: true, duration: 0.8, ease: "power3.inOut" });
            gsap.to(pitcherText, { rotation: 0, xPercent: 0, yPercent: -300, scale: 1.1, autoAlpha: 1, webkitTextStroke: "2px #00a2ff", filter: "drop-shadow(0 0 20px rgba(0, 162, 255, 0.8))", duration: 0.6 });
            gsap.to(".pitcher-stats", { autoAlpha: 1, duration: 0.5 });
            gsap.to(hitterText, { rotation: 0, xPercent: -50, yPercent: -300, scale: 1.1, autoAlpha: 1, webkitTextStroke: "2px #ff3c00", filter: "drop-shadow(0 0 20px rgba(255, 60, 0, 0.8))", duration: 0.6 });
            gsap.to(".hitter-stats", { autoAlpha: 1, duration: 0.5 });
        } else if (isPitcherOn && !isHitterOn) {
            gsap.to(pitcherContainer, { flex: 6, zIndex: 50, filter: "brightness(1)", overwrite: true, duration: 0.8, ease: "power3.inOut" });
            gsap.to(hitterContainer, { flex: 5, zIndex: 1, filter: "brightness(0.3)", overwrite: true, duration: 0.8 });
            gsap.to(pitcherText, { rotation: 0, xPercent: 0, yPercent: -300, scale: 1.2, autoAlpha: 1, webkitTextStroke: "2px #00a2ff", filter: "drop-shadow(0 0 20px rgba(0, 162, 255, 0.8))", duration: 0.6 });
            gsap.to(".pitcher-stats", { autoAlpha: 1, duration: 0.5 });
            gsap.to(hitterText, { rotation: -90, xPercent: 350, scale: 0.8, autoAlpha: 0.3, webkitTextStroke: "0px transparent", filter: "none", duration: 0.6 });
            gsap.to(".hitter-stats", { autoAlpha: 0, duration: 0.3 });
        } else if (!isPitcherOn && isHitterOn) {
            gsap.to(pitcherContainer, { flex: 5, zIndex: 1, filter: "brightness(0.3)", overwrite: true, duration: 0.8 });
            gsap.to(hitterContainer, { flex: 6, zIndex: 50, filter: "brightness(1)", overwrite: true, duration: 0.8, ease: "power3.inOut" });
            gsap.to(pitcherText, { rotation: 90, xPercent: -350, scale: 0.8, autoAlpha: 0.3, webkitTextStroke: "0px transparent", filter: "none", duration: 0.6 });
            gsap.to(".pitcher-stats", { autoAlpha: 0, duration: 0.3 });
            gsap.to(hitterText, { rotation: 0, xPercent: -50, yPercent: -300, scale: 1.2, autoAlpha: 1, webkitTextStroke: "2px #ff3c00", filter: "drop-shadow(0 0 20px rgba(255, 60, 0, 0.8))", duration: 0.6 });
            gsap.to(".hitter-stats", { autoAlpha: 1, duration: 0.5 });
        } else {
            gsap.to([pitcherContainer, hitterContainer], { flex: 1, zIndex: 1, filter: "brightness(1)", overwrite: true, duration: 0.8, ease: "power3.inOut" });
            gsap.to(pitcherText, { rotation: 90, xPercent: 0, scale: 0.8, autoAlpha: 0, webkitTextStroke: "0px transparent", filter: "none", duration: 0.6 });
            gsap.to(".pitcher-stats", { autoAlpha: 0, duration: 0.5 });
            gsap.to(hitterText, { rotation: -90, xPercent: 0, scale: 1, autoAlpha: 0, webkitTextStroke: "0px transparent", filter: "none", duration: 0.6 });
            gsap.to(".hitter-stats", { autoAlpha: 0, duration: 0.5 });
        }
    };

    pitcherBtn.addEventListener('click', (e) => { e.stopPropagation(); isPitcherOn = !isPitcherOn; updateView(); });
    hitterBtn.addEventListener('click', (e) => { e.stopPropagation(); isHitterOn = !isHitterOn; updateView(); });
    section.addEventListener('click', () => { if(isPitcherOn || isHitterOn) { isPitcherOn = false; isHitterOn = false; updateView(); } });
}

/* =================================================================
   [PART 3] 가로 스크롤 갤러리
   ================================================================= */
function setupHorizontalScrollWithGSAP() {
    const section = document.querySelector('#chapter-1');
    const gallery = document.querySelector('.chapter-image-gallery');
    if (!section || !gallery) return;

    const getScrollAmount = () => {
        const galleryWidth = gallery.scrollWidth;
        const viewportWidth = window.innerWidth;
        return -(galleryWidth - viewportWidth) - (viewportWidth * 0.05);
    };

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section, start: "top top", end: () => `+=${gallery.scrollWidth}`, 
            pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1
        }
    });

    tl.to(gallery, { x: getScrollAmount, ease: "none", duration: 1 });
    tl.to(".global-bg-overlay", { backgroundColor: "rgba(255, 255, 255, 0.8)", ease: "none", duration: 1 }, 0);

    const items = gsap.utils.toArray('.gallery-image-item');
    items.forEach((item, index) => {
        const yMove = index % 2 === 0 ? 100 : -100;
        tl.to(item, { y: yMove, ease: "none", duration: 1 }, 0);
    });
}

/* =================================================================
   [PART 4] 엔딩 섹션 (커튼 + 기차 터널)
   ================================================================= */

function setupEndingAnimation() {
    const section = document.querySelector('.ending-section');
    const dualWielderSection = document.querySelector('.dual-wielder-section');
    const items = gsap.utils.toArray('.tunnel-item');
    const captionText = document.querySelector('.caption-text');
    
    if (!section || !dualWielderSection || items.length === 0) return;

    gsap.set(section, { yPercent: 100 }); 
    
    gsap.to(section, {
        yPercent: 0, 
        ease: "none",
        scrollTrigger: { 
            trigger: dualWielderSection, 
            start: "bottom bottom", 
            end: "bottom top", 
            scrub: 1, 
            anticipatePin: 1 
        }
    });

    // 아이템 초기화 (작고 투명하게)
    items.forEach((item, i) => {
        const isLeft = i % 2 === 0;
        gsap.set(item, { 
            scale: 0.1, 
            opacity: 0, 
            z: 0, 
            xPercent: -50, 
            yPercent: -50, 
            x: isLeft ? -50 : 50, 
            y: 0, 
            rotationY: isLeft ? 15 : -15 
        });
    });

    if(captionText) captionText.innerText = "";

    const tl = gsap.timeline({
        scrollTrigger: { 
            trigger: section, 
            start: "top top", 
            end: "+=7000", 
            pin: true, 
            scrub: 1.5, 
            anticipatePin: 1, 
            invalidateOnRefresh: true 
        }
    });

    // 터널 애니메이션 구성
    items.forEach((item, i) => {
        const isLeft = i % 2 === 0;
        // 끝나는 지점을 화면 밖으로 확실하게 보냄
        const endX = isLeft ? -window.innerWidth * 1.2 : window.innerWidth * 1.2;
        const itemTl = gsap.timeline();

        itemTl.to(item, {
            scale: 8, 
            x: endX, 
            rotationY: 0, 
            duration: 8, 
            ease: "power1.in",
            onStart: () => updateCaption(item.getAttribute('data-caption')),
            onReverseComplete: () => {
                if (i > 0) {
                    const prevText = items[i-1].getAttribute('data-caption');
                    updateCaption(prevText);
                } else {
                    updateCaption("");
                }
            }
        }, 0);

        itemTl.to(item, { opacity: 1, duration: 2, ease: "power1.in" }, 0); 
        itemTl.to(item, { opacity: 0, duration: 2, ease: "power1.out" }, 6); 

        itemTl.add(() => updateCaption(item.getAttribute('data-caption')), 1);

        tl.add(itemTl, i * 5); 
    });

    tl.add(() => updateCaption("LEGEND OF LEGENDS"), "+=2");
    tl.to({}, { duration: 1 }); // 5초 분량의 스크롤 동안 검은 화면 유지

    function updateCaption(text) {
        if (!captionText) return;
        if (!text) { captionText.innerText = ""; return; }
        if (captionText.innerText === text) return;
        gsap.to(captionText, { opacity: 0, duration: 0.2, onComplete: () => {
            captionText.innerText = text;
            gsap.to(captionText, { opacity: 1, duration: 0.2 });
        }});
    }
}
/* =================================================================
   [PART 5] 미디어 팬 애니메이션 (제자리 고정 + 비켜주기)
   ================================================================= */
function setupMediaFanAnimation() {
    gsap.killTweensOf(".media-card");
    gsap.killTweensOf(".media-card-inner");

    const cards = gsap.utils.toArray('.media-card');
    const container = document.querySelector('.media-fan-container');
    
    if (cards.length === 0 || !container) return;

    // 설정값
    const totalCards = cards.length;
    const angleStep = 10; 
    const spacing = 50;   
    const startAngle = -((totalCards - 1) * angleStep) / 2;

    // 초기 배치
    cards.forEach((card, i) => {
        const angle = startAngle + (i * angleStep);
        const offsetX = (i - (totalCards - 1) / 2) * spacing;
        const offsetY = Math.abs(i - (totalCards - 1) / 2) * 20;

        // 껍데기(Wrapper) 위치 고정
        gsap.set(card, {
            rotation: angle,
            x: offsetX,
            y: offsetY,
            z: i * 5, 
            scale: 1, 
            zIndex: i * 5,
            transformOrigin: "center 200%"
        });

        // 알맹이(Inner) 초기화
        const inner = card.querySelector('.media-card-inner');
        if(inner) gsap.set(inner, { y: 0, scale: 1 });

        // 데이터 저장
        card.dataset.origRotation = angle;
        card.dataset.origX = offsetX;
        card.dataset.origY = offsetY;
        card.dataset.origZ = i * 5;
    });

    // 호버 인터랙션
    cards.forEach((card, i) => {
        const inner = card.querySelector('.media-card-inner');

        card.addEventListener('mouseenter', () => {
            // 떨림 방지
            cards.forEach(c => { if (c !== card) c.style.pointerEvents = "none"; });

            // 1) 주인공 카드 (껍데기)
            gsap.to(card, {
                zIndex: 200,
                duration: 0.3,
                overwrite: "auto"
            });
            
            // 2) 주인공 알맹이 (확대 효과)
            if(inner) {
                gsap.to(inner, {
                    y: -40,          
                    scale: 1.15,      
                    boxShadow: "0 30px 60px rgba(0, 90, 156, 0.6)",
                    borderColor: "rgba(255, 255, 255, 1)",
                    duration: 0.3,
                    ease: "back.out(1.2)"
                });
            }

            // 3) 주변 카드 비켜주기
            const pushDistance = 60; // 밀어내는 거리
            cards.forEach((c, j) => {
                if (i !== j) {
                    const direction = j < i ? -1 : 1; 
                    const moveX = parseFloat(c.dataset.origX) + (pushDistance * direction);
                    
                    // 주변 껍데기 이동
                    gsap.to(c, {
                        x: moveX, 
                        duration: 0.4,
                        ease: "power2.out",
                        overwrite: "auto"
                    });
                    
                    // 주변 알맹이 흐리게
                    const cInner = c.querySelector('.media-card-inner');
                    if(cInner) {
                        gsap.to(cInner, { 
                            scale: 0.95, 
                            opacity: 0.6, // 흐려짐
                            duration: 0.4 
                        });
                    }
                }
            });
        });

        card.addEventListener('mouseleave', () => {
            // 이벤트 복구
            cards.forEach(c => c.style.pointerEvents = "auto");

            // 주인공 껍데기 복구
            gsap.to(card, {
                x: card.dataset.origX, // 원래 위치로
                zIndex: card.dataset.origZ,
                duration: 0.5,
                ease: "power2.out",
                overwrite: "auto"
            });
            
            // 주인공 알맹이 복구
            if(inner) {
                gsap.to(inner, {
                    y: 0,
                    scale: 1,
                    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.5)",
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    duration: 0.5,
                    ease: "power2.out"
                });
            }

            // 주변 카드 복구
            cards.forEach((c) => {
                gsap.to(c, {
                    x: c.dataset.origX, // 원래 위치로
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: "auto"
                });
                
                const cInner = c.querySelector('.media-card-inner');
                if(cInner) {
                    gsap.to(cInner, { 
                        scale: 1, 
                        opacity: 1, // 선명하게
                        duration: 0.5 
                    });
                }
            });
        });
    });

    // 등장 애니메이션
    gsap.from(cards, {
        scrollTrigger: { trigger: container, start: "top 85%" },
        y: 800, rotation: 0, opacity: 0, duration: 1.5, stagger: 0.08, ease: "elastic.out(1, 0.8)" 
    });
}