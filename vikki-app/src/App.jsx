import React from 'react';
import Header from './components/Header/Header.jsx';
import Carousel from './components/Carousel/Carousel.jsx';
import ServiceGrid from './components/ServiceGrid/ServiceGrid.jsx';
import FinanceCard from './components/FinanceCard/FinanceCard.jsx';
import Assistant from './components/Assistant/Assistant.jsx';
import Footer from './components/Footer/Footer.jsx';
import { mainServices, additionalServices, otherUtilities } from './data/mockData.js';
import logoInline from '/Vikki-logo-09.02.2025.png';
import styles from './App.module.css';
import { Routes, Route } from 'react-router-dom';
import ConvertToken from './pages/ConvertToken.jsx';

const SectionTitle = ({ title }) => (
  <div className={styles.sectionTitle}>
    <span>{title}</span>
    <img src={logoInline} alt="Vikki" className={styles.logoInline} />
  </div>
);

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <main className={styles.content}>
              <Carousel />
              <SectionTitle title="Dịch vụ" />
              <ServiceGrid items={mainServices} />
              <SectionTitle title="Tài chính" />
              <FinanceCard 
                title="Vay tiêu dùng - Phê duyệt vài phút" 
                desc="Lãi suất cạnh tranh, thủ tục đơn giản. Gọi 1900 6608 để tư vấn." 
              />
              <SectionTitle title="Dịch vụ bổ sung" />
              <ServiceGrid items={additionalServices} />
              <SectionTitle title="Tài chính đề xuất" />
              <FinanceCard 
                title="Mở thẻ tín dụng online" 
                desc="Duyệt nhanh, hoàn tiền lên tới 5%." 
                cta="Mở thẻ" 
              />
              <FinanceCard 
                title="Gửi tiết kiệm linh hoạt" 
                desc="Kỳ hạn đa dạng, lãi suất hấp dẫn." 
                cta="Gửi ngay" 
              />
              <SectionTitle title="Tiện ích khác" />
              <ServiceGrid items={otherUtilities} />
            </main>
          }
        />
        <Route path="/convert-token" element={<ConvertToken />} />
      </Routes>
      <Footer />
      <Assistant />
    </div>
  );
}

export default App;