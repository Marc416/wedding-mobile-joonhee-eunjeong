// 배경음악 자동재생 스크립트
document.addEventListener('DOMContentLoaded', function() {
    // 페이지 로드 후 약간의 지연을 두고 실행
    setTimeout(function() {
        const bgm = document.getElementById('bgm');
        const musicBox = document.querySelector('.user_music_box');
        const musicBtnBox = document.querySelector('.music_btn_box');

        if (bgm && musicBox && musicBtnBox) {
            // 음악 컨트롤 버튼들을 표시
            const muteBtn = musicBtnBox.querySelector('.xi-volume-off2');
            const playBtn = musicBtnBox.querySelector('.xi-music2');

            if (muteBtn && playBtn) {
                muteBtn.style.display = 'block';
                playBtn.style.display = 'none';
            }

            // 배경음악 설정
            bgm.volume = 0.2; // 볼륨 설정 (20%)
            bgm.loop = true;

            // 사용자 상호작용 후 자동재생
            function tryAutoplay() {
                const playPromise = bgm.play();

                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        console.log('배경음악이 자동으로 시작되었습니다.');
                        // 음악 재생 상태 표시
                        if (muteBtn) muteBtn.style.display = 'none';
                        if (playBtn) playBtn.style.display = 'block';
                    }).catch(error => {
                        console.log('배경음악 자동재생이 차단되었습니다. 사용자가 직접 재생해야 합니다.');
                        // 음악 준비 완료 메시지 표시
                        const musicMessage = musicBox.querySelector('p');
                        if (musicMessage) {
                            musicMessage.style.display = 'block';
                            musicMessage.textContent = '🎵 배경음악을 재생하려면 화면을 터치하세요';
                        }
                    });
                }
            }

            // 페이지 클릭/터치 시 음악 재생 시도
            function handleUserInteraction() {
                tryAutoplay();
                // 이벤트 리스너 제거 (한 번만 실행)
                document.removeEventListener('click', handleUserInteraction);
                document.removeEventListener('touchstart', handleUserInteraction);
                document.removeEventListener('keydown', handleUserInteraction);
            }

            // 사용자 상호작용 이벤트 리스너 추가
            document.addEventListener('click', handleUserInteraction);
            document.addEventListener('touchstart', handleUserInteraction);
            document.addEventListener('keydown', handleUserInteraction);

            // 즉시 재생 시도 (일부 브라우저에서는 작동할 수 있음)
            tryAutoplay();
        }
    }, 1000);
});

// 기존 bgm 객체가 있다면 확장
if (typeof window.bgm === 'undefined') {
    window.bgm = {
        play: function() {
            const audio = document.getElementById('bgm');
            if (audio) {
                audio.volume = 0.2;
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        // 버튼 상태 업데이트
                        const muteBtn = document.querySelector('.xi-volume-off2');
                        const playBtn = document.querySelector('.xi-music2');
                        if (muteBtn) muteBtn.style.display = 'none';
                        if (playBtn) playBtn.style.display = 'block';
                    }).catch(console.error);
                }
            }
        },
        stop: function() {
            const audio = document.getElementById('bgm');
            if (audio) {
                audio.pause();
                audio.currentTime = 0;
                // 버튼 상태 업데이트
                const muteBtn = document.querySelector('.xi-volume-off2');
                const playBtn = document.querySelector('.xi-music2');
                if (muteBtn) muteBtn.style.display = 'block';
                if (playBtn) playBtn.style.display = 'none';
            }
        }
    };
}