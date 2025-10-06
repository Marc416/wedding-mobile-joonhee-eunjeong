// 실시간 D-Day 카운터
class WeddingCounter {
    constructor() {
        this.weddingDate = new Date('2025-09-06T11:50:00');
        this.updateInterval = null;
        this.init();
    }

    init() {
        console.log('🕒 실시간 카운터 초기화');
        this.updateCounter();
        this.startInterval();
    }

    startInterval() {
        // 1초마다 업데이트
        this.updateInterval = setInterval(() => {
            this.updateCounter();
        }, 1000);
    }

    updateCounter() {
        const now = new Date();
        const timeDiff = this.weddingDate - now;

        if (timeDiff > 0) {
            // 결혼식 전
            this.showBeforeDday(timeDiff);
        } else {
            // 결혼식 후
            this.showAfterDday(Math.abs(timeDiff));
        }
    }

    showBeforeDday(timeDiff) {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        // DOM 업데이트
        this.updateElement('#untilDays', `${days}일`);
        this.updateElement('#untilHours', `${hours}시간`);
        this.updateElement('#untilMinutes', `${minutes}분`);
        this.updateElement('#untilSeconds', `${seconds}초`);

        // 표시/숨김 제어
        this.showElement('#beforeDday');
        this.hideElement('#afterDday');
    }

    showAfterDday(timeDiff) {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

        this.updateElement('#dday', days);

        // 표시/숨김 제어
        this.hideElement('#beforeDday');
        this.showElement('#afterDday');
    }

    updateElement(selector, content) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }

    showElement(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.style.display = 'block';
        }
    }

    hideElement(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.style.display = 'none';
        }
    }

    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }
}

// 페이지 로드 후 카운터 시작
let weddingCounter = null;

document.addEventListener('DOMContentLoaded', function() {
    // 기존 카운터가 있다면 제거
    if (weddingCounter) {
        weddingCounter.destroy();
    }

    // D-Day 섹션이 있는지 확인
    const ddaySection = document.querySelector('[var="isDDay"]');
    if (ddaySection) {
        console.log('📅 D-Day 섹션 발견, 실시간 카운터 시작');
        weddingCounter = new WeddingCounter();
    }
});

// jQuery가 로드된 후에도 실행
if (typeof jQuery !== 'undefined') {
    jQuery(document).ready(function() {
        setTimeout(() => {
            if (!weddingCounter) {
                const ddaySection = document.querySelector('[var="isDDay"]');
                if (ddaySection) {
                    console.log('📅 jQuery 후 D-Day 카운터 시작');
                    weddingCounter = new WeddingCounter();
                }
            }
        }, 1000);
    });
}

// 윈도우 종료 시 정리
window.addEventListener('beforeunload', function() {
    if (weddingCounter) {
        weddingCounter.destroy();
    }
});