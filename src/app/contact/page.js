import Image from 'next/image';
import Contact from '@/views/Contact';
import image1 from '@/assets/img/hero/contact_us_hero.webp';
import '@/components/pageHeader/PageHeader.css';

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with MTJ Foundation offices in Pakistan, UK, USA, and Canada.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  const hero = (
    <section className="page-header">
      <div className="page-header-container">
        <div className="page-header-image-wrapper">
          <Image
            src={image1}
            alt="Contact"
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

  return <Contact hero={hero} />;
}
