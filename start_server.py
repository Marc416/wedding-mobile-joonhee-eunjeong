#!/usr/bin/env python3
import http.server
import socketserver
import os
import webbrowser
import json
import urllib.parse
from pathlib import Path

# 서버 포트
PORT = 8080

# 현재 스크립트가 있는 디렉토리로 변경
os.chdir(Path(__file__).parent)

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def do_GET(self):
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

    def do_POST(self):
        try:
            # POST 요청 처리
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length) if content_length > 0 else b''

            print(f"📝 POST 요청: {self.path}")

            # API 엔드포인트별 처리
            if self.path.startswith('/api/w/accessLog'):
                self._handle_access_log(post_data)
            elif self.path.startswith('/api/w/guestbook'):
                self._handle_guestbook_api(post_data)
            elif self.path.startswith('/w/guestbook'):
                self._handle_guestbook_modal(post_data)
            else:
                self._send_json_response({'result': True, 'message': 'API 요청이 처리되었습니다.'})

        except Exception as e:
            print(f"❌ POST 요청 처리 오류: {e}")
            self._send_error_response(500, str(e))

    def _handle_access_log(self, post_data):
        """접근 로그 처리"""
        try:
            if post_data:
                data = json.loads(post_data.decode('utf-8'))
                print(f"📊 접근 로그: {data}")
            self._send_json_response({'result': True, 'message': '로그가 기록되었습니다.'})
        except:
            self._send_json_response({'result': True, 'message': '로그 처리 완료'})

    def _handle_guestbook_api(self, post_data):
        """방명록 API 처리"""
        # 실제 방명록 데이터 (전체 22개 메시지)
        guestbook_data = {
            "status": "OK",
            "message": "",
            "data": [
                {
                    "id": 132685,
                    "invitationId": 74458,
                    "name": "서명석",
                    "content": "못가서 아쉽네요 두 분 다 멋져보여요. 행복한 날들 보내시고 항상 응원할꼐요!",
                    "isDel": False,
                    "dateTime": "2025.09.12 16:35"
                },
                {
                    "id": 129501,
                    "invitationId": 74458,
                    "name": "김민용",
                    "content": "준희님~ 결혼 축하드립니다. :) ",
                    "isDel": False,
                    "dateTime": "2025.09.06 10:05"
                },
                {
                    "id": 129487,
                    "invitationId": 74458,
                    "name": "박장효",
                    "content": "오늘 결혼식 갔어야 했는데 학교 일 때문에 가지를 못하네요..ㅠㅠ\r\n\r\n교회에서 뵈면 찐하게 축하해드릴게요~\r\n주님 안에서 축복합니다 ^^",
                    "isDel": False,
                    "dateTime": "2025.09.06 09:07"
                },
                {
                    "id": 129455,
                    "invitationId": 74458,
                    "name": "엄마친구 성명순 ",
                    "content": "드뎌 은정이가 결혼을~~\r\n우리 딸 결혼 할 때 \r\n폐백 받으면서 한 말이야\r\n\"살면서 좋은 일만 있을까? \r\n좀 힘들다 싶을 때 오늘 참석해서 \r\n축해 해준 하객들 생각해, 잘 살아 \"\r\n",
                    "isDel": False,
                    "dateTime": "2025.09.06 06:36"
                },
                {
                    "id": 129413,
                    "invitationId": 74458,
                    "name": "임대찬",
                    "content": "오~ 이제 12시간 남았네요.\r\n제가 다 떨리는 것 같아요. 😅\r\n예쁜 커플, 예쁘게 사세요~ 🫶",
                    "isDel": False,
                    "dateTime": "2025.09.05 23:32"
                },
                {
                    "id": 129373,
                    "invitationId": 74458,
                    "name": "상희",
                    "content": "같은날 결혼식이라 참석 못해서 \r\n너무 아쉽고 섭섭하지만 \r\n이 또한 기쁘게 생각해보자구😍\r\n행복하게 잘살아!!!❤️❤️❤️",
                    "isDel": False,
                    "dateTime": "2025.09.05 21:54"
                },
                {
                    "id": 129325,
                    "invitationId": 74458,
                    "name": "임흥빈",
                    "content": "신부님 너무 예쁘다~~~\r\n20대 중반에 뵙고 10년 가까이 본적이 없지만 20대 때 준희도 그렇고 준희의 새신부의 모습도 그대로 기억하고 있는데 진짜 20대 때보다 더 아름다운 30대의 모습을 하고 있네요. 우리 준희가 많이 쪄서 죄송합니다. 나중에 청주에서 시간 되시면 한 번 같이 보시죠!!ㅎㅎㅎ",
                    "isDel": False,
                    "dateTime": "2025.09.05 20:27"
                },
                {
                    "id": 129000,
                    "invitationId": 74458,
                    "name": "갈웜남",
                    "content": "행봌하세요 재히 오빠님ㄹㅇ존잘남",
                    "isDel": False,
                    "dateTime": "2025.09.05 10:37"
                },
                {
                    "id": 127564,
                    "invitationId": 74458,
                    "name": "임수혁",
                    "content": "회사에서 늘 밝은 에너지를 주는 NIA 엔돌핀 은정 책임님~~!\r\n결혼 진심으로 축하합니다!!! 두 사람이 함께하는 모든 날들이 행복과 사랑으로 가득하길 바랍니다~~!  ",
                    "isDel": False,
                    "dateTime": "2025.09.02 10:25"
                },
                {
                    "id": 124482,
                    "invitationId": 74458,
                    "name": "한보람",
                    "content": "축하행❤️❤️❤️❤️",
                    "isDel": False,
                    "dateTime": "2025.08.25 19:54"
                },
                {
                    "id": 123242,
                    "invitationId": 74458,
                    "name": "이명종",
                    "content": "은정 누나 준희형 진짜 오랜 연애 끝에 결혼 진심으로 축하해 행복하게 잘살아🎉😊🎈",
                    "isDel": False,
                    "dateTime": "2025.08.22 21:29"
                },
                {
                    "id": 120867,
                    "invitationId": 74458,
                    "name": "이혜진",
                    "content": "알콩달콩 잘 살기를 기도합니다!\r\n축하해요♡♡",
                    "isDel": False,
                    "dateTime": "2025.08.17 08:30"
                },
                {
                    "id": 119494,
                    "invitationId": 74458,
                    "name": "임재근",
                    "content": "준희야 결혼 축하한다\r\n예쁜색시 만나서 알콩달콩 예쁘게 잘살아라\r\n결혼을 진심으로 축하한다\r\n결손식날 얼굴보도록하자.\r\n\r\n  \r\n",
                    "isDel": False,
                    "dateTime": "2025.08.13 07:45"
                },
                {
                    "id": 119293,
                    "invitationId": 74458,
                    "name": "정선필",
                    "content": "서로 사랑하고\r\n서로 이해하고\r\n끝까지 행복해라",
                    "isDel": False,
                    "dateTime": "2025.08.12 17:26"
                },
                {
                    "id": 118843,
                    "invitationId": 74458,
                    "name": "오명륜",
                    "content": "축하해요!\r\n너무 예쁘네요. \r\n하루하루 더 행복한 날들을 만들어 가길!\r\n건강하고 평안하길!\r\n다시 한 번 더 \r\n축하합니다.!",
                    "isDel": False,
                    "dateTime": "2025.08.11 17:24"
                },
                {
                    "id": 118219,
                    "invitationId": 74458,
                    "name": "표정민",
                    "content": "아름다운 사람들의 결혼\r\n 너무너무 축하합니다!\r\n   잘살자~~~~~",
                    "isDel": False,
                    "dateTime": "2025.08.09 21:37"
                },
                {
                    "id": 116129,
                    "invitationId": 74458,
                    "name": "우다희",
                    "content": "한없이 예쁘기만 했던 두사람이 하나가 되어 같은 길을 가기로 한 영원한 사랑의 의리를 응원합니다♡",
                    "isDel": False,
                    "dateTime": "2025.08.04 21:28"
                },
                {
                    "id": 116117,
                    "invitationId": 74458,
                    "name": "우송희",
                    "content": "초등학교 2학년때부터 교회에서 같이 자란 은정아.\r\n너의 결혼식을 보니 마음이 너~~무 좋구나. \r\n오래 기다린만큼 오래 더 오래 많이 행복한 결혼생활이 되길 기도할게:) 🙏 💕 😊 사랑한다 친구야.",
                    "isDel": False,
                    "dateTime": "2025.08.04 20:48"
                },
                {
                    "id": 116044,
                    "invitationId": 74458,
                    "name": "갓윤정",
                    "content": "언니 너무 예뻐요 축하해요🎉🎉",
                    "isDel": False,
                    "dateTime": "2025.08.04 18:14"
                },
                {
                    "id": 114750,
                    "invitationId": 74458,
                    "name": "이화희",
                    "content": "준희 은정 진심으로 축하해 행복한 나날되길 늘 기원할께",
                    "isDel": False,
                    "dateTime": "2025.07.31 22:25"
                },
                {
                    "id": 114536,
                    "invitationId": 74458,
                    "name": "김동화2",
                    "content": "ㅊㅋㅊㅋ",
                    "isDel": False,
                    "dateTime": "2025.07.31 10:08"
                },
                {
                    "id": 114320,
                    "invitationId": 74458,
                    "name": "김동화",
                    "content": "ㅊㅋㅊㅋ",
                    "isDel": False,
                    "dateTime": "2025.07.30 12:18"
                }
            ],
            "recordsTotal": None
        }

        print(f"📝 방명록 API 요청 처리: {len(guestbook_data['data'])}개 메시지")
        self._send_json_response(guestbook_data)

    def _handle_guestbook_modal(self, post_data):
        """방명록 모달 요청 처리"""
        print(f"🗨️ 방명록 모달 요청: {self.path}")

        # 간단한 HTML 응답 (모달이 차단되었다는 메시지)
        html_response = """
        <html>
        <head><title>방명록</title></head>
        <body>
            <script>
                alert('로컬 환경에서는 방명록 기능이 제한됩니다.');
                window.close();
            </script>
        </body>
        </html>
        """

        self.send_response(200)
        self.send_header('Content-type', 'text/html; charset=utf-8')
        self.end_headers()
        self.wfile.write(html_response.encode('utf-8'))

    def _send_json_response(self, data, status_code=200):
        """JSON 응답 전송"""
        json_data = json.dumps(data, ensure_ascii=False, indent=2)

        self.send_response(status_code)
        self.send_header('Content-type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        self.wfile.write(json_data.encode('utf-8'))

    def _send_error_response(self, status_code, message):
        """에러 응답 전송"""
        error_data = {'result': False, 'error': message}
        self._send_json_response(error_data, status_code)

    def do_OPTIONS(self):
        """CORS preflight 요청 처리"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🎉 모바일 청첩장 서버가 시작되었습니다!")
        print(f"📱 브라우저에서 http://localhost:{PORT} 에 접속하세요")
        print(f"🌍 또는 http://127.0.0.1:{PORT} 에 접속하세요")
        print(f"⏹️  서버를 중지하려면 Ctrl+C를 누르세요")
        print("-" * 50)

        # 자동으로 브라우저 열기
        try:
            webbrowser.open(f'http://localhost:{PORT}')
        except:
            pass

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 서버가 중지되었습니다.")