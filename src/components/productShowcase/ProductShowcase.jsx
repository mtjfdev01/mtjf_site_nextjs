'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useInViewOnce } from '@/hooks/useInViewOnce'
import { assetSrc } from '@/lib/assetSrc'
import '../../common/styles/base.css'
import '../../common/styles/common.css'
import './ProductShowcase.css'

import chairmanImage from '../../assets/img/team/molana.webp'
import viceChairmanImage from '../../assets/img/team/yousaf.webp'
import ceoImage from '../../assets/img/team/IhtishamUllahQureshi.webp'
import cfoImage from '../../assets/img/team/MuhammadRashidIqbal.webp'
import hrImage from '../../assets/img/team/MuhammadFarukh.webp'
import ikramImage from '../../assets/img/team/IkramSeher.webp'

/* Team members that fill the carousel cards (existing project imagery). */
const portraits = [
  {
    id: 'portrait-1',
    name: 'Molana Tariq Jamil',
    role: 'Chairman',
    image: chairmanImage,
  },
  {
    id: 'portrait-2',
    name: 'Molana Yousaf Jamil',
    role: 'Vice Chairman',
    image: viceChairmanImage,
  },
  {
    id: 'portrait-3',
    name: 'Ihtisham Ullah Qureshi',
    role: 'Chief Executive Officer',
    image: ceoImage,
  },
  {
    id: 'portrait-4',
    name: 'Muhammad Rashid Iqbal',
    role: 'Chief Financial Officer',
    image: cfoImage,
  },
  {
    id: 'portrait-5',
    name: 'Muhammad Farukh',
    role: 'HR Manager',
    image: hrImage,
  },
]

/* Seconds a single card takes to travel one slot of the endless strip. */
const SECONDS_PER_CARD = 3.6
const MIN_COPIES = 2

const ProductShowcase = () => {
  const [sectionRef, isVisible] = useInViewOnce({ rootMargin: '120px', threshold: 0.05 })
  const fanRef = useRef(null)
  const stripRef = useRef(null)
  const cardRefs = useRef([])
  const metricsRef = useRef(null)
  const copyWidthRef = useRef(0)
  const travelRef = useRef(0)

  const [copies, setCopies] = useState(MIN_COPIES)

  /*
   * Cache each card's on-screen centre once per layout change, so the animation
   * loop never has to read layout (no per-frame reflow / jank).
   */
  const measure = useCallback(() => {
    const fan = fanRef.current
    const cards = cardRefs.current.filter(Boolean)
    if (!fan || cards.length < 2) return

    const pitch = cards[1].offsetLeft - cards[0].offsetLeft
    if (!pitch) return

    const fanRect = fan.getBoundingClientRect()
    const halfWidth = fanRect.width / 2
    if (!halfWidth) return

    metricsRef.current = {
      halfWidth,
      viewCentre: fanRect.left + halfWidth,
      cards: cards.map((card) => ({
        el: card,
        // offsetLeft is layout based (ignores transforms), so this stays valid
        // whatever the strip's current travel is.
        centre: fanRect.left + card.offsetLeft + card.offsetWidth / 2,
        last: null,
      })),
    }

    const copyWidth = pitch * portraits.length
    copyWidthRef.current = copyWidth

    // Keep the strip wide enough to always cover the viewport while looping.
    const needed = Math.max(
      MIN_COPIES,
      Math.ceil((halfWidth * 2 + copyWidth) / copyWidth)
    )
    setCopies((previous) => (previous === needed ? previous : needed))
  }, [])

  const applyFrame = useCallback(() => {
    const strip = stripRef.current
    const metrics = metricsRef.current
    if (!strip || !metrics) return

    const travel = travelRef.current
    strip.style.transform = `translate3d(${-travel}px, 0, 0)`

    const { halfWidth, viewCentre, cards } = metrics

    for (let index = 0; index < cards.length; index += 1) {
      const metric = cards[index]
      // -1 (far left) .. 0 (centred) .. 1 (far right) — CSS turns this into the arc.
      const proximity = Math.max(
        -1,
        Math.min(1, (metric.centre - travel - viewCentre) / halfWidth)
      )
      const value = proximity.toFixed(3)

      if (metric.last !== value) {
        metric.el.style.setProperty('--p', value)
        // |p| — how far the card sits from the centre of the arc.
        metric.el.style.setProperty('--pa', Math.abs(proximity).toFixed(3))
        metric.last = value
      }
    }
  }, [])

  useEffect(() => {
    const fan = fanRef.current
    const strip = stripRef.current
    if (!fan || !strip) return

    // Lay the arc out straight away so the row is never shown flattened.
    measure()
    applyFrame()

    let resizeFrame = 0
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        measure()
        applyFrame()
      })
    })

    resizeObserver.observe(fan)
    resizeObserver.observe(strip)

    let frame = 0
    let last = 0

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tick = (now) => {
      frame = requestAnimationFrame(tick)

      const metrics = metricsRef.current
      const copyWidth = copyWidthRef.current
      if (!metrics || !copyWidth || metrics.cards.length < 2) return

      const delta = last ? Math.min(now - last, 64) : 0
      last = now

      const pitch = metrics.cards[1].centre - metrics.cards[0].centre
      travelRef.current += (pitch / SECONDS_PER_CARD) * (delta / 1000)

      // One full copy of travel is visually identical, so wrap instead of resetting.
      if (travelRef.current >= copyWidth) travelRef.current -= copyWidth

      applyFrame()
    }

    // Only run the loop while the band is on screen — no idle CPU burn.
    if (isVisible && !reduceMotion) {
      frame = requestAnimationFrame(tick)
    } else if (reduceMotion) {
      // Static fallback: park the strip so a card sits on the centre of the arc.
      const { viewCentre, cards } = metricsRef.current ?? {}
      if (cards?.length) {
        let nearest = cards[0]
        let nearestDistance = Infinity
        cards.forEach((card) => {
          const distance = Math.abs(card.centre - viewCentre)
          if (distance < nearestDistance) {
            nearestDistance = distance
            nearest = card
          }
        })
        travelRef.current = nearest.centre - viewCentre
      }
      applyFrame()
    }

    return () => {
      if (frame) cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      resizeObserver.disconnect()
    }
  }, [isVisible, measure, applyFrame])

  const renderedCards = useMemo(() => {
    const list = []
    for (let copy = 0; copy < copies; copy += 1) {
      portraits.forEach((person) => {
        list.push({ key: `${copy}-${person.id}`, person, copy })
      })
    }
    return list
  }, [copies])

  return (
    <section ref={sectionRef} className="showcase" aria-label="Our Team">
      <div className="container">
        <div className="team-heading-block text-center p-32">
          <div className="team-heading-left">
            <h2 className="heading-secondary">Our Team</h2>

            <div className="team-heading-row">
              <h2 className="team-title">
                The People Behind the Mission</h2>
              <p>Behind every project are dedicated leaders, specialists, and volunteers who turn compassion into impact.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="showcase__fan" ref={fanRef}>
        <div className="showcase__stage">
          <div className="showcase__strip" ref={stripRef}>
            {renderedCards.map(({ key, person, copy }, index) => (
              <figure
                className="showcase__card"
                key={key}
                ref={(el) => {
                  if (el) cardRefs.current[index] = el
                  else delete cardRefs.current[index]
                }}
                aria-hidden={copy === 0 ? undefined : 'true'}
              >
                <img
                  className="showcase__image"
                  src={assetSrc(person.image)}
                  alt={copy === 0 ? person.name : ''}
                  loading={copy === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <figcaption className="showcase__caption">
                  <span className="showcase__name">{person.name}</span>
                  {person.role ? (
                    <span className="showcase__role">{person.role}</span>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
