import Image from 'next/image';
import Careers from '@/views/Careers';
import image1 from '@/assets/img/career/hero_career.webp';
import '@/components/pageHeader/PageHeader.css';

export const metadata = {
  title: "Careers",
  description: "Explore career opportunities and open positions at MTJ Foundation.",
  alternates: { canonical: "/careers" },
};

export default function Page() {
  const hero = (
    <section className="page-header">
      <div className="page-header-container">
        <div className="page-header-image-wrapper">
          <Image
            src={image1}
            alt="Careers Page"
            className="page-header-image"
            sizes="(max-width: 640px) 384px, (max-width: 1024px) 90vw, 1200px"
            quality={65}
            priority
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );

  return <Careers hero={hero} />;
}
