import { useState } from "react";
import { getCurrentUser, logout } from "../utils/auth";

import Dashboard from "./admin/Dashboard";
import Assignment from "./admin/Assignment";
import Students from "./admin/Student";

import "../styles/admin.css";
import "../styles/menu-modal.css";

export default function Admin() {
  const user = getCurrentUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!user || user.role !== "admin") {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="admin-app">

      <div className="admin-header">
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
        <h2>관리자 페이지</h2>
      </div>

    {menuOpen && (
      <div className="menu-modal">
        <div className="menu-content">

          <div className="menu-header">
            ☰　Piano Homework
            <span
              className="menu-close"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </span>
          </div>

          {/* 대시보드 */}
          <div
            className="menu-section"
            onClick={() => { setPage("dashboard"); setMenuOpen(false); }}
          >
            <div className="menu-section-title">
              📊 대시보드
            </div>
            <div className="menu-section-body">
              • 학생별 숙제 현황<br/>
              • 개인별/전체 숙제 삭제
            </div>
          </div>

          {/* 숙제 부여 */}
          <div
            className="menu-section"
            onClick={() => { setPage("assignment"); setMenuOpen(false); }}
          >
            <div className="menu-section-title">
              ✏️ 숙제 추가
            </div>
            <div className="menu-section-body">
              • 학생별 숙제 부여<br/>
              • 곡 및 곡별 횟수 지정

            </div>
          </div>

          {/* 학생 관리 */}
          <div
            className="menu-section"
            onClick={() => { setPage("students"); setMenuOpen(false); }}
          >
            <div className="menu-section-title">
              👥 학생 관리
            </div>
            <div className="menu-section-body">
              • 학생 계정 생성<br/>
              • 아이디/비번 확인
            </div>
          </div>

        </div>
      </div>
    )}




      {page === "dashboard" && <Dashboard />}
      {page === "assignment" && <Assignment />}
      {page === "students" && <Students />}

      <button className="logout-btn" onClick={logout}>
        로그아웃
      </button>
    </div>
  )
}
