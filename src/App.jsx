import React, {useEffect} from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import HomePage from './components/Pages/HomePage/HomePage'
import FAQs from './components/Pages/FAQs/FAQs';
import FeaturesPage from './components/Pages/FeaturesPage/FeaturesPage';
import Privacy from './components/Pages/Privacy/Privacy';
import { TitleUpdater } from './components/Pages/TitleUpdater';
import Payment from './components/Pages/Payment/Payment';


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // smooth slide to top
    });
  }, [pathname]);

  return null;
}

function App() {

  return (
    <Router>
      <ScrollToTop />
      <TitleUpdater/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/payment" element={<Payment />} />

        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/faqs" element={<FAQs />} />
      </Routes>
      {/* <TitleUpdater/> */}
    </Router>
  )
}

export default App
