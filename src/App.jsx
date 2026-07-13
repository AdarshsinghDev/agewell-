import { useState } from 'react';
import './index.css';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Purpose      from './components/Purpose';
import WhoIsItFor   from './components/WhoIsItFor';
import Services     from './components/Services';
import Programs     from './components/Programs';
import Testimonials from './components/Testimonials';
import Gallery      from './components/Gallery';
import CTASection   from './components/CTASection';
import Footer       from './components/Footer';
import MembershipModal from './components/MembershipModal';

export default function App() {
  // Controls the membership modal — passed down as prop
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div style={{ background: '#FAF7F2' }}>
      <Navbar    onApply={() => setModalOpen(true)} />
      <Hero      onApply={() => setModalOpen(true)} />
      <About />
      <Purpose />
      <WhoIsItFor />
      <Services />
      <Programs />
      <Testimonials />
      <Gallery />
      <CTASection onApply={() => setModalOpen(true)} />
      <Footer />

      {/* Membership modal — rendered at root so it overlays everything */}
      <MembershipModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
