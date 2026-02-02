import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  
  const [list, setList] = useState([]); 
  const [user, setUser] = useState(null); // 로그인 정보

  // 글쓰기용 State (writer는 이제 필요 없음! 로그인 정보로 대체)
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 1. 화면 켜지면 목록 가져오기 & 로그인 확인
  useEffect(() => {
    fetch('http://localhost:8080/api/boards')
      .then(res => res.json())
      .then(data => setList(data))
      .catch(err => console.error("목록 불러오기 실패:", err));

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    alert("로그아웃 됨!");
  }

  const writeBoard = () => {
    // 1. 로그인 체크
    if(!user) {
      alert("로그인하고 와라!");
      navigate("/login"); 
      return;
    }

    // 2. 글 등록 요청 (URL에 memberId 포함!)
    fetch(`http://localhost:8080/api/boards?memberId=${user.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // writer 필드 삭제함. 백엔드가 memberId로 알아서 찾음.
      body: JSON.stringify({ title, content }) 
    })
    .then(res => {
        if(!res.ok) throw new Error("글쓰기 실패");
        return res.json();
    })
    .then(newBoard => {
      alert("글 등록 완료!");
      setList([...list, newBoard]); // 목록에 추가
      setTitle("");
      setContent("");
    })
    .catch(err => alert(err.message));
  }

  const likeBoard = (boardId) => {
    if(!user) return alert("로그인 해야지?");

    // 좋아요 요청도 memberId 필요
    fetch(`http://localhost:8080/api/boards/${boardId}/like?memberId=${user.id}`, {
        method: 'POST'
    })
    .then(res => res.json())
    .then(updatedBoard => {
        // 목록에서 해당 글만 업데이트 (좋아요 수 갱신)
        setList(list.map(item => item.id === boardId ? updatedBoard : item));
    });
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🏠 게시판 홈</h1>

      {/* 상단 로그인/로그아웃 버튼 */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
        {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span><strong>{user.nickname}</strong>님 환영합니다.</span>
                <button onClick={handleLogout} style={{ backgroundColor: "red", color: "white", padding: "5px 10px", border: "none", borderRadius: "5px", cursor: "pointer" }}>로그아웃</button>
            </div>
        ) : (
            <button onClick={() => navigate("/login")} style={{ backgroundColor: "black", color: "white", padding: "5px 10px", border: "none", borderRadius: "5px", cursor: "pointer" }}>로그인 하러가기</button>
        )}
      </div>

      {/* 글쓰기 영역 */}
      <div style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "5px", marginBottom: "20px", backgroundColor: "#f9f9f9" }}>
        <h3>🖊️ 글 쓰기</h3>
        <input placeholder="제목" value={title} onChange={(e) => setTitle(e.target.value)} style={{ display: "block", marginBottom: "5px", width: "100%", padding: "5px" }} />
        <textarea placeholder="내용" value={content} onChange={(e) => setContent(e.target.value)} style={{ display: "block", marginBottom: "5px", width: "100%", height: "60px", padding: "5px" }} />
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={writeBoard} style={{ background: "blue", color: "white", padding: "5px 15px", border: "none", borderRadius: "5px", cursor: "pointer" }}>등록</button>
        </div>
      </div>

      {/* 목록 리스트 */}
      {list.map(item => (
        <div key={item.id} style={{ borderBottom: "1px solid #eee", padding: "10px" }}>
            <h3>
                <Link to={`/board/${item.id}`} style={{ textDecoration: "none", color: "blue" }}>{item.title}</Link>
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {/* 👇 [수정] item.writer 대신 item.member.nickname 사용 */}
                <small style={{ color: "gray" }}>작성자: {item.member ? item.member.nickname : "탈퇴한 회원"}</small>
                
                <button onClick={() => likeBoard(item.id)} style={{ border: "1px solid #ddd", background: "white", cursor: "pointer", borderRadius: "5px", padding: "2px 8px" }}>
                    👍 {item.likeCount}
                </button>
            </div>
        </div>
      ))}
    </div>
  );
}

export default Home;