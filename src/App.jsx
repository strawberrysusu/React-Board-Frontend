import { Routes, Route } from "react-router-dom"; // 👈 이게 있어야 페이지 이동을 함!
import Home from "./pages/Home";     // 👈 이게 있어야 홈 화면을 그림!
import Detail from "./pages/Detail"; // 👈 이게 있어야 상세 화면을 그림!
import Signup from "./pages/Signup"; // 👈 이게 있어야 가입 화면을 그림!
import Login from "./pages/Login"; // 👈 임포트

function App() {
  return (
    <Routes>
      {/* 1. 그냥 들어오면 -> Home 보여줘 */}
      <Route path="/" element={<Home />} />
      
      {/* 2. /board/숫자 로 들어오면 -> Detail 보여줘 */}
      <Route path="/board/:id" element={<Detail />} />
      
      {/* 3. /signup 으로 들어오면 -> Signup 보여줘 */}
      <Route path="/signup" element={<Signup />} />
    
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App; // 👈 이거 없으면 다른 파일에서 App을 못 갖다 씀!