// util.js - 유틸리티 함수들

// 비디오 설정
function setupVideo() {
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo && heroVideo.querySelector('source')) {
        heroVideo.style.display = 'block';
        const imagePlaceholder = document.querySelector('.hero-image-placeholder');
        if (imagePlaceholder) {
            imagePlaceholder.style.display = 'none';
        }
        
        heroVideo.addEventListener('loadeddata', () => {
            heroVideo.play().catch(err => console.log('비디오 자동 재생 실패:', err));
        });
    }
}

// Vanilla Tilt 설정
function setupTiltEffect() {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".stat-item, .achievement-item"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.05
        });
    }
}


// 사인 이미지에 Vanilla-Tilt 효과 초기화
function initSignatureTilt() {
    const heroSignature = document.querySelector('.hero-signature-wrapper');
    if (heroSignature && typeof VanillaTilt !== 'undefined') {
        if (heroSignature.vanillaTilt) {
            heroSignature.vanillaTilt.destroy();
        }
        
        const tiltTarget = heroSignature.querySelector('.hero-signature-svg, .hero-signature-img-fallback, .hero-signature-img');
        if (tiltTarget) {
            VanillaTilt.init(tiltTarget, {
                max: 10,
                speed: 400,
                glare: true,
                "max-glare": 0.2,
                scale: 1.0,
                perspective: 1000,
                transition: true,
                gyroscope: false,
                reset: true
            });
        } else {
            VanillaTilt.init(heroSignature, {
                max: 5,
                speed: 400,
                glare: false,
                scale: 1.0,
                perspective: 1000,
                transition: true,
                gyroscope: false,
                reset: true
            });
        }
    }
}