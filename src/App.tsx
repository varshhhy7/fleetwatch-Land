import Navbar from './components/Navbar/Navbar';
import HeroSection from './components/Hero/HeroSection';
import ContactSection from './components/Contact/ContactSection';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
