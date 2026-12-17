'use client';

import { getImageProps } from 'next/image';
import Link from 'next/link';
import { useCallback } from 'react'
import { useLocation, useNavigate } from '@/lib/routerCompat';
import { FaWhatsapp } from 'react-icons/fa'
import { useDonation } from '../../contexts/DonationContext'
import heroWeb from '../../assets/img/monthlyMembershipCampaign/monthly_campaign_hero-web.webp'
import heroMobile from '../../assets/img/monthlyMembershipCampaign/monthly_campaign_hero-mob.webp'

const MonthlyMembershipCampaignHero = ({ hero }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { setDonationFormData, updateProjectDonation } = useDonation()

  const currentPageUrl = `${location.pathname}${location.search || ''}${location.hash || ''}`
  const membershipProjectId = 'membership-campaign'
  const membershipInitiativeId = 'monthly-membership-hero-card'
  const membershipAmount = 2500

  const handleMembershipCardClick = useCallback(() => {
    setDonationFormData({
      frequency: 'monthly',
      donation_frequency: 'monthly'
    })
    updateProjectDonation({
      projectId: membershipProjectId,
      initiativeId: membershipInitiativeId,
      projectTitle: '250,000 Movement',
      initiativeTitle: 'Monthly Membership',
      initiativeSubtitle: 'Hero card quick-start',
      quantity: 1,
      donationType: 'General',
      basePrice: membershipAmount,
      customAmount: 0,
      totalAmount: membershipAmount,
      frequency: 'monthly',
      donation_frequency: 'monthly'
    })
    navigate('/checkout', {
      state: {
        returnTo: currentPageUrl,
        donationItems: [{
          projectId: membershipProjectId,
          initiativeId: membershipInitiativeId,
          projectTitle: '250,000 Movement',
          initiativeTitle: 'Monthly Membership',
          quantity: 1,
          donationType: 'General',
          basePrice: membershipAmount,
          customAmount: 0,
          totalAmount: membershipAmount,
          frequency: 'monthly',
          donation_frequency: 'monthly'
        }],
        totalAmount: membershipAmount
      }
    })
  }, [navigate, setDonationFormData, updateProjectDonation, currentPageUrl])

  const commonHeroImg = {
    alt: 'MTJ Foundation beneficiary or programme',
    priority: true,
    fetchPriority: 'high',
    loading: 'eager',
    decoding: 'sync',
    quality: 65,
  }
  const {
    props: { srcSet: desktopSrcSet, ...heroImgProps },
  } = getImageProps({
    ...commonHeroImg,
    src: heroWeb,
    width: heroWeb.width,
    height: heroWeb.height,
    sizes: '(min-width: 768px) 50vw, 100vw',
  })
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({
    ...commonHeroImg,
    src: heroMobile,
    width: heroMobile.width,
    height: heroMobile.height,
    sizes: '100vw',
  })

  return (
    <section className="membership-hero" aria-labelledby="membership-title">
      <div className="membership-shell membership-hero__inner">
        <div className="membership-hero__copy">
          <p className="membership-hero__badge">MTJF MEMBERSHIP CAMPAIGN</p>
          <h1 id="membership-title">{hero.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="membership-hero__description">{hero.description}</p>
          <div className="membership-hero__actions">
            <a className="membership-button" href="#membership-plans">{hero.action}</a>
            <a className="membership-button membership-button--outline" href="https://wa.me/923001234567" target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Register on WhatsApp</a>
          </div>
          <p className="membership-hero__contact">Prefer to talk? Call <a href="tel:061111786853">061-111-786-853</a></p>
          <div className="membership-hero__mobile-actions">
            <a className="membership-button" href="#membership-plans">Join Our Support Community</a>
            <Link className="membership-button membership-button--outline" href="/donate">Donate now</Link>
          </div>
        </div>
        <div className="membership-hero__visual">
          <picture className="membership-art membership-art--hero">
            <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
            <img {...heroImgProps} />
          </picture>
          <div
            className="membership-member-card membership-member-card--clickable"
            role="link"
            tabIndex={0}
            aria-label="Start a Rs. 2500 monthly membership donation, go to checkout"
            onClick={handleMembershipCardClick}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                handleMembershipCardClick()
              }
            }}
          >
            <p>MONTHLY MEMBER</p>
            <strong>Rs. 2500</strong>
            <span>One steady gift, every month</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MonthlyMembershipCampaignHero
