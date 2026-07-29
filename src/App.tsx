import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import RoboVedhaPage from './pages/RoboVedhaPage';
import StemPage from './pages/StemPage';
import TuitionsPage from './pages/TuitionsPage';
import FloatingShape from './components/canvas/FloatingShape';

function App() {
  return (
    <div className="relative min-h-screen bg-brand-dark text-white font-sans overflow-x-hidden">
      
      {/* 3D Background Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FloatingShape />
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col min-h-screen pointer-events-none">
        <Header />
        
        {/* Pointer-events-auto re-enables clicking on the actual content */}
        <main className="flex-grow pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pointer-events-auto">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/robo-vedha" element={<RoboVedhaPage />} />
            <Route path="/stem" element={<StemPage />} />
            <Route path="/tuitions" element={<TuitionsPage />} />
          </Routes>
        </main>

        <Footer />
      </div>

    </div>
  );
}

export default App;