import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    fetch('http://localhost:8080/api/members/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    .then(res => {
        if(!res.ok) {
            alert("로그인 실패! 아이디/비번 확인해!");
            throw new Error("실패");
        }
        return res.json();
    })
    .then(member => {
      alert(`환영합니다, ${member.nickname}님!`);
      
      // 👇 [핵심] 로그인 성공하면 브라우저 저장소(localStorage)에 내 정보 저장!
      localStorage.setItem("user", JSON.stringify(member));
      
      navigate("/"); // 홈으로 이동
    });
  }

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>🔑 로그인</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input placeholder="아이디 (이메일)" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} />
        {/* 로그인 버튼 (메인) */}
        <button onClick={handleLogin} style={{ backgroundColor: "black", color: "white", padding: "10px", cursor: "pointer", fontWeight: "bold" }}>
          로그인
        </button>
      </div>

      <hr style={{ margin: "20px 0" }} />

      {/* 👇 [추가] 내비게이션 버튼들 */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => navigate("/signup")} style={{ backgroundColor: "green", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>
            🚀 회원가입 하러가기
        </button>
        <button onClick={() => navigate("/")} style={{ backgroundColor: "#ddd", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>
            🏠 홈으로
        </button>
      </div>
    </div>
  );
}

export default Login;