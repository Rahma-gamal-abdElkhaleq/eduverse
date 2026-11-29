
import {Link} from 'react-router-dom'
import logo_image from "../../assets/Images/logo.png"
import "../NavBare/Navbare.css"
import { useState, useEffect } from "react";
import { useContext } from 'react'
import { AuthContext } from '../../Context/AuthContext'
import { useTheme } from "../../hooks/useTheme";
function Navbare() {
  const [toggle,setToggle]=useState(false)
  const { currentUser, role, logout } = useContext(AuthContext)
  const { theme, toggleTheme } = useTheme();
  const toggleHandel=()=>{
    setToggle(!toggle)
  }

  // لما القايمة تفتح: نقفل سكرول الصفحة (وبنرجّعه لما تتقفل)
  useEffect(() => {
    document.body.style.overflow = toggle ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [toggle]);

  // لو الشاشة كبرت لحجم كمبيوتر والقايمة مفتوحة: نقفلها
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 945) setToggle(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="nav">
        <div className="logo">
       <img src={logo_image} alt="Logo"  />
          <h1>Edu Verse</h1>
        </div>

        {/* الضغط على أي لينك أو زرار جوه القايمة بيقفلها */}
        <ul className={toggle?"active":""} onClick={() => setToggle(false)}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/courses">Courses</Link>
          </li>
        {currentUser ? (
  role === "admin" ? (
    <li><Link to="/admin">Admin</Link></li>
  ) : role === "instructor" ? (
    <li><Link to="/instructor">Dashboard</Link></li>
  ) : (
    <li><Link to="/MyCourses">My Courses</Link></li>
  )
) : (
  <li><Link to="/login">Login</Link></li>
)}

          {/* زرار الموبايل: جوه القايمة نفسها فبيتحرك معاها (بيظهر في الموبايل بس) */}
          <li className="nav-mobile-action">
            {currentUser ? (
              <button className="nav-mobile-btn" onClick={logout}>
                Logout
              </button>
            ) : (
              <Link to="/register" className="nav-mobile-btn">
                Register
              </Link>
            )}
          </li>
</ul>

        <div className="nav-right">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <i class="fa-solid fa-sun"></i> : <i class="fa-solid fa-moon"></i>}
          </button>

          {/* زرار الكمبيوتر (بيختفي في الموبايل) */}
          <div className="btn">
            {currentUser ? (
              <button onClick={logout}>Logout</button>
            ) : (
              <button>
                <Link to="/register">Register</Link>
              </button>
            )}
          </div>
        </div>

        <div className="toggle_button" onClick={toggleHandel}>
          <i className={toggle ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
        </div>
      </div>
    </>
  );
}

export default Navbare;