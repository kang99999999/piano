import { sanity } from "../services/sanity";

export async function login(id, pw) {
  // 관리자 계정 (고정)
  if (id === "관리자" && pw === "1234") {
    const admin = { role: "admin", name: "관리자" };
    localStorage.setItem("user", JSON.stringify(admin));
    return admin;
  }

  // 학생 로그인
  const query = `
    *[_type == "student" && loginId == $id && password == $pw][0]{
      _id,
      name
    }
  `;

  const student = await sanity.fetch(query, { id, pw });

  if (!student) return null;

  const user = {
    role: "student",
    id: student._id,
    name: student.name,
  };

  localStorage.setItem("user", JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem("user");
  window.location.href = "/";
}

export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}
