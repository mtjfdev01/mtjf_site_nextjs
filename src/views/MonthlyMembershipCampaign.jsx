'use client';

import { Suspense, lazy } from 'react'
import MonthlyMembershipCampaignHero from '../components/MonthlyMembershipCampaign/MonthlyMembershipCampaignHero'
import MembershipPlanCards from '../components/MonthlyMembershipCampaign/MembershipPlanCards'
import { monthlyMembershipCampaignData } from '../data/monthlyMembershipCampaignData'
import { monthlyMembershipCampaign } from "../utils/variables";
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import './MonthlyMembershipCampaign.css'

const OtherWaysToDonate = lazy(() => import('../components/waysToDonate/OtherWaysToDonate'))
const ProjectsTestimonial = lazy(() => import('../components/projectsTestimonial/ProjectsTestimonial'))
const MonthlyMembershipCampaignCta = lazy(() => import('../components/MonthlyMembershipCampaign/MonthlyMembershipCampaignCta'))
const MonthlyMembershipCampaignFaq = lazy(() => import('../components/MonthlyMembershipCampaign/MonthlyMembershipCampaignFaq'))
const MonthlyMembershipCampaignFooter = lazy(() => import('../components/MonthlyMembershipCampaign/MonthlyMembershipCampaignFooter'))

const MonthlyMembershipCampaign = () => {
  const { hero, plans, faqs } = monthlyMembershipCampaignData
  const [belowFoldRef, showBelowFold] = useIntersectionObserver({ rootMargin: '200px' })

  return (
    <main className="membership-page">
      <MonthlyMembershipCampaignHero hero={hero} />
      <MembershipPlanCards plans={plans} />
      <div ref={belowFoldRef} style={{ minHeight: '200px' }}>
        {showBelowFold && (
          <Suspense fallback={null}>
            <OtherWaysToDonate />
            <ProjectsTestimonial
              videos={monthlyMembershipCampaign.videos}
              title={monthlyMembershipCampaign.title}
              subtitle={monthlyMembershipCampaign.subtitle}
            />
            <MonthlyMembershipCampaignCta />
            <MonthlyMembershipCampaignFaq faqs={faqs} />
            <MonthlyMembershipCampaignFooter />
          </Suspense>
        )}
      </div>
    </main>
  )
}

export default MonthlyMembershipCampaign
