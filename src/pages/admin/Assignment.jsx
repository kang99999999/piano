import { useEffect, useState } from "react";
import {
  getStudents,
  createAssignment,
  deactivateAssignments,
} from "../../services/admin";
import "../../styles/assignment.css";

export default function Assignment() {
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  const addSong = () => {
    setSongs([...songs, { title: "", targetCount: 3 }]);
  };

  const updateSong = (index, field, value) => {
    const updated = [...songs];
    updated[index][field] = value;
    setSongs(updated);
  };

  const handleSubmit = async () => {
    if (!selectedStudentId || songs.length === 0) {
      alert("학생과 숙제를 선택하세요");
      return;
    }

    await deactivateAssignments(selectedStudentId);
    await createAssignment(selectedStudentId, songs);

    alert("숙제가 추가되었습니다!");
    setSongs([]);
  };

  return (
    <div className="admin-section">
      <h3>숙제 추가</h3>
      <select
        className="admin-select"
        value={selectedStudentId}
        onChange={(e) => setSelectedStudentId(e.target.value)}
      >
        
        <option value="">학생 선택</option>
        {students.map((s) => (
          <option key={s._id} value={s._id}>
            {s.name}
          </option>
        ))}
      </select>

      {songs.map((song, idx) => (
        <div key={idx} className="song-input-row">
          <input
            placeholder="곡명"
            value={song.title}
            onChange={(e) =>
              updateSong(idx, "title", e.target.value)
            }
          />
          <input
            type="number"
            min={1}
            value={song.targetCount}
            onChange={(e) =>
              updateSong(idx, "targetCount", Number(e.target.value))
            }
          />
        </div>
      ))}

      <button className="add-song-btn" onClick={addSong}>+ 곡 추가</button>
      <button className="save-assignment-btn" onClick={handleSubmit}>숙제 저장</button>
    </div>
  );
}
