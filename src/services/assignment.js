import { sanity } from "./sanity";

export async function getActiveAssignment(studentId) {
  const query = `
    *[_type == "assignment" && student._ref == $studentId && active == true][0]{
      _id,
      songs[]{
        _key,
        title,
        targetCount,
        doneCount
      }
    }
  `;

  return sanity.fetch(query, { studentId });
}

export async function submitAssignment(assignmentId, songs) {
  return sanity
    .patch(assignmentId)
    .set({
      songs: songs.map(({ title, targetCount, doneCount }) => ({
        title,
        targetCount,
        doneCount,
      })),
      submitted: true, // ⭐ 추가
    })
    .commit({ autoGenerateArrayKeys: true });
}