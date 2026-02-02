import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [board, setBoard] = useState(null);
  const [comments, setComments] = useState([]);
  
  // 댓글 입력용 State (writer 필요 없음)
  const [text, setText] = useState("");

  // 로그인 유저 정보
  const [user, setUser] = useState(null);

  useEffect(() => {
    // 1. 로그인 정보 가져오기
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }

    // 2. 게시글 & 댓글 가져오기
    fetch(`http://localhost:8080/api/boards/${id}`)
        .then(res => {
            if(!res.ok) throw new Error("글 없음");
            return res.json();
        })
        .then(data => setBoard(data))
        .catch(() => {
            alert("글이 없거나 삭제됨!");
            navigate("/");
        });

    fetch(`http://localhost:8080/api/boards/${id}/comments`)
        .then(res => res.json())
        .then(data => setComments(data));
  }, [id, navigate]);


  const deleteBoard = () => {
    fetch(`http://localhost:8080/api/boards/${id}`, { method: 'DELETE' })
      .then(() => {
        alert("삭제됨");
        navigate("/");
      });
  }

  const writeComment = () => {
    if(!user) return alert("로그인 먼저 해라!");
    if(!text) return alert("내용 써라!");

    // 👇 [수정] URL에 memberId 포함
    fetch(`http://localhost:8080/api/boards/${id}/comments?memberId=${user.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text }) // writer 안 보냄
    })
    .then(res => res.json())
    .then(newComment => {
        setComments([...comments, newComment]);
        setText("");
    });
  }

  const likeComment = (commentId) => {
    if(!user) return alert("로그인 필요!");

    // 👇 [수정] URL에 memberId 포함
    fetch(`http://localhost:8080/api/boards/comments/${commentId}/like?memberId=${user.id}`, {
        method: 'POST'
    })
    .then(res => res.json())
    .then(updatedComment => {
        // 해당 댓글만 찾아서 업데이트
        setComments(comments.map(c => c.id === commentId ? updatedComment : c));
    });
  }

  if (!board) return <div>로딩중...</div>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <button onClick={() => navigate("/")} style={{ marginBottom: "10px" }}>⬅ 뒤로가기</button>
      
      <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
        <h2>{board.title}</h2>
        {/* 👇 [수정] board.writer 대신 board.member.nickname 사용 */}
        <p style={{ color: "gray" }}>작성자: {board.member ? board.member.nickname : "알수없음"} | 👍 {board.likeCount}</p>
        <hr />
        <p style={{ minHeight: "100px" }}>{board.content}</p>
        
        {/* 본인 글일 때만 삭제 버튼 보이기 (심화 기능: 일단 열어둠) */}
        <button onClick={deleteBoard} style={{ backgroundColor: "red", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>삭제</button>
      </div>

      <h3>댓글 ({comments.length})</h3>
      
      {/* 댓글 목록 */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {comments.map(c => (
          <li key={c.id} style={{ borderBottom: "1px solid #eee", padding: "10px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            
            <div>
                {/* 👇 [수정] c.writer 대신 c.member.nickname */}
                <strong>{c.member ? c.member.nickname : "탈퇴한 분"}:</strong> {c.content}
            </div>
            
            <button 
                onClick={() => likeComment(c.id)} 
                style={{ fontSize: "12px", backgroundColor: "white", border: "1px solid #ddd", borderRadius: "5px", padding: "3px 8px", cursor: "pointer", marginLeft: "10px" }}
            >
                ❤️ {c.likeCount || 0}
            </button>
          </li>
        ))}
      </ul>
      
      {/* 댓글 입력창 */}
      <div style={{ display: "flex", gap: "5px" }}>
        {/* 작성자 입력칸 삭제함 (자동이니까) */}
        <input 
            placeholder={user ? "댓글을 입력하세요..." : "로그인이 필요합니다"} 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            style={{ flex: 1, padding: "10px" }} 
            disabled={!user}
        />
        <button onClick={writeComment} style={{ backgroundColor: "black", color: "white", padding: "10px", border: "none", cursor: "pointer" }}>등록</button>
      </div>
    </div>
  );
}

export default Detail;