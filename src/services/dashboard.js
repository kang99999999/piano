import { sanity } from "./sanity";

export async function getStudentProgress() {
  return sanity.fetch(`
    *[_type == "student"]{
      _id,
      name,
      "assignment": *[
        _type == "assignment" &&
        student._ref == ^._id &&
        active == true
      ][0]{
        _id,
        songs[]{
          title,
          targetCount,
          doneCount
        }
      }
    }
  `);
}