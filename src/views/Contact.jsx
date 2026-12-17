'use client';

import React, { Suspense, lazy } from 'react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import ContactSection from '../components/contact/ContactSection'

const ContactMap = lazy(() =>
  import('../components/contant-us/ContactMap')
)
const InternationalOffices = lazy(() =>
  import('../components/contant-us/InternationalOffices')
)
const NationalOffices = lazy(() =>
  import('../components/contant-us/NationalOffices')
)
const DonationCta = lazy(() =>
  import('../components/donationCta/DonationCta')
)
const Footer = lazy(() => import('../components/footer/Footer'))
const Newsletter = lazy(() => import('../components/newsletter/Newsletter'))

const Contact = ({ hero }) => {
  // Below-the-fold sections - load on scroll
  const [secondSectionRef, showSecondSection] = useIntersectionObserver({
    rootMargin: '150px'
  });
  const [restRef, showRest] = useIntersectionObserver({
    rootMargin: '200px'
  });

  const handleSubmit = (data) => {
    console.log(data)
  }

  return (
    <>
      {hero}
      <ContactSection onSubmit={handleSubmit} />

      <div ref={secondSectionRef} style={{ minHeight: '200px' }}>
        {showSecondSection && (
          <Suspense fallback={null}>
            <NationalOffices />
            <InternationalOffices />
            <ContactMap />
          </Suspense>
        )}
      </div>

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
}

export default Contact
