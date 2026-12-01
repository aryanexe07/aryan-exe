'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionWrapper from '@/components/SectionWrapper';
import { Calendar, Plus, Briefcase, GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface MajorEntryData {
  company: string;
  logo?: string;
  role: string;
  dateRange: string;
  highlights: string[];
}

interface MinorEntryData {
  type: string;
  title: string;
  detail: string;
}

const techspaceEntry: MajorEntryData = {
  company: 'Techspace',
  logo: '/techspace.jpeg',
  role: 'Mentor & Lead',
  dateRange: '2026 – Present',
  highlights: [
    'Mentoring student developers in full-stack engineering, system design, and competitive coding',
    'Leading hands-on technical tracks, architecture reviews, and structured problem-solving sessions',
    'Preparing and mentoring teams for national hackathons and technical competitions',
  ],
};

const fossClubEntry: MajorEntryData = {
  company: 'FOSS Club',
  logo: '/foss.jpeg',
  role: 'Docs Lead',
  dateRange: '2026 – Present',
  highlights: [
    'Leading open-source documentation standards, repo architecture, and contributor governance',
    'Co-organizing and leading execution for Hackprix, the upcoming college-level hackathon with the FOSS team',
    'Streamlining onboarding workflows and git best practices for new open-source contributors',
  ],
};

const trezixEntry: MajorEntryData = {
  company: 'Trezix',
  logo: '/trezix.png',
  role: 'AI/ML Intern',
  dateRange: 'Jun 2026 – Aug 2026 · 3 mos',
  highlights: [
    'Built and maintained data extraction pipelines for complex document processing workflows',
    'Developed a modular PDF-to-JSON extraction engine using pdfplumber across layout, profile, extraction, and validation stages',
    'Engineered custom parsing logic to normalize structured table and key-value pairs with high accuracy',
    'Collaborated with the engineering team to optimize extraction reliability and production throughput',
  ],
};

const minorEntries: MinorEntryData[] = [
  { type: 'Hackathon Winner', title: 'Black Swan @ Hacklytics 2025', detail: 'Best Finance Hack — quantitative portfolio risk & stress-testing platform' },
  { type: 'Hackathon', title: 'Sutra Labs @ CODEX 3.0', detail: 'AI & full-stack intervention orchestration engine with Next.js, FastAPI, and Rust CLI' },
  { type: 'Engine', title: 'PolySketch', detail: 'Multi-threaded Rust & Python geometric image reconstruction engine (2.3M evals/s)' },
  { type: 'Client Work', title: 'Resource Revolution Group', detail: 'Production corporate site for an independent Solar EPC & clean energy consultancy' },
  { type: 'Hackathon Organizing', title: 'Hackprix', detail: 'Leading and organizing the upcoming college-level hackathon with the FOSS Club team' },
  { type: 'Project', title: 'unio', detail: 'Full-stack unified workflows and collaborative data platform built post-Trezix internship' },
  { type: 'Hackathon', title: 'Smart India Hackathon (SIH)', detail: 'Engineered apix API orchestration & ULPF logistics data framework' },
  { type: 'Hackathon', title: 'Semicon Hackathon', detail: 'Built AI-SEM Image Restoration deep learning denoising pipeline' },
  { type: 'Hackathon', title: 'SRM Builds', detail: 'Participant & finalist with Verge memory organization tool' },
  { type: 'Project', title: 'Splitzy', detail: 'Offline-first, UPI-native expense-splitting app for Indian groups' },
  { type: 'Open-Source PR', title: 'telescope.nvim', detail: 'Merged documentation fix in layout_strategies.lua' },
  { type: 'Campus Ambassador', title: 'Movzee', detail: 'Campus outreach, student community engagement, and event facilitation' },
  { type: 'Competitive Programming', title: 'LeetCode', detail: 'Weekly Contest 500 — 4/4 problems solved' },
];

function TealBackground() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          right: '5%',
          top: '30%',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: 'rgba(20,184,166,0.04)',
        }}
      />
      <div style={{
        position: 'absolute', right: '5%', top: '20%',
        width: '30%', height: '50%',
        background: 'radial-gradient(ellipse, rgba(20,184,166,0.05) 0%, transparent 70%)',
        filter: 'blur(30px)',
      }} />
    </div>
  );
}

export default function CareerSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackLineRef = useRef<HTMLDivElement>(null);
  const indicatorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackLineRef.current || !indicatorDotRef.current) return;

    const scrollContainer = sectionRef.current.closest('.scroll-area') || window;

    const ctx = gsap.context(() => {
      // Progressively fill timeline track line height & move indicator dot based on scroll
      gsap.fromTo(
        trackLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scrollContainer,
            start: 'top 30%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        indicatorDotRef.current,
        { top: '0%' },
        {
          top: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scrollContainer,
            start: 'top 30%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      // Fade-in cards progressively as timeline progresses
      const items = gsap.utils.toArray<HTMLElement>('.career-item-node');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: item,
              scroller: scrollContainer,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWrapper section="CAREER" scrollable={true}>
      <TealBackground />

      <div
        ref={sectionRef}
        className="career-main-container"
        style={{
          minHeight: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '2.5rem 4rem 6rem 4rem',
          position: 'relative',
          zIndex: 2,
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="career-header" style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: 'var(--font-label)', fontSize: '15px', letterSpacing: '0.25em', color: '#14B8A6', marginBottom: '0.35rem' }}>
            CAREER JOURNEY
          </p>
          <h2 style={{ fontFamily: 'var(--font-hero)', fontSize: 'clamp(36px, 6vw, 64px)', color: 'var(--text)', lineHeight: 1 }}>
            Timeline & <span style={{ color: '#14B8A6' }}>Milestones</span>
          </h2>
        </motion.div>

        {/* Scroll-Driven Timeline alternating layout */}
        <div style={{ position: 'relative', width: '100%', padding: '1rem 0' }}>
          {/* Vertical Track Line Container */}
          <div style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            top: '1.5rem',
            bottom: '3.5rem',
            width: '4px',
            background: 'rgba(20, 184, 166, 0.15)',
            borderRadius: '2px',
          }} className="timeline-line-center">
            {/* Animated filling line */}
            <div
              ref={trackLineRef}
              style={{
                width: '100%',
                height: '100%',
                background: '#14B8A6',
                borderRadius: '2px',
                transformOrigin: 'top center',
                boxShadow: '0 0 10px rgba(20, 184, 166, 0.5)',
              }}
            />
            {/* Moving Indicator Dot */}
            <div
              ref={indicatorDotRef}
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#14B8A6',
                border: '3px solid var(--bg)',
                boxShadow: '0 0 12px #14B8A6',
                zIndex: 4,
              }}
            />
          </div>

          {/* Timeline Nodes (Alternating Present -> Past) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>

            {/* 1. MAJOR ENTRY: TECHSPACE (Left Content, Right Image) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MajorTextCard data={techspaceEntry} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MajorImageCard src={techspaceEntry.logo!} alt={techspaceEntry.company} />
              </div>
            </div>

            {/* MINOR ENTRY: Hackprix Organizing (Right Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left" />
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MinorTextCard item={minorEntries[0]} />
              </div>
            </div>

            {/* 2. MAJOR ENTRY: FOSS CLUB (Right Content, Left Image) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MajorImageCard src={fossClubEntry.logo!} alt={fossClubEntry.company} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MajorTextCard data={fossClubEntry} />
              </div>
            </div>

            {/* MINOR ENTRY: unio Project (Left Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MinorTextCard item={minorEntries[1]} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right" />
            </div>

            {/* 3. MAJOR ENTRY: TREZIX INTERNSHIP (Left Content, Right Image) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MajorTextCard data={trezixEntry} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MajorImageCard src={trezixEntry.logo!} alt={trezixEntry.company} />
              </div>
            </div>

            {/* MINOR ENTRY: Smart India Hackathon (Right Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left" />
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MinorTextCard item={minorEntries[2]} />
              </div>
            </div>

            {/* MINOR ENTRY: Semicon Hackathon (Left Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MinorTextCard item={minorEntries[3]} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right" />
            </div>

            {/* MINOR ENTRY: SRM Builds (Right Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left" />
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MinorTextCard item={minorEntries[4]} />
              </div>
            </div>

            {/* MINOR ENTRY: Splitzy (Left Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MinorTextCard item={minorEntries[5]} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right" />
            </div>

            {/* MINOR ENTRY: telescope.nvim Open-Source PR (Right Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left" />
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MinorTextCard item={minorEntries[6]} />
              </div>
            </div>

            {/* MINOR ENTRY: Movzee (Left Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left">
                <MinorTextCard item={minorEntries[7]} />
              </div>
              <div style={{ width: '45%' }} className="timeline-side-right" />
            </div>

            {/* MINOR ENTRY: LeetCode Contest (Right Content) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
            }} className="career-item-node timeline-node-item">
              <div style={{ width: '45%' }} className="timeline-side-left" />
              <div style={{ width: '45%' }} className="timeline-side-right">
                <MinorTextCard item={minorEntries[8]} />
              </div>
            </div>

            {/* 3. ANCHOR ENTRY: SRM UNIVERSITY (Centered/Aligned Node) */}
            <div className="career-item-node timeline-anchor-node" style={{
              display: 'flex',
              justifyContent: 'center',
              width: '100%',
              position: 'relative',
              paddingTop: '1.5rem',
              zIndex: 3,
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.85rem 1.4rem',
                borderRadius: '9999px',
                background: 'var(--card)',
                border: '1.5px solid rgba(20, 184, 166, 0.4)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25), 0 0 15px rgba(20, 184, 166, 0.12)',
                color: 'var(--text)',
                fontFamily: 'var(--font-label)',
                fontSize: '14px',
                zIndex: 4,
              }}>
                <GraduationCap size={18} color="#14B8A6" style={{ flexShrink: 0 }} />
                <span><strong style={{ color: '#14B8A6', fontWeight: 600 }}>SRM University</strong> — B.Tech Computer Science Engineering, started 2025</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .career-main-container {
            padding: 2rem 2.5rem 5rem 2.5rem !important;
          }
        }
        @media (max-width: 768px) {
          .career-main-container {
            padding: 1.5rem 1.25rem 4.5rem 1.25rem !important;
          }
          .career-header {
            margin-bottom: 2rem !important;
          }
          .timeline-line-center {
            left: 18px !important;
            transform: none !important;
            bottom: 3.5rem !important;
          }
          .timeline-node-item {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1rem !important;
            padding-left: 40px !important;
          }
          .timeline-anchor-node {
            justify-content: flex-start !important;
            padding-left: 40px !important;
          }
          .timeline-side-left, .timeline-side-right {
            width: 100% !important;
          }
        }
      `}</style>
    </SectionWrapper>
  );
}

function MajorTextCard({ data }: { data: MajorEntryData }) {
  return (
    <div
      style={{
        padding: '1.5rem',
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        borderLeft: '4px solid #14B8A6',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'rgba(20,184,166,0.4)';
        el.style.boxShadow = '0 8px 24px rgba(20,184,166,0.08)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'var(--border)';
        el.style.boxShadow = 'none';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-hero)', fontSize: '20px', color: 'var(--text)', margin: 0 }}>
          {data.role}
        </h3>
        <span style={{
          fontFamily: 'var(--font-label)', fontSize: '14px', letterSpacing: '0.1em',
          padding: '0.2rem 0.5rem', borderRadius: '10px',
          background: 'rgba(20,184,166,0.1)', color: '#14B8A6',
        }}>
          {data.dateRange}
        </span>
      </div>
      <p style={{ fontFamily: 'var(--font-label)', fontSize: '14px', color: '#14B8A6', marginBottom: '0.75rem', marginTop: 0 }}>
        {data.company}
      </p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {data.highlights.map((h, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            <Plus size={12} color="#14B8A6" style={{ flexShrink: 0, marginTop: '3px' }} />
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MajorImageCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      aspectRatio: '16 / 10',
      borderRadius: '16px',
      overflow: 'hidden',
      border: '1px solid var(--border)',
      background: 'var(--card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
    }}>
      <Image
        src={src}
        alt={alt}
        width={320}
        height={200}
        unoptimized
        style={{
          maxHeight: '100%',
          maxWidth: '100%',
          objectFit: 'contain',
          borderRadius: '10px',
        }}
      />
    </div>
  );
}

function MinorTextCard({ item }: { item: MinorEntryData }) {
  return (
    <div
      style={{
        padding: '1rem 1.25rem',
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '14px',
        borderLeft: '2px solid rgba(20,184,166,0.4)',
        transition: 'border-color 0.25s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'rgba(20,184,166,0.35)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'var(--border)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '14px', fontFamily: 'var(--font-label)', color: '#14B8A6', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
        <span>{item.type}</span>
        <span>•</span>
        <span style={{ color: 'var(--text)' }}>{item.title}</span>
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
        {item.detail}
      </p>
    </div>
  );
}
