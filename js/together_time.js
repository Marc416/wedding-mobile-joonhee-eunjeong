// 함께한 시간 계산 및 실시간 업데이트
class TogetherTimeCounter {
    constructor() {
        this.startDate = new Date('2014-05-07T00:00:00');
        this.updateInterval = null;
        this.init();
    }

    init() {
        console.log('💕 함께한 시간 카운터 초기화');
        this.updateTime();
        this.startInterval();
    }

    startInterval() {
        // 1초마다 업데이트
        this.updateInterval = setInterval(() => {
            this.updateTime();
        }, 1000); // 1초마다 업데이트
    }

    updateTime() {
        const now = new Date();
        const start = this.startDate;

        // 년, 월, 일, 시, 분, 초 계산
        let years = now.getFullYear() - start.getFullYear();
        let months = now.getMonth() - start.getMonth();
        let days = now.getDate() - start.getDate();
        let hours = now.getHours() - start.getHours();
        let minutes = now.getMinutes() - start.getMinutes();
        let seconds = now.getSeconds() - start.getSeconds();

        // 음수 처리 (역순 계산)
        if (seconds < 0) {
            seconds += 60;
            minutes--;
        }
        if (minutes < 0) {
            minutes += 60;
            hours--;
        }
        if (hours < 0) {
            hours += 24;
            days--;
        }
        if (days < 0) {
            // 이전 달의 마지막 날을 구해서 더함
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months--;
        }
        if (months < 0) {
            months += 12;
            years--;
        }

        // 텍스트 구성
        let displayText = '';

        if (years > 0) {
            displayText += `${years}년 `;
        }
        if (months > 0) {
            displayText += `${months}개월 `;
        }
        if (days > 0) {
            displayText += `${days}일 `;
        }
        if (hours > 0) {
            displayText += `${hours}시간 `;
        }
        if (minutes > 0) {
            displayText += `${minutes}분 `;
        }
        displayText += `${seconds}초`;

        // DOM 업데이트
        const ourDateElement = document.querySelector('.our_date');
        if (ourDateElement) {
            ourDateElement.textContent = displayText;
            console.log(`💕 함께한 시간 업데이트: ${displayText}`);
        }
    }

    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }
}

// 페이지 로드 후 함께한 시간 카운터 시작
let togetherTimeCounter = null;

document.addEventListener('DOMContentLoaded', function() {
    // 기존 카운터가 있다면 제거
    if (togetherTimeCounter) {
        togetherTimeCounter.destroy();
    }

    // 함께한 시간 섹션이 있는지 확인
    const togetherSection = document.querySelector('.our_date');
    if (togetherSection) {
        console.log('💕 함께한 시간 섹션 발견, 카운터 시작');
        togetherTimeCounter = new TogetherTimeCounter();
    }
});

// jQuery가 로드된 후에도 실행
if (typeof jQuery !== 'undefined') {
    jQuery(document).ready(function() {
        setTimeout(() => {
            if (!togetherTimeCounter) {
                const togetherSection = document.querySelector('.our_date');
                if (togetherSection) {
                    console.log('💕 jQuery 후 함께한 시간 카운터 시작');
                    togetherTimeCounter = new TogetherTimeCounter();
                }
            }
        }, 1000);
    });
}

// 윈도우 종료 시 정리
window.addEventListener('beforeunload', function() {
    if (togetherTimeCounter) {
        togetherTimeCounter.destroy();
    }
});