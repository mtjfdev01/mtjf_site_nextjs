import Image from 'next/image';
import Projects from '@/views/Projects';
import image1 from '@/assets/img/projects/hero-project.webp';
import '@/components/pageHeader/PageHeader.css';

export const metadata = {
  title: "Our Projects",
  description: "Explore MTJ Foundation welfare programs including health, education, clean water, Apna Ghar, disaster management, and community services.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  const hero = (
    <section className="page-header">
      <div className="page-header-container">
        <div className="page-header-image-wrapper">
          <Image
            src={image1}
            alt="Our Projects"
            className="page-header-image"
            sizes="(max-width: 640px) 384px, (max-width: 1024px) 90vw, 1200px"
            quality={50}
            priority
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );

  return <Projects hero={hero} />;
}
