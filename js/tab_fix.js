// 탭 및 스와이퍼 수정 스크립트
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔧 탭 수정 스크립트 로드');

    // 3개의 탭이 모두 있는지 확인
    setTimeout(() => {
        const tabs = document.querySelectorAll('.title_list');
        const slides = document.querySelectorAll('.noti_swiper_con .swiper-slide');

        console.log(`발견된 탭 수: ${tabs.length}`);
        console.log(`발견된 슬라이드 수: ${slides.length}`);

        if (tabs.length === 3 && slides.length === 3) {
            console.log('✅ 모든 탭과 슬라이드가 발견됨');

            // wedding.goNoticeSlide 함수가 없다면 추가
            if (typeof window.wedding === 'undefined') {
                window.wedding = {};
            }

            if (typeof window.wedding.goNoticeSlide === 'undefined') {
                console.log('🔧 goNoticeSlide 함수 추가');

                window.wedding.goNoticeSlide = function(index) {
                    console.log(`탭 ${index} 클릭됨`);

                    // 모든 탭 비활성화
                    tabs.forEach(tab => tab.classList.remove('active'));
                    slides.forEach(slide => slide.style.display = 'none');

                    // 선택된 탭 활성화
                    if (tabs[index]) {
                        tabs[index].classList.add('active');
                    }
                    if (slides[index]) {
                        slides[index].style.display = 'block';
                    }

                    console.log(`탭 ${index} 활성화 완료`);
                };
            }

            // 초기 상태 설정 (첫 번째 탭 활성화)
            tabs.forEach((tab, i) => {
                tab.classList.remove('active');
                if (i === 0) tab.classList.add('active');
            });

            slides.forEach((slide, i) => {
                slide.style.display = i === 0 ? 'block' : 'none';
            });

            console.log('✅ 탭 초기화 완료');
        } else {
            console.log('❌ 탭 또는 슬라이드가 부족함');
        }
    }, 2000);
});

// jQuery 로드 후에도 실행
if (typeof jQuery !== 'undefined') {
    jQuery(document).ready(function() {
        setTimeout(() => {
            // Swiper 재초기화
            if (typeof Swiper !== 'undefined') {
                console.log('🔄 Swiper 재초기화 시도');

                const titleSwiper = document.querySelector('#nSwiper1');
                const contentSwiper = document.querySelector('#nSwiper2');

                if (titleSwiper && contentSwiper) {
                    try {
                        // 기존 스와이퍼 제거
                        if (titleSwiper.swiper) titleSwiper.swiper.destroy();
                        if (contentSwiper.swiper) contentSwiper.swiper.destroy();

                        // 새로운 스와이퍼 초기화 (모든 탭이 보이도록)
                        new Swiper('#nSwiper1', {
                            slidesPerView: 3,
                            spaceBetween: 5,
                            freeMode: true,
                            centeredSlides: false,
                            allowTouchMove: true
                        });

                        new Swiper('#nSwiper2', {
                            slidesPerView: 1,
                            spaceBetween: 0,
                            allowTouchMove: false
                        });

                        console.log('✅ Swiper 재초기화 완료');
                    } catch (e) {
                        console.log('❌ Swiper 재초기화 실패:', e);
                    }
                }
            }
        }, 3000);
    });
}