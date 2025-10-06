// 로컬 방명록 데이터 (실제 API 응답과 동일한 구조)
const localGuestbookData = {
    "status": "OK",
    "message": "",
    "data": [
        {
            "id": 132685,
            "invitationId": 74458,
            "name": "서명석",
            "content": "못가서 아쉽네요 두 분 다 멋져보여요. 행복한 날들 보내시고 항상 응원할꼐요!",
            "isDel": false,
            "dateTime": "2025.09.12 16:35"
        },
        {
            "id": 129501,
            "invitationId": 74458,
            "name": "김민용",
            "content": "준희님~ 결혼 축하드립니다. :) ",
            "isDel": false,
            "dateTime": "2025.09.06 10:05"
        },
        {
            "id": 129487,
            "invitationId": 74458,
            "name": "박장효",
            "content": "오늘 결혼식 갔어야 했는데 학교 일 때문에 가지를 못하네요..ㅠㅠ\r\n\r\n교회에서 뵈면 찐하게 축하해드릴게요~\r\n주님 안에서 축복합니다 ^^",
            "isDel": false,
            "dateTime": "2025.09.06 09:07"
        },
        {
            "id": 129455,
            "invitationId": 74458,
            "name": "엄마친구 성명순 ",
            "content": "드뎌 은정이가 결혼을~~\r\n우리 딸 결혼 할 때 \r\n폐백 받으면서 한 말이야\r\n\"살면서 좋은 일만 있을까? \r\n좀 힘들다 싶을 때 오늘 참석해서 \r\n축해 해준 하객들 생각해, 잘 살아 \"\r\n",
            "isDel": false,
            "dateTime": "2025.09.06 06:36"
        },
        {
            "id": 129413,
            "invitationId": 74458,
            "name": "임대찬",
            "content": "오~ 이제 12시간 남았네요.\r\n제가 다 떨리는 것 같아요. 😅\r\n예쁜 커플, 예쁘게 사세요~ 🫶",
            "isDel": false,
            "dateTime": "2025.09.05 23:32"
        },
        {
            "id": 129373,
            "invitationId": 74458,
            "name": "상희",
            "content": "같은날 결혼식이라 참석 못해서 \r\n너무 아쉽고 섭섭하지만 \r\n이 또한 기쁘게 생각해보자구😍\r\n행복하게 잘살아!!!❤️❤️❤️",
            "isDel": false,
            "dateTime": "2025.09.05 21:54"
        },
        {
            "id": 129325,
            "invitationId": 74458,
            "name": "임흥빈",
            "content": "신부님 너무 예쁘다~~~\r\n20대 중반에 뵙고 10년 가까이 본적이 없지만 20대 때 준희도 그렇고 준희의 새신부의 모습도 그대로 기억하고 있는데 진짜 20대 때보다 더 아름다운 30대의 모습을 하고 있네요. 우리 준희가 많이 쪄서 죄송합니다. 나중에 청주에서 시간 되시면 한 번 같이 보시죠!!ㅎㅎㅎ",
            "isDel": false,
            "dateTime": "2025.09.05 20:27"
        },
        {
            "id": 129000,
            "invitationId": 74458,
            "name": "갈웜남",
            "content": "행봌하세요 재히 오빠님ㄹㅇ존잘남",
            "isDel": false,
            "dateTime": "2025.09.05 10:37"
        },
        {
            "id": 127564,
            "invitationId": 74458,
            "name": "임수혁",
            "content": "회사에서 늘 밝은 에너지를 주는 NIA 엔돌핀 은정 책임님~~!\r\n결혼 진심으로 축하합니다!!! 두 사람이 함께하는 모든 날들이 행복과 사랑으로 가득하길 바랍니다~~!  ",
            "isDel": false,
            "dateTime": "2025.09.02 10:25"
        },
        {
            "id": 124482,
            "invitationId": 74458,
            "name": "한보람",
            "content": "축하행❤️❤️❤️❤️",
            "isDel": false,
            "dateTime": "2025.08.25 19:54"
        },
        {
            "id": 123242,
            "invitationId": 74458,
            "name": "이명종",
            "content": "은정 누나 준희형 진짜 오랜 연애 끝에 결혼 진심으로 축하해 행복하게 잘살아🎉😊🎈",
            "isDel": false,
            "dateTime": "2025.08.22 21:29"
        },
        {
            "id": 120867,
            "invitationId": 74458,
            "name": "이혜진",
            "content": "알콩달콩 잘 살기를 기도합니다!\r\n축하해요♡♡",
            "isDel": false,
            "dateTime": "2025.08.17 08:30"
        },
        {
            "id": 119494,
            "invitationId": 74458,
            "name": "임재근",
            "content": "준희야 결혼 축하한다\r\n예쁜색시 만나서 알콩달콩 예쁘게 잘살아라\r\n결혼을 진심으로 축하한다\r\n결손식날 얼굴보도록하자.\r\n\r\n  \r\n",
            "isDel": false,
            "dateTime": "2025.08.13 07:45"
        },
        {
            "id": 119293,
            "invitationId": 74458,
            "name": "정선필",
            "content": "서로 사랑하고\r\n서로 이해하고\r\n끝까지 행복해라",
            "isDel": false,
            "dateTime": "2025.08.12 17:26"
        },
        {
            "id": 118843,
            "invitationId": 74458,
            "name": "오명륜",
            "content": "축하해요!\r\n너무 예쁘네요. \r\n하루하루 더 행복한 날들을 만들어 가길!\r\n건강하고 평안하길!\r\n다시 한 번 더 \r\n축하합니다.!",
            "isDel": false,
            "dateTime": "2025.08.11 17:24"
        },
        {
            "id": 118219,
            "invitationId": 74458,
            "name": "표정민",
            "content": "아름다운 사람들의 결혼\r\n 너무너무 축하합니다!\r\n   잘살자~~~~~",
            "isDel": false,
            "dateTime": "2025.08.09 21:37"
        },
        {
            "id": 116129,
            "invitationId": 74458,
            "name": "우다희",
            "content": "한없이 예쁘기만 했던 두사람이 하나가 되어 같은 길을 가기로 한 영원한 사랑의 의리를 응원합니다♡",
            "isDel": false,
            "dateTime": "2025.08.04 21:28"
        },
        {
            "id": 116117,
            "invitationId": 74458,
            "name": "우송희",
            "content": "초등학교 2학년때부터 교회에서 같이 자란 은정아.\r\n너의 결혼식을 보니 마음이 너~~무 좋구나. \r\n오래 기다린만큼 오래 더 오래 많이 행복한 결혼생활이 되길 기도할게:) 🙏 💕 😊 사랑한다 친구야.",
            "isDel": false,
            "dateTime": "2025.08.04 20:48"
        },
        {
            "id": 116044,
            "invitationId": 74458,
            "name": "갓윤정",
            "content": "언니 너무 예뻐요 축하해요🎉🎉",
            "isDel": false,
            "dateTime": "2025.08.04 18:14"
        },
        {
            "id": 114750,
            "invitationId": 74458,
            "name": "이화희",
            "content": "준희 은정 진심으로 축하해 행복한 나날되길 늘 기원할께",
            "isDel": false,
            "dateTime": "2025.07.31 22:25"
        },
        {
            "id": 114536,
            "invitationId": 74458,
            "name": "김동화2",
            "content": "ㅊㅋㅊㅋ",
            "isDel": false,
            "dateTime": "2025.07.31 10:08"
        },
        {
            "id": 114320,
            "invitationId": 74458,
            "name": "김동화",
            "content": "ㅊㅋㅊㅋ",
            "isDel": false,
            "dateTime": "2025.07.30 12:18"
        }
    ],
    "recordsTotal": null
};

// 방명록 데이터를 로드하는 함수
function loadLocalGuestbook() {
    console.log('Loading local guestbook data...');

    if (typeof window.guestbook !== 'undefined' && window.guestbook.loadList) {
        console.log('Found existing guestbook object, overriding loadList function');
        // 기존 방명록 로딩 함수가 있다면 로컬 데이터로 대체
        const originalLoadList = window.guestbook.loadList;
        window.guestbook.loadList = function() {
            // 로컬 데이터를 사용하여 방명록 렌더링
            if (typeof window.guestbook.render === 'function') {
                console.log('Using existing guestbook.render function');
                window.guestbook.render(localGuestbookData.data);
            } else {
                console.log('No guestbook.render function found, using manual rendering');
                // 수동으로 방명록 HTML 생성
                renderGuestbookManually();
            }
        };
        // 즉시 새로운 함수 실행
        window.guestbook.loadList();
    } else {
        console.log('No existing guestbook object found, using direct rendering');
        // 직접 방명록 렌더링
        renderGuestbookManually();
    }
}

// 수동으로 방명록을 렌더링하는 함수
function renderGuestbookManually() {
    console.log('Attempting to render guestbook manually...');
    const guestbookContainer = document.querySelector('#guestbookList');

    if (!guestbookContainer) {
        console.log('Guestbook container #guestbookList not found!');
        return;
    }

    console.log('Found guestbook container, rendering', localGuestbookData.data.length, 'items');

    let html = '';
    localGuestbookData.data.forEach(function(item) {
        // \r\n을 <br>로 변환하여 줄바꿈 처리
        const formattedContent = item.content.replace(/\r\n/g, '<br>');

        html += `
            <li>
                <div class="top_box">
                    <span class="name">
                        ${item.name}
                    </span>
                    <span class="date">
                        ${item.dateTime}
                    </span>
                </div>
                <div class="bottom_box">
                    <div class="contents">
                        ${formattedContent}
                    </div>
                </div>
            </li>
        `;
    });

    guestbookContainer.innerHTML = html;
    console.log('Guestbook rendered successfully');
}

// 재시도 함수
function retryGuestbookLoad(attempt = 1, maxAttempts = 5) {
    console.log(`Guestbook load attempt ${attempt}/${maxAttempts}`);

    const guestbookContainer = document.querySelector('#guestbookList');
    if (guestbookContainer && guestbookContainer.children.length === 0) {
        console.log('Guestbook container found but empty, loading data...');
        loadLocalGuestbook();

        // 렌더링 후 확인
        setTimeout(() => {
            if (guestbookContainer.children.length === 0 && attempt < maxAttempts) {
                console.log('Guestbook still empty, retrying...');
                retryGuestbookLoad(attempt + 1, maxAttempts);
            } else if (guestbookContainer.children.length > 0) {
                console.log('Guestbook loaded successfully!');
            }
        }, 500);
    } else if (!guestbookContainer && attempt < maxAttempts) {
        console.log('Guestbook container not found, retrying...');
        setTimeout(() => retryGuestbookLoad(attempt + 1, maxAttempts), 1000);
    } else if (guestbookContainer && guestbookContainer.children.length > 0) {
        console.log('Guestbook already loaded');
    }
}

// 페이지 로드 후 방명록 데이터 로드
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => retryGuestbookLoad(), 1000);
});

// jQuery가 로드된 후에도 실행
if (typeof jQuery !== 'undefined') {
    jQuery(document).ready(function() {
        setTimeout(() => retryGuestbookLoad(), 1500);
    });
}

// 윈도우 로드 후에도 시도
window.addEventListener('load', function() {
    setTimeout(() => retryGuestbookLoad(), 2000);
});