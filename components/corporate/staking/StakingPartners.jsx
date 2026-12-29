import Partnerblack from "@/components/corporate/Partnerblack/Partnerblack";
import styles from "@/components/corporate/corporate.module.css";

const StakingPartners = () => {
  return (
    <section className={`${styles.page} ${styles.partners}`} aria-label="Our partners">
      <span className={styles.partnerLabel}>OUR PARTNERS</span>
      <div className={styles.partnerContent}>
        <Partnerblack />
      </div>
    </section>
  );
};

export default StakingPartners;
