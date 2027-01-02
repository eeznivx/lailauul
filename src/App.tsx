import { Navigate, Route, Routes } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ScrollTop } from './components/ScrollTop'
import { About } from './pages/About'
import { BlogGrid } from './pages/BlogGrid'
import { BlogList } from './pages/BlogList'
import { BlogPost } from './pages/BlogPost'
import { Cv } from './pages/Cv'
import { HireMe } from './pages/HireMe'
import { NotFound } from './pages/NotFound'
import { Home } from './pages/Home'
import { WhatIDo } from './pages/WhatIDo'
import { WorkDetail } from './pages/WorkDetail'
import { Works } from './pages/Works'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-me" element={<About />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/what-i-do" element={<WhatIDo />} />
          <Route path="/works" element={<Navigate to="/my-works" replace />} />
          <Route path="/my-works" element={<Works />} />
          <Route path="/works/:slug" element={<WorkDetail />} />
          <Route path="/rt-portfolios/:slug" element={<WorkDetail />} />
          <Route path="/blog" element={<Navigate to="/blog-list" replace />} />
          <Route path="/my-blog" element={<BlogGrid />} />
          <Route path="/blog-list" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/:slug" element={<BlogPost />} />
          <Route path="/hire-me" element={<HireMe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ScrollTop />
      <Analytics />
    </>
  )
}
