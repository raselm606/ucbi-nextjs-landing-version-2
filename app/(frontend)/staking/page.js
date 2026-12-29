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

export const metadata = {
  title: "UCBI Earn | UCBI Banking",
  description: "Explore the planned UCBI Earn staking solution powered by Lagoon Finance",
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
    </main>
  </>;
}
