import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");

  const handleSignup = () => {
    fetch('http://localhost:8080/api/members/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, nickname })
    })
    .then(res => {
        if(!res.ok) {
            alert("가입 실패! (혹시 중복 아이디?)");
            throw new Error("가입 실패");
        }
        return res.json();
    })
    .then(() => {
      alert("가입 성공! 로그인 페이지로 갑니다.");
      navigate("/login"); // 가입 성공하면 로그인하라고 보내주기
    });
  }

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto", textAlign: "center" }}>
      <h2>📝 회원가입</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input placeholder="아이디 (이메일)" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: "10px" }} />
        <input type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: "10px" }} />
        <input placeholder="닉네임 (활동명)" value={nickname} onChange={(e) => setNickname(e.target.value)} style={{ padding: "10px" }} />
        
        {/* 가입 버튼 (메인) */}
        <button onClick={handleSignup} style={{ backgroundColor: "blue", color: "white", padding: "10px", cursor: "pointer", fontWeight: "bold" }}>
            가입하기
        </button>
      </div>

      <hr style={{ margin: "20px 0" }} />

      {/* 👇 [추가] 내비게이션 버튼들 */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => navigate("/login")} style={{ backgroundColor: "black", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>
            🔑 로그인 하러가기
        </button>
        <button onClick={() => navigate("/")} style={{ backgroundColor: "#ddd", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>
            🏠 홈으로
        </button>
      </div>
    </div>
  );
}

export default Signup;