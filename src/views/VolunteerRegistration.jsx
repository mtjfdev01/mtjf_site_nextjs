'use client';

import React, { Suspense, lazy } from 'react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import VolunteerSection from '../components/volunteer/VolunteerSection'
import VolunteerCards from '../components/volunteerCards/VolunteerCards'

const Footer = lazy(() => import('../components/footer/Footer'))
const Newsletter = lazy(() => import('../components/newsletter/Newsletter'))
const DonationCta = lazy(() => import('../components/donationCta/DonationCta'))

const VolunteerRegistration = ({ hero }) => {
  // Rest of components - loads on scroll
  const [restRef, showRest] = useIntersectionObserver({
    rootMargin: '200px'
  });

  return (
    <>
      {hero}
      <VolunteerCards />
      <VolunteerSection />
      <div ref={restRef} style={{ minHeight: '200px' }}>
        {showRest && (
          <Suspense fallback={null}>
            <Newsletter />
            <DonationCta />
            <Footer />
          </Suspense>
        )}
      </div>
    </>
  )
};

export default VolunteerRegistration;
