'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><Link className="brand" href="/" aria-label="Codewithmonk home"><Image src="/assets/codewithmonk-crest.svg" alt="" width={42} height={42} priority/><span>codewithmonk<span className="brand-dot">.</span></span></Link><nav className={open ? 'primary-nav is-open' : 'primary-nav'}><Link onClick={() => setOpen(false)} href="/work">Work</Link><Link onClick={() => setOpen(false)} href="/consulting">Services</Link><Link onClick={() => setOpen(false)} href="/#about">About</Link><Link onClick={() => setOpen(false)} href="/contact">Contact</Link></nav><Link className="header-cta" href="/contact">Start a project <span>↗</span></Link><button className="nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button></header>;
}

export function SiteFooter() { return <footer className="site-footer"><Link className="footer-brand" href="/">CODEWITHMONK<span>.</span></Link><p>Freelance software engineer · Working globally</p><div className="footer-links"><a href="https://instagram.com/codewithmonk" target="_blank" rel="noreferrer">Instagram</a><a href="https://tiktok.com/@codemonkexplains" target="_blank" rel="noreferrer">TikTok</a><a href="https://youtube.com/@codemonkexplains" target="_blank" rel="noreferrer">YouTube</a><a href="mailto:codewithmonk0@gmail.com">Email ↗</a></div><small>© {new Date().getFullYear()} Codewithmonk Technologies</small></footer>; }

export function ProjectArtwork({ project, priority = false }) {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const videoRef = useRef(null);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      const allowed = !preference.matches;
      setMotionAllowed(allowed);
      if (allowed) videoRef.current?.play().catch(() => {});
      else videoRef.current?.pause();
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  if (project.video) return <div className={'project-art has-video art-'+project.visual} role="img" aria-label={project.alt}><video ref={videoRef} className="project-video" src={project.video} muted playsInline autoPlay={motionAllowed} loop={motionAllowed} preload="auto" aria-hidden="true"/><span className="art-index">{project.category}</span></div>;
  if (project.image) return <div className={'project-art has-image art-'+project.visual}><Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 92vw, 46vw" priority={priority}/><span className="art-index">{project.category}</span></div>;
  return <div className={'project-art art-'+project.visual} role="img" aria-label={project.alt}><span className="art-index">{project.category}</span>{project.visual === 'tbm' ? <div className="art-bath"><i/><b/></div> : null}{project.visual === 'dimples' ? <div className="art-hair"/> : null}<div className="art-copy"><small>{project.name.toUpperCase()} / PLATFORM STUDY</small><strong>{project.visual === 'tbm' ? <>Vanity,<br/>made personal.</> : <>Find your<br/>own texture.</>}</strong></div></div>;
}

export function ProjectCard({ project, index = 0 }) { return <article className="project-card"><Link href={'/work/'+project.slug} className="project-card-link"><ProjectArtwork project={project}/><div className="project-card-meta"><span>{String(index+1).padStart(2,'0')} / {project.category}</span><span>CASE STUDY ↗</span></div><h3>{project.name}<span>↗</span></h3><p>{project.summary}</p><div className="project-role">{project.role}</div></Link></article>; }

export function SectionLabel({ n, children, right }) { return <div className="section-label"><span>{n} / {children}</span>{right ? <span>{right}</span> : null}</div>; }
