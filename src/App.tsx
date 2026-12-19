import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Cursor } from '@/components/motion/cursor'
import { Navbar } from '@/components/site/navbar'
import { Story } from '@/components/site/story'
import { ServicesSection } from '@/components/services/services-section'
import { Clients, WhyChoose } from '@/components/site/clients'
import { Team } from '@/components/site/team'
import { Careers, CareersPage, JobDetailPage } from '@/components/site/careers'
import { EventsSection, EventsPage, EventDetailPage } from '@/components/site/events'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { Assistant } from '@/components/site/assistant'
import { WhatsAppButton } from '@/components/site/whatsapp'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ruxin px-5 py-3 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Cursor />
      <ScrollBehaviour />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/:jobId" element={<JobDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Assistant />
      <WhatsAppButton />
    </>
  )
}
