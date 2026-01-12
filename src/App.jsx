import Navbar from './components/Navbar.jsx';
import SpecsSection from './components/SpecsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#2d2d2d,_#1b1b1b_60%)] px-4 py-16 text-neutral-700">
      <div className="mx-auto max-w-6xl">
        <Navbar />
        <SpecsSection />
      </div>

      <ContactSection />
      <Footer />
    </div>
  );
}
