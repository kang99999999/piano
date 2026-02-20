import { useState } from "react";
import { login } from "../utils/auth";
import "../styles/login.css";

export default function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!loginId || !password) {
      alert("아이디와 비밀번호를 입력하세요");
      return;
    }

    const user = await login(loginId, password);

    console.log("login result:", user);

    if (!user) {
      alert("로그인 실패 😢");
      return;
    }

    // 🔥 여기 추가
    if (user.role === "admin") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/student";
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
           Piano Homework 
          <span style={{fontSize:"14px", color:"gray"}}>🎹 오늘도 즐겁게 연습해 봐요!</span>
        </div>

        <div className="login-form">

          <span className="menu-info">
            아이디            
          </span>

          <input
            type="text"
            placeholder="아이디를 입력하세요"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
          />
          <span className="menu-info">
            비밀번호            
          </span>

          <input
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />          
          <button
            className="login-btn"
            onClick={handleLogin}
          >
            로그인
          </button>
        </div>

      </div>
    </div>
  );
}
