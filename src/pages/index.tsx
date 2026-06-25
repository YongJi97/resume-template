import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import AboutSection from '../components/site/AboutSection';
import ContactSection from '../components/site/ContactSection';
import EducationSection from '../components/site/EducationSection';
import ExperienceSection from '../components/site/ExperienceSection';
import GallerySection from '../components/site/GallerySection';
import HeroSection from '../components/site/HeroSection';
import Navbar from '../components/site/Navbar';
import SiteFooter from '../components/site/SiteFooter';
import SkillsSection from '../components/site/SkillsSection';
import {siteMeta} from '../siteData';

const Home: FC = memo(() => {
  return (
    <Page description={siteMeta.description} title={siteMeta.title}>
      <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-cyan-400/30">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <GallerySection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </Page>
  );
});

Home.displayName = 'Home';
export default Home;
