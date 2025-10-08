import styles from "../styles/Header.module.css";
import { FaRegHeart } from "react-icons/fa6";
import { RiPagesLine } from "react-icons/ri";
import { LuMoon } from "react-icons/lu";
import { FiSun } from "react-icons/fi";
import { useEffect, useState } from "react";
import { NavLink } from "react-router";

export default function Header() {
  const [theme, setTheme] = useState("light");

  // Theme:- Light or Dark
  function toggleTheme() {
    setTheme((pre) => (pre === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.setAttribute("theme", theme);
  }, [theme]);

  return (
    <div className={styles.header}>
      <div className={styles.headerLeft}>
        <div className={styles.headerLogo}>
          <FaRegHeart />
        </div>
        <div className={styles.headerText}>
          <h2 className={styles.logoName}>PetAdopt</h2>
          <p className={styles.logoDescription}>Find Your Perfect Companion</p>
        </div>
      </div>
      <div className={styles.headerRight}>
        <div className={styles.hrBtnBox}>
          <NavLink to="/">
            {({ isActive }) => (
              <>
                <button
                  className={`${styles.headerBtn} ${
                    isActive ? styles.headerBtnActive : ""
                  } ${styles.bigBtn}`}
                >
                  <span className={styles.headerBtnIcon}>
                    <FaRegHeart />{" "}
                  </span>
                  Submit Application
                </button>
                <button
                  className={`${styles.headerBtn} ${
                    isActive ? styles.headerBtnActive : ""
                  } ${styles.smallBtn}`}
                >
                  <span className={styles.headerBtnIcon}>
                    <FaRegHeart />{" "}
                  </span>
                </button>
              </>
            )}
          </NavLink>
          <NavLink to="/application">
            {({ isActive }) => (
              <>
                <button
                  className={`${styles.headerBtn} ${
                    isActive ? styles.headerBtnActive : ""
                  } ${styles.bigBtn}`}
                >
                  <span className={styles.headerBtnIcon}>
                    <RiPagesLine />
                  </span>
                  View Applications
                </button>
                <button
                  className={`${styles.headerBtn} ${
                    isActive ? styles.headerBtnActive : ""
                  } ${styles.smallBtn}`}
                >
                  <span className={styles.headerBtnIcon}>
                    <RiPagesLine />
                  </span>
                </button>
              </>
            )}
          </NavLink>
        </div>
        <div className={styles.hrThemeIconBox}>
          <button className={styles.hrThemeBtn} onClick={toggleTheme}>
            {theme == "light" ? <LuMoon /> : <FiSun />}
          </button>
        </div>
      </div>
    </div>
  );
}
