import Navbar from "./components/Navbar/Navbar";
import HeroSlider from "./components/Hero/HeroSlider";
import StatsSection from "./components/Home/StatsSection";
import ServicesSection from "./components/Home/ServicesSection";
import WorkflowSection from "./components/Home/WorkflowSection";
import MilestonesSection from "./components/Home/MilestonesSection";
import PartnersSection from "./components/Home/PartnersSection";
import QuoteForm from "./components/Home/QuoteForm";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <main className="relative min-h-screen w-full font-sans antialiased overflow-x-hidden">
      <Navbar />
      <HeroSlider />
      <StatsSection />
      <ServicesSection />
      <WorkflowSection />
      <MilestonesSection />
      <PartnersSection />
      <QuoteForm />
      <Footer />
    </main>
  );
}

export default App;
