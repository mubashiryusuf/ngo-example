import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import EWaste from './pages/EWaste';
import Programs from './pages/Programs';
import Corporate from './pages/Corporate';
import Grants from './pages/Grants';
import Impact from './pages/Impact';
import Governance from './pages/Governance';
import Blog from './pages/Blog';
import GetInvolved from './pages/GetInvolved';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ewaste-to-education" element={<EWaste />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/corporate-sustainability-partnership" element={<Corporate />} />
          <Route path="/institutional-grants" element={<Grants />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        </Routes>
      </Layout>
    </Router>
  );
}
