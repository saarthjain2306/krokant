import { TinProvider } from './context/TinContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TickerRibbon } from './components/TickerRibbon';
import { CookieBreakLab } from './components/CookieBreakLab';
import { CounterCookiesSection } from './components/CounterCookiesSection';
import { VideoReelsSection } from './components/VideoReelsSection';
import { CookieTinSection } from './components/CookieTinSection';
import { CookieTinModal } from './components/CookieTinModal';
import { CraftTempsSection } from './components/CraftTempsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CateringSection } from './components/CateringSection';
import { GallerySection } from './components/GallerySection';
import { NewsletterSection } from './components/NewsletterSection';
import { FooterSection } from './components/FooterSection';
import { ToastNotification } from './components/ToastNotification';

export function App() {
  return (
    <TinProvider>
      <Navbar />
      <main>
        <HeroSection />
        <TickerRibbon />
        <CookieBreakLab />
        <CounterCookiesSection />
        <VideoReelsSection />
        <CookieTinSection />
        <CraftTempsSection />
        <ReviewsSection />
        <CateringSection />
        <GallerySection />
        <NewsletterSection />
      </main>
      <FooterSection />
      <CookieTinModal />
      <ToastNotification />
    </TinProvider>
  );
}

export default App;
