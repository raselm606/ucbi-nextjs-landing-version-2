import StakingNavbar from "@/components/corporate/staking/StakingNavbar";
import StakingHero from "@/components/corporate/staking/StakingHero";
import StakingPartners from "@/components/corporate/staking/StakingPartners";
import StakingFeatures from "@/components/corporate/staking/StakingFeatures";
import StakingApproach from "@/components/corporate/staking/StakingApproach";
import StakingExample from "@/components/corporate/staking/StakingExample";
import StakingVaultGuide from "@/components/corporate/staking/StakingVaultGuide";
import StakingCryptoPrice from "@/components/corporate/staking/StakingCryptoPrice/StakingCryptoPrice";
import StakingBlogsFeed from "@/components/corporate/staking/StakingBlogs/StakingBlogsFeed";
import StakingFooter from "@/components/corporate/staking/StakingFooter/StakingFooter";
import typography from "./StakingPageTypography.module.css";
import FloatingSectionNav from "@/components/shared/FloatingSectionNav/FloatingSectionNav";
import { marketSectionLinks } from "@/components/sections/EtfSectionChooser/etfSectionLinks";

export const metadata = {
  title: "UCBI Banking – Staking & Digital Asset Yield",
  description: "Earn potential rewards in UCBI through a dedicated staking vault on BNB Smart Chain targeting a 6% annual yield powered by Lagoon Finance and treasury-funded rewards.",
};

export default function StakingPage() {
  return <>
    <StakingNavbar />
    <main className={typography.stakingPage}>
      <StakingHero />
      <StakingPartners />
      <StakingFeatures />
      <StakingApproach />
      <StakingVaultGuide />
      <StakingExample />
      <div id="staking-markets"><StakingCryptoPrice /></div>
      <div id="staking-blog"><StakingBlogsFeed /></div>
      <StakingFooter />
      <FloatingSectionNav destinations={marketSectionLinks} basePath="/etf" label="Market and staking sections" />
    </main>
  </>;
}
