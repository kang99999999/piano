import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  deleteStudent,
} from "../../services/admin";

import "../../styles/student-admin.css"

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    refresh();
  }, []);

  const refresh = () => {
    getStudents().then(setStudents);
  };

  const handleCreate = async () => {
    if (!name || !loginId || !password) {
      alert("모든 정보를 입력하세요");
      return;
    }

    await createStudent({ name, loginId, password });

    setName("");
    setLoginId("");
    setPassword("");
    setModalOpen(false);
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    await deleteStudent(id);
    refresh();
  };

  return (
    <div className="admin-section">
      <h3>학생 관리</h3>
      
      {/* 계정 생성 버튼 */}
      <button
        className="create-student-btn"
        onClick={() => setModalOpen(true)}
      >
        ➕ 학생 계정 생성
      </button>

      {/* 모달 */}
      {modalOpen && (
        <div className="student-modal">
          <div className="student-modal-content">
            <h3 style={{textAlign:"center"}}>학생 계정 생성</h3>
            <br/>

            <input
              placeholder="이름"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              placeholder="아이디"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
            />
            <input
              type="text"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="modal-buttons">
              <button onClick={handleCreate}>생성</button>
              <button
                className="cancel-btn"
                onClick={() => setModalOpen(false)}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      )}

      <h3 style={{ marginTop: "24px" }}>등록된 학생</h3>

      <table className="student-table">
        <thead>
          <tr>
            <th>이름</th>
            <th>아이디</th>
            <th>비밀번호</th>
            <th>ID삭제</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.loginId}</td>
              <td>{s.password}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(s._id)}
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
