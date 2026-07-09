import Navbar from './components/Navbar/Navbar';
import HeroSection from './components/Hero/HeroSection';
import ProblemSection from './components/Problem/ProblemSection';
import SolutionSection from './components/Solution/SolutionSection';
import ProductDemoSection from './components/ProductDemo/ProductDemoSection';
import HowItWorksSection from './components/HowItWorks/HowItWorksSection';
import UseCasesSection from './components/UseCases/UseCasesSection';
import PlatformSection from './components/Platform/PlatformSection';
import WhyUsSection from './components/WhyUs/WhyUsSection';
import ContactSection from './components/Contact/ContactSection';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ProductDemoSection />
        <HowItWorksSection />
        <UseCasesSection />
        <PlatformSection />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
