import React from 'react';
import styles from './Header.module.css';
import logoSrc from '/Vikki-logo-09.02.2025.png';
import { FaRegStar, FaMusic } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const navTabs = ['Tin tức', 'Phong cách', 'Đăng nhập'];
  const actionIcons = [<FaRegStar key="star" />, <FaMusic key="music" />];
  return ( <header className={styles.header}> <div className={styles.headerInner}> <div className={styles.logo}> <img src={logoSrc} alt="Vikki Logo" className={styles.logoImg} onClick={() => navigate(-1)} role="button" aria-label="Back" /> </div> <nav className={styles.tabs}> {navTabs.map((tab, index) => ( <button key={tab} className={`${styles.tab} ${index === 2 ? styles.active : ''}`} > {tab} </button> ))} </nav> <div className={styles.headerActions}> {actionIcons.map((icon, index) => ( <button key={index} className={styles.iconBtn}> {icon} </button> ))} </div> </div> </header> );
};
export default Header;