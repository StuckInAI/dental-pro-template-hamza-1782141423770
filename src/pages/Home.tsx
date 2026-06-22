import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import WhyUs from '@/components/WhyUs';
import Doctors from '@/components/Doctors';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Pricing />
      <WhyUs />
      <Doctors />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
