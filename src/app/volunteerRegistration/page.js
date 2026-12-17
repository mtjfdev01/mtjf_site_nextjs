import Image from 'next/image';
import VolunteerRegistration from '@/views/VolunteerRegistration';
import image1 from '@/assets/img/hero section for about/hero-about.webp';
import '@/components/pageHeader/PageHeader.css';

export const metadata = {
  title: "Volunteer Registration",
  description: "Register as a volunteer with MTJ Foundation and serve communities across Pakistan.",
  alternates: { canonical: "/volunteerRegistration" },
};

export default function Page() {
  const hero = (
    <section className="page-header">
      <div className="page-header-container">
        <div className="page-header-image-wrapper">
          <Image
            src={image1}
            alt="Volunteer Registration"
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

  return <VolunteerRegistration hero={hero} />;
}
