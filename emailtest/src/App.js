import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // --- 상태(State) 변수 선언 ---
  const [email, setEmail] = useState("user01@test.com");
  const [password, setPassword] = useState("password123");
  const [name, setName] = useState("테스트사원");
  const [sentMails, setSentMails] = useState([]);

  // --- API 호출 함수들 ---

  // 1. 회원가입 API 호출
  const handleSignup = async () => {
    try {
      const userData = {
        email: email,
        pw: password,
        name: name,
        phone: "010-0000-0000",
        company_code: "1234",
        dept_code: 1,
        level_code: 2,
      };
      console.log("유저 데이터가 잘 생성되나?" + userData.response);
      // ★★★ 포트 번호를 8080으로 수정! ★★★
      await axios.post("http://10.5.5.5:80/api/members/signup", userData, {
        headers: { "Content-Type": "application/json" },
      });
      alert("회원가입 성공! James 서버에 계정이 생성되었습니다.");
    } catch (error) {
      console.error("회원가입 API 호출 중 오류 발생!", error);
      alert("실패: " + (error.response ? error.response.data : error.message));
    }
  };

  // 2. 테스트 메일 발송 API 호출
  const handleSendTestMail = async () => {
    try {
      // ★★★ 포트 번호를 8080으로 수정! ★★★
      const response = await axios.post(
        "http://10.5.5.5:80/api/mails/send-test",
        {}
      );
      alert("성공: " + response.data);
    } catch (error) {
      console.error("메일 발송 API 호출 중 오류 발생!", error);
      alert("실패: " + (error.response ? error.response.data : error.message));
    }
  };

  // 3. 보낸 편지함 조회 API 호출
  const handleFetchSentMails = async () => {
    if (!email) {
      alert("조회할 이메일을 입력해주세요!");
      return;
    }
    try {
      // 이 부분은 원래 정확했습니다.
      const response = await axios.get(
        `http://10.5.5.5:80/api/mails/sent/${email}`
      );
      setSentMails(response.data);
      alert("보낸 편지함 조회 성공!");
    } catch (error) {
      console.error("보낸 편지함 조회 API 호출 중 오류 발생!", error);
      alert("실패: " + (error.response ? error.response.data : error.message));
    }
  };

  // --- 화면(UI) 렌더링 ---
  return (
    <div className="App">
      <header className="App-header">
        <h1>그룹웨어 메일 기능 최종 테스트</h1>
        <div className="form-group">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            type="password"
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름"
          />
        </div>
        <div className="button-group">
          <button onClick={handleSignup}>1. 회원가입 실행</button>
          <button onClick={handleSendTestMail}>2. 테스트 메일 발송</button>
          <button onClick={handleFetchSentMails}>3. 보낸 편지함 조회</button>
        </div>
        <div className="mail-list">
          <h3>보낸 편지함 목록 ({email}):</h3>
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
