import { useEffect, useState } from "react";
import { getCurrentUser, logout } from "../../src/utils/auth";
import {
  getActiveAssignment,
  submitAssignment,
} from "../services/assignment";

import "../styles/reset.css";   
import "../styles/student.css"; 

/* 🎨 곡별 동물 캐릭터 (나중에 이미지로 교체 가능) */
const animals = ["🐰", "🐢", "🐻", "🐱", "🦊"];

export default function Student() {
  const [user] = useState(getCurrentUser());
  const [assignment, setAssignment] = useState(null);
  const [songsState, setSongsState] = useState([]);
  const [message, setMessage] = useState("");

  /* ===============================
     1️⃣ 숙제 불러오기
  =============================== */
  useEffect(() => {
    if (!user) return;

    getActiveAssignment(user.id).then((data) => {
      if (!data) return;

      setAssignment(data);

      setSongsState(
        data.songs.map((song) => {
          const checkedArray =
            song.checked ??
            Array.from(
              { length: song.targetCount },
              (_, i) => i < song.doneCount
            );

          return {
            title: song.title,
            targetCount: song.targetCount,
            checked: checkedArray,
          };
        })
      );
    });
  }, [user]);

  /* ===============================
     2️⃣ 상태 메시지 (항상 고정)
  =============================== */
  useEffect(() => {
    if (!songsState.length) return;

    const total = songsState.reduce(
      (sum, s) => sum + s.targetCount,
      0
    );
    const done = songsState.reduce(
      (sum, s) =>
        sum + s.checked.filter(Boolean).length,
      0
    );

    if (done === total) {
      setMessage("🎉 이번 주 숙제 완료!");
    } else {
      setMessage("조금만 더 힘내요 💪");
    }
  }, [songsState]);

  /* ===============================
     ❗ 권한 체크
  =============================== */
  if (!user || user.role !== "student") {
    window.location.href = "/";
    return null;
  }

  if (!assignment) return <div>숙제가 없습니다</div>;

  /* ===============================
     3️⃣ 버튼 클릭
  =============================== */
  const handleCheck = (songIndex, buttonIndex) => {
    setSongsState((prev) =>
      prev.map((song, idx) => {
        if (idx !== songIndex) return song;
        if (song.checked[buttonIndex]) return song;

        const newChecked = [...song.checked];
        newChecked[buttonIndex] = true;

        const completed =
          newChecked.filter(Boolean).length ===
          song.targetCount;

        alert(
          completed
            ? "🎵 이 곡 연습 완료!"
            : "👍 연습 하나 완료!"
        );

        return {
          ...song,
          checked: newChecked,
        };
      })
    );
  };

  /* ===============================
     4️⃣ 상태 저장
  =============================== */
  const handleSave = async () => {
    await submitAssignment(
      assignment._id,
      songsState.map((song) => ({
        title: song.title,
        targetCount: song.targetCount,
        doneCount: song.checked.filter(Boolean).length,
        checked: song.checked,
      }))
    );

    alert("💾 현재 상태를 저장했어요!");
  };

  /* ===============================
     5️⃣ 렌더
  =============================== */
  return (
    <div className="student-page">
      {/* 상단 */}
      <div className="student-header">
        <div className="student-title" style={{marginTop:"20px"}}>
          {user.name} 학생의 피아노 모험       
        </div>
        <div className="student-sub">
          💾 연습후엔 꼭 <strong style={{fontSize:"18px", color:"#e580a7"}}>저장</strong>을 눌러주세요!! 
        </div>
      </div>

      {/* 상태 메시지 */}
      <div className="student-status">
        {message}
      </div>

      {/* 곡 카드 */}
      {songsState.map((song, songIdx) => (
        <div
          key={songIdx}
          className={`song-card card-${songIdx}`}
        >
          <div className="song-title">
            {animals[songIdx % animals.length]} 🎵 {song.title}
          </div>

          <div className="practice-row">
            {song.checked.map((isChecked, btnIdx) => (
              <button
                key={btnIdx}
                className={`practice-btn ${
                  isChecked ? "done" : ""
                }`}
                onClick={() =>
                  handleCheck(songIdx, btnIdx)
                }
                disabled={isChecked}
              >
                {isChecked ? "✓" : btnIdx + 1}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* 저장 */}
      <button
        className="student-save-btn"
        onClick={handleSave}
      >
        저장하기
      </button>

      {/* 로그아웃 */}
      <div className="student-logout">
        <button onClick={logout}>
          로그아웃
        </button>
      </div>
    </div>
  );
}
