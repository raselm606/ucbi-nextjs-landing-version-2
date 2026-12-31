import AboutFramework from "@/components/corporate/AboutFramework/AboutFramework";
import ApproachVision from "@/components/corporate/ApproachVision/ApproachVision";
import Commitment from "@/components/corporate/Commitment/Commitment";
import CorporateBlogs from "@/components/corporate/CorporateBlogs/CorporateBlogsFeed";
import CorporateFeatures from "@/components/corporate/CorporateFeatures";
import CorporateFooter from "@/components/corporate/CorporateFooter/CorporateFooter";
import CryptoPrice from "@/components/corporate/CryptoPrice/CryptoPrice";
import GlobalPresence from "@/components/corporate/GlobalPresence/GlobalPresence";
import HeroSection from "@/components/corporate/HeroSection";
import KeyFigures from "@/components/corporate/KeyFigures/KeyFigures";
import CorporateNavbar from "@/components/corporate/Navbar";
import OurApproach from "@/components/corporate/OurApproach";
import PartnersCP from "@/components/corporate/PartnersCP";
import StrategicTreasury from "@/components/corporate/StrategicTreasury/StrategicTreasury";
import WhatWeDo from "@/components/corporate/WhatWeDo/WhatWeDo";
import typography from "./LandingPageTypography.module.css";
import FloatingSectionNav from "@/components/shared/FloatingSectionNav/FloatingSectionNav";
import { marketSectionLinks } from "@/components/sections/EtfSectionChooser/etfSectionLinks";
const Homepage = () => {
  return (
    <> 
      <main className={typography.landingPage}>
            <CorporateNavbar />
            <HeroSection />
            <PartnersCP />
            <CorporateFeatures />
            <OurApproach />
            <AboutFramework />
            <KeyFigures />
            <WhatWeDo />
            <StrategicTreasury />
            <GlobalPresence />
            <ApproachVision />
            <Commitment />
            <CryptoPrice />
            <CorporateBlogs />
            <CorporateFooter />
            <FloatingSectionNav destinations={marketSectionLinks} basePath="/etf" label="Market and staking sections" />
          </main>
    </>
  )
}

export default Homepage
