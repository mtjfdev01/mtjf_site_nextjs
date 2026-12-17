import PageHeader from '@/components/pageHeader/PageHeader';
import image1 from '@/assets/img/about/hero-image.webp';
import viceChairmanImage from '@/assets/img/about/yousaf_sb.webp';
import viceChairmanImageMobile from '@/assets/img/about/yousaf_sb_sm.webp';
import chairmanImage from '@/assets/img/directors/molana_sahib_sm.webp';
import OurStory from '@/components/ourStory/OurStory';
import Mission from '@/components/mission/Mission';
import CoreValues from '@/components/coreValues/CoreValues';
import Directors from '@/components/directors/Directors';
import ProductShowcase from '@/components/productShowcase/ProductShowcase';
import FinancialReports from '@/components/financialReports/FinancialReports';
import Newsletter from '@/components/newsletter/Newsletter';
import DonationCta from '@/components/donationCta/DonationCta';
import Footer from '@/components/footer/Footer';

export const metadata = {
  title: 'Product Showcase Preview',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <PageHeader title="About Us" image={image1} />
      <OurStory />
      <Mission />
      <CoreValues />
      <Directors
        directorRole="Chairman"
        mobileImageUrl={chairmanImage}
      />
      <Directors
        imageUrl={viceChairmanImage}
        mobileImageUrl={viceChairmanImageMobile}
        directorName="Molana Yousaf Jamil"
        directorRole="Vice Chairman"
        directorTexts={[
          "Molana Yousaf Jamil continues the legacy of service with a relentless focus on community uplift. He oversees programs that bring educational and spiritual guidance to families across Pakistan.",
          "As Vice Chairman, he champions initiatives that strengthen social welfare, ensuring transparency and compassion remain at the heart of every MTJ Foundation project.",
          "His vision inspires our teams to lead with humility, fostering a culture rooted in faith, integrity, and inclusive progress.",
        ]}
      />
      <ProductShowcase />
      <FinancialReports />
      <Newsletter />
      <DonationCta />
      <Footer />
    </>
  );
}
