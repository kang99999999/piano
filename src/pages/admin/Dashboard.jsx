import { useEffect, useState } from "react";
import { getStudentProgress } from "../../services/dashboard";
import {
  updateAssignmentSongs,
  deactivateAllAssignments,
} from "../../services/admin";
import "../../styles/dashboard.css";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState([]);

  const loadData = () => {
    getStudentProgress().then(setDashboard);
  };

  useEffect(() => {
    loadData();
  }, []);

  /* ---------------------------
     🎵 곡별 삭제
  ----------------------------*/
  const handleSongDelete = async (
    assignmentId,
    songs,
    indexToRemove
  ) => {
    if (!assignmentId) {
      console.error("assignmentId 없음");
      return;
    }

    if (!window.confirm("이 곡을 삭제하시겠습니까?")) return;

    const updatedSongs = songs.filter(
      (_, i) => i !== indexToRemove
    );

    await updateAssignmentSongs(
      assignmentId,
      updatedSongs
    );

    loadData();
  };

  /* ---------------------------
     🧹 전체 초기화
  ----------------------------*/
  const handleResetAll = async () => {
    if (
      !window.confirm(
        "전체 숙제를 초기화하시겠습니까?"
      )
    )
      return;

    await deactivateAllAssignments();
    loadData();
  };

  return (
    <div className="admin-section assignment-section">
      <div className="dashboard-header">
        <h3> 학생별 숙제 현황</h3>

        {/* 🔥 전체 초기화 버튼 */}
        <button
          className="reset-all-btn"
          onClick={handleResetAll}
        >
          🧹 전체 초기화
        </button>
      </div>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>학생</th>
            <th>곡명</th>
            <th>진도</th>
            <th>삭제</th>
          </tr>
        </thead>

        <tbody>
          {dashboard.map((s) => {
            if (!s.assignment) {
              return (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td colSpan="3" className="no-assignment">
                    숙제 없음
                  </td>
                </tr>
              );
            }

            const songs = s.assignment.songs;

            return songs.map((song, index) => (
              <tr key={`${s._id}-${index}`}>
                {index === 0 && (
                  <td
                    rowSpan={songs.length}
                    className="student-name"
                  >
                    {s.name}
                  </td>
                )}

                <td className="song-title-cell">
                  {song.title}
                </td>

                <td className="progress-cell">
                  {song.doneCount}/{song.targetCount}
                </td>

                <td className="delete-cell">
                  <button
                    className="delete-song-btn"
                    onClick={() =>
                      handleSongDelete(
                        s.assignment._id,
                        songs,
                        index
                      )
                    }
                  >
                    삭제
                  </button>
                </td>
              </tr>
            ));
          })}
        </tbody>
      </table>
    </div>
  );
}