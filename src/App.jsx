import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import PracticeAreas from './components/PracticeAreas';
import WhyChooseUs from './components/WhyChooseUs';
import Team from './components/Team';
import SuccessStories from './components/SuccessStories';
import ClientReviews from './components/ClientReviews';
import Statistics from './components/Statistics';
import FAQ from './components/FAQ';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-50 text-primary-900 overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <PracticeAreas />
        <WhyChooseUs />
        <Statistics />
        <Team />
        <SuccessStories />
        <ClientReviews />
        <FAQ />
        <ConsultationForm />
      </main>
      <Footer />
    </div>
  );
}
