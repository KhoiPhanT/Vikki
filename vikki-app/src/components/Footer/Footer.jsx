import React, { useState } from 'react';
import styles from './Footer.module.css';

// Import icons đẹp và nhất quán hơn
import {
  FaRegCreditCard,
  FaQrcode,
  FaHandHoldingUsd,
  FaPiggyBank,
} from 'react-icons/fa';

const Footer = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const navItems = [
    { label: 'Thẻ', icon: <FaRegCreditCard /> },
    { label: 'QR', icon: <FaQrcode /> },
    { label: 'Khoản vay', icon: <FaHandHoldingUsd /> },
    { label: 'Tiết kiệm', icon: <FaPiggyBank /> },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.tabbar}>
        {navItems.map((item, index) => (
          <button
            key={item.label}
            className={`${styles.tabbarItem} ${
              index === activeIndex ? styles.active : ''
            }`}
            onClick={() => setActiveIndex(index)}
          >
            <div className={styles.icon}>{item.icon}</div>
            <div className={styles.label}>{item.label}</div>
          </button>
        ))}
      </div>
    </footer>
  );
};

export default Footer;