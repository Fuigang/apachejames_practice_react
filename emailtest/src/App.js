import React, { useState } from "react"; // useState import
import axios from "axios";
import "./App.css";

function App() {
  const [sentMails, setSentMails] = useState([]); // 보낸 메일 목록을 저장할 상태

  // '테스트 메일 발송' 버튼 클릭 시 실행
  const handleSendTestMail = async () => {
    try {
      const response = await axios.post(
        "http://localhost:80/api/mails/send-test",
        {}
      );
      alert("성공: " + response.data);
    } catch (error) {
      // ... (기존 에러 처리)
    }
  };

  // '보낸 편지함 조회' 버튼 클릭 시 실행
  const handleFetchSentMails = async () => {
    try {
      // 1. 우리가 만든 새로운 API 호출 (user01@test.com 기준)
      const response = await axios.get(
        "http://localhost:80/api/mails/sent/user01@test.com"
      );

      // 2. 서버로부터 받은 메일 목록 데이터를 state에 저장
      setSentMails(response.data);
      alert("보낸 편지함 조회 성공!");
    } catch (error) {
      console.error("보낸 편지함 조회 API 호출 중 오류 발생!", error);
      alert("실패: " + (error.response ? error.response.data : error.message));
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>그룹웨어 메일 기능 E2E 테스트</h1>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handleSendTestMail}>1. 테스트 메일 발송하기</button>
          <button onClick={handleFetchSentMails}>
            2. 보낸 편지함 조회하기
          </button>
        </div>

        {/* 보낸 편지함 목록을 화면에 표시 */}
        <div style={{ marginTop: "20px", textAlign: "left", fontSize: "14px" }}>
          <h3>보낸 편지함 목록:</h3>
          <ul>
            {sentMails.map((mail) => (
              <li key={mail.email_seq}>
                <strong>제목:</strong> {mail.title} (보낸 사람:{" "}
                {mail.email_from})
              </li>
            ))}
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;
