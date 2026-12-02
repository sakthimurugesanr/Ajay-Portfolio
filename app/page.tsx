import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import Navbar from '@/components/Navbar';
import Hero3D from '@/components/Hero3D';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Work from '@/components/Work';
import Showreel from '@/components/Showreel';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import MotionRoot from '@/components/MotionRoot';
import Education from '@/components/Education';
import PastWork from '@/components/PastWork';

import { getReels, getWorkCollections } from '@/lib/work';

export default function Home() {
  return <MotionRoot>
    <Preloader /><Cursor /><ScrollProgress /><Navbar />
    <main id="main" tabIndex={-1}><Hero3D /><About /><Education /><Work /><PastWork collections={getWorkCollections()} /><Skills /><Showreel clips={getReels()} /><Process /><Testimonials /><Contact /></main>
    <Footer />
  </MotionRoot>;
}
