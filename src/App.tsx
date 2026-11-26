import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CareerTimeline } from './components/CareerTimeline';
import { Achievements } from './components/Achievements';
import { ExpertiseDashboard } from './components/ExpertiseDashboard';
import { ConsultingServices } from './components/ConsultingServices';
import { InternationalExperience } from './components/InternationalExperience';
import { EducationCredentials } from './components/EducationCredentials';
import { BrandExperience } from './components/BrandExperience';
import { BusinessPhilosophy } from './components/BusinessPhilosophy';
import { InsightsSection } from './components/InsightsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE4] text-[#172A30]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <CareerTimeline />
        <Achievements />
        <ExpertiseDashboard />
        <ConsultingServices onSelectService={setSelectedService} />
        <InternationalExperience />
        <EducationCredentials />
        <BrandExperience />
        <BusinessPhilosophy />
        <InsightsSection />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default App;
