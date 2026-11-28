import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { site } from './config/site';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      {site.demoMode && <div className="bg-amber-400 px-4 py-2 text-center text-sm font-medium text-ink">Demo concept: not an official RS Enterprises website. Content is sample only.</div>}
      <Navbar />
      <main><Home /></main>
      <Footer />
    </MotionConfig>
  );
}
