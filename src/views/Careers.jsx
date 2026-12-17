'use client';

import React, { Suspense, lazy } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import Career from "../components/career/Career";

const JoinTeam = lazy(() => import("../components/JoinTeam/JoinTeam"));
const WhistleblowerPolicy = lazy(() =>
  import("../components/WhistleblowerPolicy/WhistleblowerPolicy")
);
const DonationCta = lazy(() =>
  import("../components/donationCta/DonationCta")
);
const Footer = lazy(() => import("../components/footer/Footer"));
const Newsletter = lazy(() => import("../components/newsletter/Newsletter"));

const Careers = ({ hero }) => {
  // Below-the-fold components - load on scroll
  const [restRef, showRest] = useIntersectionObserver({
    rootMargin: '200px',
  });

  return (
    <>
      {hero}
      <Career />

      <div ref={restRef} style={{ minHeight: '200px' }}>
        {showRest && (
          <Suspense fallback={null}>
            <JoinTeam />
            <WhistleblowerPolicy />
            <Newsletter />
            <DonationCta />
            <Footer />
          </Suspense>
        )}
      </div>
    </>
  );
};

export default Careers;
