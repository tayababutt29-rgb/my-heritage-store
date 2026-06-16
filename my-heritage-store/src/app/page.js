import Navbar from './components/navbar.jsx';
import HeroSlider from './components/heroSlider.jsx';
import CollectionGrid from './components/collectionGrid.jsx';
import Projects from './components/projects.jsx';
import Philosophy from './components/philosophy.jsx';
import Footer from './components/footer.jsx';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] font-sans antialiased">
      <Navbar />
      <HeroSlider />
      <CollectionGrid />
      <Projects />
      <Philosophy />
      <Footer />
    </main>
  );
}