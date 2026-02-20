import { sanity } from "./sanity";

/* ===============================
   👥 학생 관련
=================================*/

// 모든 학생 가져오기
export async function getStudents() {
  return sanity.fetch(`
    *[_type == "student"]{
      _id,
      name,
      loginId,
      password
    }
  `);
}

// 학생 생성
export async function createStudent(data) {
  return sanity.create({
    _type: "student",
    name: data.name,
    loginId: data.loginId,
    password: data.password,
    role: "student",
  });
}

// 학생 삭제
export async function deleteStudent(id) {
  return sanity.delete(id);
}


/* ===============================
   📚 숙제 관련
=================================*/

// 특정 학생의 기존 숙제 비활성화
export async function deactivateAssignments(studentId) {
  const assignments = await sanity.fetch(
    `*[_type == "assignment" && student._ref == $studentId && active == true]{
      _id
    }`,
    { studentId }
  );

  return Promise.all(
    assignments.map((a) =>
      sanity.patch(a._id).set({ active: false }).commit()
    )
  );
}

// 전체 숙제 비활성화 (전체 초기화)
export async function deactivateAllAssignments() {
  const activeAssignments = await sanity.fetch(
    `*[_type == "assignment" && active == true]{
      _id
    }`
  );

  return Promise.all(
    activeAssignments.map((a) =>
      sanity.patch(a._id).set({ active: false }).commit()
    )
  );
}

// 새 숙제 생성
export async function createAssignment(studentId, songs) {
  return sanity.create(
    {
      _type: "assignment",
      student: {
        _type: "reference",
        _ref: studentId,
      },
      songs: songs.map(({ title, targetCount, doneCount = 0 }) => ({
        title,
        targetCount,
        doneCount,
      })),
      active: true,
    },
    {
      autoGenerateArrayKeys: true,
    }
  );
}

// 특정 assignment에서 곡 목록 업데이트 (곡 삭제용)
export async function updateAssignmentSongs(
  assignmentId,
  updatedSongs
) {
  return sanity
    .patch(assignmentId)
    .set({ songs: updatedSongs })
    .commit();
}