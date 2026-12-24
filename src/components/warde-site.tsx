import { Phone, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Instagram,
  Layers3,
  Layout,
  Menu,
  Sparkles,
  UsersRound,
  X,
  MessagesSquare,
  Lightbulb,
  DraftingCompass,
  HardHat,
  House
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImage from "@/assets/warde-hero.jpg";
import diningImage from "@/assets/interior-placeholder-01.jpg";
import bedroomImage from "@/assets/interior-placeholder-02.jpg";
import founderHomePortrait from "@/assets/warde-founder-home.png.asset.json";
import founderAboutPortrait from "@/assets/warde-founder-about.png.asset.json";
import project05 from "@/assets/project-05.png.asset.json";
import philosophyPhoto from "@/assets/warde-philosophy.jpg.asset.json";
import {
  projectEnquiryUrl,
  projectEnquiryEmbedUrl,
  projectPlaceholders,
} from "@/lib/warde-content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";

export function openProjectEnquiry() {
  window.dispatchEvent(new Event("open-project-enquiry"));
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const pinchStartDistance = useRef<number | null>(null);
  const pinchStartZoom = useRef(1);
  const [isPastHero, setIsPastHero] = useState(false);

  // Header scroll behaviour
  useEffect(() => {
    const updateHeader = () => {
      const hero = document.querySelector(".home-hero");

      setIsPastHero(
        !hero || hero.getBoundingClientRect().bottom <= 90
      );
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  // Google Form popup behaviour
  // Global image viewer

  // GLOBAL GOOGLE FORM EVENT LISTENER
  useEffect(() => {
    const handleOpenProjectEnquiry = () => {
      setProjectFormOpen(true);
    };
  
    window.addEventListener(
      "open-project-enquiry",
      handleOpenProjectEnquiry
    );
  
    return () => {
      window.removeEventListener(
        "open-project-enquiry",
        handleOpenProjectEnquiry
      );
    };
  }, []);
    
  // Project images only — global lightbox listener
  useEffect(() => {
    const handleImageClick = (event: MouseEvent) => {
      const target = event.target;
  
      if (!(target instanceof HTMLImageElement)) return;
  
      // Only allow images inside individual project marquees
      const projectImage = target.closest(
        ".project-detail-page .project-vertical-marquee__group:not([aria-hidden='true']) .project-collage__image"
      );
  
      if (!projectImage) return;
  
      event.preventDefault();
  
      setLightboxZoom(1);
  
      setLightboxImage({
        src: target.currentSrc || target.src,
        alt: target.alt || "Warde Interiors project image",
      });
    };
  
    document.addEventListener("click", handleImageClick, true);
  
    return () => {
      document.removeEventListener("click", handleImageClick, true);
    };
  }, []);


  // Keep your existing return statement below

  return (
    <>
    <header className="site-header">      
    <div className={`site-header__inner${isPastHero ? " site-header__inner--scrolled" : ""}`}>

        <Link
          to="/"
          className="brand-mark"
          aria-label="Warde Interiors home"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/Transparent%20Background%20-%20Warde%20Interiors.png" alt="Warde Interiors" width={120} height={80} />
        </Link>

       
        <nav aria-label="Main navigation" className="desktop-nav">
          <Link
            to="/"
            className="nav-link"
            activeOptions={{ exact: true }}
            activeProps={{ className: "nav-link nav-link--active" }}
          >
            Home
          </Link>
        
          <a href="/#projects" className="nav-link">Projects</a>
        
          <a href="/#about" className="nav-link">About</a>
          <a href="/#services" className="nav-link">Services</a>
          <a href="/#our-process" className="nav-link">Process</a>
          <a href="/#contact" className="nav-link">Contact</a>
        </nav>

        <Button
          className="header-cta"
          onClick={() => setProjectFormOpen(true)}
        >
          Start your project
          <ArrowUpRight aria-hidden="true" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {menuOpen && (
        <div className="mobile-menu-overlay">
          <button
            className="mobile-menu-backdrop"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          />

          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            <div className="mobile-menu-top">
              <Link
                to="/"
                className="mobile-menu-brand"
                onClick={() => setMenuOpen(false)}
              >
                <img src="/Transparent%20Background%20-%20Warde%20Interiors.png" alt="Warde Interiors" />
              </Link>

              <button
                className="mobile-menu-close"
                aria-label="Close navigation"
                onClick={() => setMenuOpen(false)}
              >
                <X />
              </button>
            </div>

            
            <div className="mobile-menu-links">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            
              <a href="/#projects" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
            
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
            
              <a href="/#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            
              <a href="/#our-process" onClick={() => setMenuOpen(false)}>
                Process
              </a>
            
              <a href="/#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </div>

            <Button
              className="mobile-nav-cta"
              onClick={() => {
                setMenuOpen(false);
                setProjectFormOpen(true);
              }}
            >
              Start Your Project
              <ArrowRight aria-hidden="true" />
            </Button>
          </nav>
        </div>
      )}
    </header>
    <Dialog
      open={projectFormOpen}
      onOpenChange={setProjectFormOpen}
    >
      <DialogContent className="project-form-dialog">
    
        <DialogClose
          className="project-form-close"
          aria-label="Close project enquiry form"
        >
          <X size={20} strokeWidth={1.7} />
        </DialogClose>
    
        <DialogHeader className="project-form-header">
          <DialogTitle>
            Tell Us About Your Project
          </DialogTitle>
        </DialogHeader>
    
        <iframe
          src={projectEnquiryEmbedUrl}
          title="Warde Interiors Project Enquiry Form"
          className="project-form-iframe"
          loading="eager"
          width="100%"
          height="100%"
          allowFullScreen
        />
    
        <a
          className="project-form-fallback"
          href={projectEnquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Having trouble viewing the form? Open it here.
        </a>
    
      </DialogContent>
    </Dialog>
      {/* GLOBAL FULL-SCREEN IMAGE VIEWER */}

    <Dialog
      open={!!lightboxImage}
      onOpenChange={(open) => {
        if (!open) {
          setLightboxImage(null);
          setLightboxZoom(1);
        }
      }}
    >
      <DialogContent
        className="image-lightbox-dialog"
        onWheel={(event) => {
          event.preventDefault();
    
          setLightboxZoom((current) =>
            Math.min(
              4,
              Math.max(
                1,
                current + (event.deltaY < 0 ? 0.15 : -0.15)
              )
            )
          );
        }}
      >
        <DialogClose
          className="image-lightbox-close"
          aria-label="Close image viewer"
        >
          <X size={22} strokeWidth={1.7} />
        </DialogClose>
    
        
        {lightboxImage && (
          <>
            {/* IMAGE VIEWING AREA — ZOOM STAYS INSIDE CARD */}
        
            <div className="image-lightbox-stage">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="image-lightbox-image"
                style={{
                  transform: `scale(${lightboxZoom})`,
                  transformOrigin: "center center",
                  touchAction: "none",
                }}
                draggable={false}
                onTouchStart={(event) => {
                  if (event.touches.length === 2) {
                    const dx =
                      event.touches[0].clientX -
                      event.touches[1].clientX;
        
                    const dy =
                      event.touches[0].clientY -
                      event.touches[1].clientY;
        
                    pinchStartDistance.current = Math.hypot(dx, dy);
                    pinchStartZoom.current = lightboxZoom;
                  }
                }}
                onTouchMove={(event) => {
                  if (
                    event.touches.length === 2 &&
                    pinchStartDistance.current !== null
                  ) {
                    event.preventDefault();
        
                    const dx =
                      event.touches[0].clientX -
                      event.touches[1].clientX;
        
                    const dy =
                      event.touches[0].clientY -
                      event.touches[1].clientY;
        
                    const currentDistance = Math.hypot(dx, dy);
        
                    const zoomRatio =
                      currentDistance / pinchStartDistance.current;
        
                    setLightboxZoom(
                      Math.min(
                        4,
                        Math.max(
                          1,
                          pinchStartZoom.current * zoomRatio
                        )
                      )
                    );
                  }
                }}
                onTouchEnd={(event) => {
                  if (event.touches.length < 2) {
                    pinchStartDistance.current = null;
                  }
                }}
                onTouchCancel={() => {
                  pinchStartDistance.current = null;
                }}
              />
            </div>
        
            {/* DESKTOP ZOOM CONTROLS */}
        
            <div className="image-lightbox-controls">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() =>
                  setLightboxZoom((zoom) =>
                    Math.max(1, zoom - 0.25)
                  )
                }
              >
                −
              </button>
        
              <button
                type="button"
                aria-label="Reset zoom"
                onClick={() => setLightboxZoom(1)}
              >
                Reset
              </button>
        
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() =>
                  setLightboxZoom((zoom) =>
                    Math.min(4, zoom + 0.25)
                  )
                }
              >
                +
              </button>
            </div>
        
            {/* MOBILE AND TABLET INSTRUCTION */}
        
            <div className="image-lightbox-hint">
              Pinch out to zoom
            </div>
          </>
        )}
        </DialogContent>
        </Dialog>
        </>
        );
        }


export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand">
          <img
            src="/Transparent%20Background%20-%20Warde%20Interiors.png"
            alt="Warde Interiors"
            width={120}
            height={80}
            loading="lazy"
          />
          <p>Thoughtful spaces, designed around you.</p>
        </div>

        <div className="footer-links">
          <span className="eyebrow">EXPLORE</span>
          <a href="/#projects">Projects</a>
          <Link to="/about">About</Link>
          <a href="/#services">Services</a>
          <a href="/#our-process">Our process</a>
        </div>

        <div className="footer-links">
          <span className="eyebrow">GET IN TOUCH</span>
          <a href="mailto:Wardesamiksha58@gmail.com">
            Wardesamiksha58@gmail.com
          </a>
          <div className="footer-phone">
            <a href="tel:+919324190732" aria-label="Call us">
              <Phone aria-hidden="true" />
            </a>
          
            <span>/</span>
          
            <a
              href="https://wa.me/919324190732"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp us"
            >
              <MessageCircle aria-hidden="true" />
            </a>
          
            <span>+91 93241 90732</span>
          </div>
          <a
            href="https://www.instagram.com/warde_interiors/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram aria-hidden="true" /> Instagram
          </a>
          <span>Thane, Maharashtra, India</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Warde Interiors</span>
      </div>
    </footer>
  );
}


export function PageIntro({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="page-intro">
      <h1>{title}</h1>
      <p className="eyebrow">{eyebrow}</p>
      <p className="page-intro__lead">{lead}</p>
    </section>
  );
}


export function ProjectList({ limit }: { limit?: number }) {
  const projects = projectPlaceholders.slice(0, limit ?? projectPlaceholders.length);

  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <article
          className={`project-item project-item--${index + 1}`}
          key={project.slug}
        >
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="project-card-link"
            aria-label={`Explore ${project.title}`}
          >
            <div className="project-image-link">
              <img
                src={project.image}
                alt={`${project.title} — Warde Interiors`}
                loading="lazy"
                decoding="async"
              />
              <span className="project-image-indicator">
                Explore project <ArrowUpRight aria-hidden="true" />
              </span>
            </div>

            <div className="project-caption">
              <div>
                <span className="eyebrow">
                  PROJECT 0{index + 1}
                </span>
                <h3>{project.title}</h3>
                <p>{project.location}</p>
                <p className="project-configuration">
                  {project.configuration}
                </p>
              </div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}


export function EnquiryCta({ compact = false }: { compact?: boolean }) {
  return <section className={`enquiry-cta${compact ? " enquiry-cta--compact" : ""}`}>
    <div><p className="eyebrow">A SPACE THAT FEELS LIKE YOURS</p><h2>Let’s create something<br className="desktop-break" /> beautiful together.</h2><p>Tell us about your space and the way you envision living.</p></div>
      <Button
        variant="outline"
        className="cta-outline"
        onClick={openProjectEnquiry}
      >
        Start your project
        <ArrowUpRight aria-hidden="true" />
      </Button>  
    </section>;
}

export function HomePage() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <>
    

<section id="hero" className="home-hero">
  <img
    src="https://i.postimg.cc/pXtrLFWq/hero-section-bg.png"
    alt="Contemporary residential interior designed by Warde Interiors"
    width={1920}
    height={1280}
    fetchPriority="high"
  />

  <div className="home-hero__shade" />

  <div className="home-hero__content">

    <p className="hero-eyebrow">
      <span />
      WARDE INTERIORS&nbsp; | &nbsp;THOUGHTFUL SPACES. TIMELESS DESIGN.
    </p>

    <h1>
      Thoughtful Interiors,
      <br />
      <em>designed around you.</em>
    </h1>

    <p className="hero-description">
      Creating beautiful, functional and personalised spaces
      that reflect your lifestyle and inspire everyday living.
    </p>

    <div className="hero-actions">

      <Button asChild className="hero-primary-cta">
        <a href="/#projects">
          Explore Projects
          <ArrowRight aria-hidden="true" />
        </a>
      </Button>

      <button
        type="button"
        className="hero-secondary-cta"
        onClick={openProjectEnquiry}
      >
        Let's Discuss Your Space
      </button>

    </div>
  </div>
</section>
    
  <section
    id="projects"
    className="selected-section section-wrap"
    data-scroll-reveal
  >
    <div className="section-heading-row">
      <div>
        <p className="eyebrow">A FEW SPACES, IN TIME</p>
        <h2>The Atelier</h2>
        <p>
          A collection of homes shaped by individual lifestyles
          and thoughtful design.
        </p>
      </div>
  
      <p className="project-browse-hint">
        Select a project to explore its details
        <ArrowUpRight aria-hidden="true" />
      </p>
    </div>
  
    <ProjectList limit={5} />
    </section>

   <div className="section-gold-divider" aria-hidden="true" />
      
    <section id="about" className="intro-section">
    <div className="intro-copy">
  
      <p className="eyebrow">
        A MORE PERSONAL WAY TO DESIGN
      </p>
  
      <h2>
        Design that begins
        <br />
        with <em>understanding.</em>
      </h2>
  
      <p>
        Samiksha Warde, founder of Warde Interiors, 
        is passionate about creating spaces that bring together thoughtful design, 
        functionality and timeless aesthetics. 
        With a background in Interior Design, she approaches every project with creativity, 
        attention to detail and a deep understanding of how spaces shape everyday living. 
        Her design philosophy revolves around creating personalised interiors that reflect each client’s lifestyle, 
        vision and individuality, where every element has a purpose and every space tells a story.
      </p>
  
      <a href="/about" className="text-link">
        Know more
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </a>
  
    </div>
  
    <figure className="intro-image">
    <img
      src="https://i.postimg.cc/rpX68k40/warde-portrait1.png"
      alt="Samiksha Warde, founder of Warde Interiors"
      width={450}
      height={800}
      loading="lazy"
      decoding="async"
    />
    </figure>
    </section>
      
        {/* OUR PROCESS */}
        <section id="our-process" className="process-section" data-scroll-reveal>
      
          <div className="process-heading">
            <span />
            <p>OUR PROCESS</p>
            <span />
          </div>
      
          <div className="process-grid">
      
            <div className="process-card">
              <div className="process-icon-wrap">
                <span className="process-number">01</span>
                <div className="process-icon">
                  <MessagesSquare />
                </div>
              </div>
              <h3>Understand</h3>
              <p>
                Understand the client's lifestyle, requirements
                and vision.
              </p>
            </div>
      
            <div className="process-card">
              <div className="process-icon-wrap">
                <span className="process-number">02</span>
                <div className="process-icon">
                  <Lightbulb />
                </div>
              </div>
              <h3>Conceptualise</h3>
              <p>
                Develop the design direction around the space
                and client needs.
              </p>
            </div>
      
            <div className="process-card">
              <div className="process-icon-wrap">
                <span className="process-number">03</span>
                <div className="process-icon">
                  <DraftingCompass />
                </div>
              </div>
              <h3>Design</h3>
              <p>
                Translate the concept into detailed design
                and visualisation.
              </p>
            </div>
      
            <div className="process-card">
              <div className="process-icon-wrap">
                <span className="process-number">04</span>
                <div className="process-icon">
                  <HardHat />
                </div>
              </div>
              <h3>Execute</h3>
              <p>
                Coordinate the design through implementation.
              </p>
            </div>
      
            <div className="process-card">
              <div className="process-icon-wrap">
                <span className="process-number">05</span>
                <div className="process-icon">
                  <House />
                </div>
              </div>
              <h3>Handover</h3>
              <p>
                Deliver a finished space designed around the client.
              </p>
            </div>
      
          </div>
      </section>

      <section
        id="services"
        className="services-peek section-wrap"
        data-scroll-reveal
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">WHAT WE CAN CREATE TOGETHER</p>
            <h2>Our services</h2>
          </div>
        </div>
      
        <ServiceImageGrid compact />
      </section>

    <WhyWardeSection />

    <div data-scroll-reveal><TestimonialsMarquee /></div>

  </>;
}


export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = projectPlaceholders.find(
    (item) => item.slug === slug
  );

  const projectIndex = projectPlaceholders.findIndex(
    (item) => item.slug === slug
  );

  const previous =
    projectIndex >= 0
      ? projectPlaceholders[
          (projectIndex - 1 + projectPlaceholders.length) %
            projectPlaceholders.length
        ]
      : null;
  
  const next =
    projectIndex >= 0
      ? projectPlaceholders[
          (projectIndex + 1) % projectPlaceholders.length
        ]
      : null;
  
  if (!project) {
    return (
      <main>
        <PageIntro
          eyebrow="PROJECT STUDY"
          title="Project not found"
          lead="The requested project could not be found."
        />

        <div className="section-wrap projects-page">
          <a href="/#projects" className="text-link">
            Return to projects <ArrowRight />
          </a>
        </div>
      </main>
    );
  }
  
  /* =====================================================
     PROJECT-SPECIFIC IMAGE COLLECTIONS
  ===================================================== */

  
  const projectOneImages = [
    "https://i.postimg.cc/yYnrGvBP/prachi-green-bedroom-right.png",
    "https://i.postimg.cc/Gtdq7s5Z/prachi-beige-bedroom-left.png",
    "https://i.postimg.cc/6Q66XH4k/prachi-beige-bedroom-front.png",
    "https://i.postimg.cc/L855XkJ4/prachi-green-bedroom-front.png",
    "https://i.postimg.cc/gJQzNZw9/design-philosophy.png",
    "https://i.postimg.cc/J4tz97sp/prachi-living-sofa-corner.png",
    "https://i.postimg.cc/vH7VZZYc/prachi-living-sofa-full-wall.png",
    "https://i.postimg.cc/7YzffQmS/prachi-living-sofa-dining.png",
    "https://i.postimg.cc/d1F9xy3k/prachi-living-mandir.png",
    "https://i.postimg.cc/sgDdtMB8/prachi-living-full2.png",
    "https://i.postimg.cc/3wqTj3w5/prachi-living-full1.png",
    "https://i.postimg.cc/wMJbmp1J/prachi-living-tv-front.png",
    "https://i.postimg.cc/6qQD2SdY/prachi-living-tv.png",
    "https://i.postimg.cc/qBZFD1cz/prachi-living-full-sofa.png",
    "https://i.postimg.cc/bNyvLNTp/prachi-living-dining.png",
    "https://i.postimg.cc/d1F9xy3k/prachi-living-mandir.png",
  ];
  
  const projectTwoImages = [
    "https://i.postimg.cc/28WFLhff/olive-ember-living-horizontal.png",
    "https://i.postimg.cc/MZNmGtNG/olive-ember-living-front.png",
    "https://i.postimg.cc/L8Mkt5Hg/olive-ember-living-side.png",
    "https://i.postimg.cc/GtztYZD7/olive-ember-dining-wallclock.png",
    "https://i.postimg.cc/288VmSRy/olive-ember-dining.png",
    "https://i.postimg.cc/1tsyHvyz/olive-ember-pink-bedroom.png",
    "https://i.postimg.cc/0j3gLn1y/olive-ember-blue-bedroom-side.png",
    "https://i.postimg.cc/Xv3MSXm8/olive-ember-blue-bedroom.png",
  ];
  
  const projectThreeImages = [
    "https://i.postimg.cc/rp3q6qGs/manali-sofa-corner.png",
    "https://i.postimg.cc/j5y0GPd6/manali-sofa-center.png",
    "https://i.postimg.cc/4d6q8GWR/manali-tv-unit.png",
    "https://i.postimg.cc/DfjTh218/2-20261005-200339-0001.png",
    "https://i.postimg.cc/W35Qsnqj/3-20261005-200339-0002.png",
    "https://i.postimg.cc/5yjDyC8W/4-20261005-200340-0003.png",
    "https://i.postimg.cc/ZRLJpp9N/5-20261005-200340-0004.png",
    "https://i.postimg.cc/LsH1qBGt/manali-blue-bedroom.png",
    "https://i.postimg.cc/65fRBmmB/manali-blue-bedroom-side.png",
    "https://i.postimg.cc/HW4jM74c/manali-kitchen.png",
  ];
  
  const projectFourImages = [
    "https://i.postimg.cc/BnJzvRZv/bedroom-corner.png",
    "https://i.postimg.cc/pdwYmnQC/bedroom-full.png",
    "https://i.postimg.cc/pdFKMLbN/livingroom-sofa.png",
    "https://i.postimg.cc/CxZqbxxv/livingroom-tv-unit.png",
    "https://i.postimg.cc/FFDdqLdX/livingroom-dining.png",
    "https://i.postimg.cc/BQj6Vwfw/living-entrance.png",
    "https://i.postimg.cc/RhNM2qyv/kitchen.png",
    "https://i.postimg.cc/TPfTftBv/kids-bedroom-front.png",
    "https://i.postimg.cc/DzNFL7m9/kids-bedroom-back.png",
  ];
  
  const projectFiveImages = [
    "https://i.postimg.cc/ZKncDZRZ/full-living-room.png",
    "https://i.postimg.cc/y8Xkm3H7/kitchen-stove.png",
    "https://i.postimg.cc/SsZ9W2cN/livingroom-tc-unit.png",
    "https://i.postimg.cc/rmzCsXPg/kitchen-profle.png",
    "https://i.postimg.cc/tgJVtdNs/kitchen-full.png",
    "https://i.postimg.cc/5NfySqxb/bedroom-right.png",
    "https://i.postimg.cc/SR2rTFLj/bedroom-left.png",
    "https://i.postimg.cc/dtRWzvPZ/bedroom-back.png",
    "https://i.postimg.cc/ryNxTps0/entrance.png",
    "https://i.postimg.cc/x1JXXjfT/livingroom-hobbies.png",
  ];
  
  /* Select marquee images according to project order */
  const projectImageCollections = [
    projectOneImages,
    projectTwoImages,
    projectThreeImages,
    projectFourImages,
    projectFiveImages,
  ];
  
  const projectMarqueeImages =
    projectImageCollections[projectIndex] ?? [project.image, ...project.gallery];

    // Divide project images into repeating groups of four.
    // Every group creates one editorial collage.
    const projectMarqueeGroups = Array.from(
      {
        length: Math.ceil(projectMarqueeImages.length / 4),
      },
      (_, groupIndex) =>
        Array.from(
          { length: 4 },
          (_, imageIndex) =>
            projectMarqueeImages[
              (groupIndex * 4 + imageIndex) % projectMarqueeImages.length
            ]
        )
    );

  /* Alternate marquee position automatically */
  const marqueeOnLeft = projectIndex % 2 === 0;

  return (
    <main
      key={slug}
      className="project-detail-page project-vertical-page"
    >
      {/* VERTICAL PROJECT SHOWCASE */}

      <section
        className={`project-vertical-showcase ${
          marqueeOnLeft
            ? "project-vertical-showcase--left"
            : "project-vertical-showcase--right"
        } project-vertical-showcase--project-${projectIndex + 1}`}
      >

        {/* EDITORIAL PROJECT IMAGE COLLAGE */}
        
        <div className="project-vertical-marquee">
        
          <div className="project-vertical-marquee__viewport">
        
            <div className="project-vertical-marquee__track">
        
              {[0, 1].map((copyIndex) => (
        
                <div
                  className="project-vertical-marquee__group"
                  key={copyIndex}
                  aria-hidden={copyIndex === 1}
                >
        
                  {projectMarqueeGroups.map((images, collageIndex) => (
        
                    <div
                      className="project-collage"
                      key={`${copyIndex}-${collageIndex}`}
                    >
                      
                    {images.map((image, imageIndex) => (
                    
                      <figure
                          className="project-collage__image"
                          key={`${copyIndex}-${collageIndex}-${imageIndex}`}
                        >
                          <img
                            src={image}
                            alt={
                              copyIndex === 0
                                ? `${project.title} interior ${collageIndex * 4 + imageIndex + 1}`
                                : ""
                            }
                            loading={
                              copyIndex === 0 &&
                              collageIndex === 0 &&
                              imageIndex < 4
                                ? "eager"
                                : "lazy"
                            }
                            decoding="async"
                            fetchPriority={
                              copyIndex === 0 &&
                              collageIndex === 0 &&
                              imageIndex === 0
                                ? "high"
                                : "auto"
                            }
                            onLoad={(event) => {
                              const img = event.currentTarget;
                              const ratio = img.naturalWidth / img.naturalHeight;
                        
                              const orientation =
                                ratio > 1.15
                                  ? "landscape"
                                  : ratio < 0.9
                                    ? "portrait"
                                    : "square";
                        
                              img.closest("figure")?.setAttribute(
                                "data-orientation",
                                orientation
                              );
                            }}
                          />
                        </figure>
                    
                      ))}
        
                    </div>
        
                  ))}
        
                </div>
        
              ))}
        
            </div>
        
          </div>
        
        </div>

        {/* PROJECT INFORMATION */}

        <div className="project-vertical-content">

          <p className="eyebrow">
            THE PROJECT <span>·</span> 0{projectIndex + 1}
          </p>

          <h1>{project.title}</h1>

          <div className="project-vertical-facts">

            <div className="project-vertical-fact">
              <span>LOCATION</span>
              <p>{project.location}</p>
            </div>

            <div className="project-vertical-fact">
              <span>PROJECT TYPE</span>
              <p>{project.configuration}</p>
            </div>

          </div>

          <div className="project-vertical-description">

            <p className="eyebrow">DESIGN STORY</p>

            {project.description
              .split("\n\n")
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

          </div>

        </div>

      </section>


      {/* PREVIOUS / NEXT PROJECT NAVIGATION */}

      <nav
        className="project-editorial-nav section-wrap"
        aria-label="Project navigation"
      >

        {previous ? (
          <Link
            to="/projects/$slug"
            params={{ slug: previous.slug }}
            className="project-editorial-nav-link project-editorial-nav-link--previous"
          >
            <span className="eyebrow">PREVIOUS PROJECT</span>

            <span>
              <ArrowRight className="project-editorial-arrow-back" />
              {previous.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="project-editorial-nav-link project-editorial-nav-link--next"
          >
            <span className="eyebrow">NEXT PROJECT</span>

            <span>
              {next.title}
              <ArrowRight />
            </span>
          </Link>
        ) : (
          <div />
        )}

      </nav>

    </main>
  );
}

export function AboutPage() {
  return (
    <main className="about-page-premium">
      <PageIntro
        title="An approach shaped around the way you live."
        eyebrow="THE PERSON BEHIND THE STUDIO"
      />

      <section className="about-founder section-wrap">
        <figure className="about-photo">
          <div className="about-photo__backdrop" aria-hidden="true" />
          <img
            src={founderAboutPortrait.url}
            alt="Samiksha Warde, founder of Warde Interiors"
            width={450}
            height={800}
          />
          <figcaption>
            Samiksha Sudesh Warde · Founder & Interior Designer
          </figcaption>
        </figure>

        <div className="about-copy">
          <h2>Design with everyday life at its centre.</h2>

          <p>
            Samiksha Warde is the founder of Warde Interiors,
            driven by a passion for transforming spaces into
            thoughtfully designed, functional and aesthetically
            refined environments.
          </p>

          <p>
            With a formal background in Interior Design, she
            combines creativity, practical space planning and
            a keen eye for detail to create interiors that
            reflect each client’s individuality, preferences
            and lifestyle.
          </p>

          <p>
            Her design philosophy centres on balancing
            aesthetics with functionality, bringing together
            timeless elements, carefully selected materials
            and thoughtfully curated details.
          </p>

          <p>
            At Warde Interiors, every project begins with
            understanding the client’s vision and translating
            it into spaces that feel personal, harmonious
            and timeless.
          </p>

          <div className="education-line">
            <span className="eyebrow">PROFESSIONAL PROFILE</span>
            <span>
              Interior design · since 2021 · Thane, Maharashtra
            </span>
          </div>
        </div>
      </section>
            
      <section className="founder-profile section-wrap">
      
        {/* LEFT — FIVE CONTINUOUS APPROACH MARQUEES */}
        <div className="founder-profile__marquees" aria-label="Our approach">
      
          <div className="approach-marquee">
            <div className="approach-marquee__track">
              <span>Founder of Warde Interiors, specialising in bespoke residential interiors.</span>
              <span aria-hidden="true">Founder of Warde Interiors, specialising in bespoke residential interiors.</span>
            </div>
          </div>
      
          <div className="approach-marquee">
            <div className="approach-marquee__track">
              <span>Expertise in space planning, design conceptualisation and development.</span>
              <span aria-hidden="true">Expertise in space planning, design conceptualisation and development.</span>
            </div>
          </div>
      
          <div className="approach-marquee">
            <div className="approach-marquee__track">
              <span>Proficient in 2D technical drawings, furniture layouts and 3D visualisation.</span>
              <span aria-hidden="true">Proficient in 2D technical drawings, furniture layouts and 3D visualisation.</span>
            </div>
          </div>
      
          <div className="approach-marquee">
            <div className="approach-marquee__track">
              <span>Experience in material selection, colour schemes and finish coordination.</span>
              <span aria-hidden="true">Experience in material selection, colour schemes and finish coordination.</span>
            </div>
          </div>
      
          <div className="approach-marquee">
            <div className="approach-marquee__track">
              <span>Involved in client consultation, design coordination and project execution.</span>
              <span aria-hidden="true">Involved in client consultation, design coordination and project execution.</span>
            </div>
          </div>
      
        </div>
      
        {/* RIGHT — OUR APPROACH INTRO */}
        <div className="founder-profile__intro">
          <p className="eyebrow">OUR APPROACH</p>
      
          <h2>
            Considered from
            <br />
            plan to <em>finish.</em>
          </h2>
      
          <p className="founder-profile__lead">
            A design journey built on detail,
            <br />
            thought and timeless intent.
          </p>
      
          <span className="founder-profile__accent" />
        </div>
      
      </section>

      <div
        className="section-gold-divider"
        aria-hidden="true"
      />
      
      {/* DESIGN PHILOSOPHY — MOVED FROM HOMEPAGE */}
      <section
        id="design-philosophy"
        className="philosophy-section about-philosophy"
      >
        <div className="philosophy-main">

          {/* LEFT: INTERIOR IMAGE */}
          <figure className="philosophy-image">
            <img
              src="https://i.postimg.cc/gJQzNZw9/design-philosophy.png"
              alt="A thoughtfully designed residential interior with warm natural tones"
              width={433}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </figure>

          {/* RIGHT: DESIGN PHILOSOPHY */}
          <div className="philosophy-copy">

            <div className="philosophy-eyebrow">
              <p className="eyebrow">OUR DESIGN PHILOSOPHY</p>
              <span />
            </div>
          
           <h2>
            Function first.
            <br />
            <em>
            Design that
            <br />
            naturally follows.
            </em>
          </h2>
          
            <div
            className="philosophy-marquee"
            aria-label="Our design principles"
          >
          
            <div className="philosophy-marquee__track">
          
              {[0, 1].map((copyIndex) => (
          
                <ul
                  className="philosophy-marquee__group"
                  key={copyIndex}
                  aria-hidden={copyIndex === 1}
                >
          
                  <li>
                    Creating functional and aesthetically balanced spaces.
                  </li>
          
                  <li>
                    Emphasis on timeless design.
                  </li>
          
                  <li>
                    Thoughtful detailing and material selection.
                  </li>
          
                  <li>
                    Developing personalised interiors that align with each client's lifestyle and requirements.
                  </li>
          
                </ul>
          
              ))}
          
            </div>
          
          </div>
          
          </div>
        </div>
      </section>
    </main>
  );
}

function ServiceImageGrid({ compact = false }: { compact?: boolean }) {
  const services = [
    {
      number: "01",
      name: "Interior Designing",
      copy: "Complete interior-design services from initial consultation and concept development through design coordination and execution.",
      image: "https://i.postimg.cc/J4tz97sp/prachi-living-sofa-corner.png",
    },
    {
      number: "02",
      name: "Colour Consultancy",
      copy: "A completely virtual service helping clients select appropriate colour palettes for their spaces.",
      image: "https://i.postimg.cc/vB6XxJf2/services-2.png",
    },
    {
      number: "03",
      name: "3D Design Consultancy",
      copy: "3D visualisation and design consultancy for clients who want to understand and visualise their space before execution.",
      image: "https://i.postimg.cc/FHdKgMsW/3Dimg1.jpg",
    },
  ];  
  return <section className={`service-image-grid section-wrap${compact ? " service-image-grid--compact" : ""}`}>{services.map((service) => <article className="service-image-item" key={service.number}>
    <figure>
      <img
          src={service.image}
          alt={`${service.name} by Warde Interiors`}
          loading="lazy"
          decoding="async"/>
    </figure>
    <span className="service-gold-rule" />
    <p className="eyebrow">{service.number}</p>
    <h2>{service.name}</h2>
    <p>{service.copy}</p>{!compact && <button
  type="button"
  className="text-link"
  onClick={openProjectEnquiry}
>
  Tell us what you have in mind
  <ArrowRight aria-hidden="true" />
  </button>}</article>)}</section>;
}

const wardeReasons = [
  {
    title: "Client-Centric Design",
    summary:
      "Every design begins with understanding the person who will use the space. We take the time to learn about your daily habits, preferences, and future needs so the environment feels truly natural to you.",
  },
  {
    title: "Function Meets Aesthetics",
    summary:
      "Beautiful interiors should also work effortlessly. By balancing visual appeal with smart layouts and practical storage, we ensure every room supports your everyday routines without compromise.",
  },
  {
    title: "Thoughtful Detailing",
    summary:
      "Materials, proportions, colours and details are considered as one cohesive design. From the texture of the fabrics to the placement of lighting, every subtle element is curated to bring harmony and lasting quality to the space.",
  },
  {
    title: "Personalised Spaces",
    summary:
      "Each project is developed around the individual client rather than a fixed formula. This bespoke approach ensures your finished interior is a one-of-a-kind reflection of your personality and lifestyle.",
  },
  
  {
    title: "Seamless Execution",
    summary:
      "From initial concepts to the final installation, we manage every stage of the process with precision and care. Our dedicated oversight ensures timelines are respected, budgets are transparent, and your vision comes to life stress-free.",
  },
];

function WhyWardeSection() {
  
  useEffect(() => {
    const section = document.querySelector(".why-section");
    if (!section) return;
  
    const reasons = Array.from(
      section.querySelectorAll<HTMLElement>(".why-reason")
    );
  
    let originalPositions: number[] = [];
  
    // Recalculate original positions
    const calculatePositions = () => {
      originalPositions = reasons.map(
        (reason) =>
          reason.getBoundingClientRect().top + window.scrollY
      );
    };
  
    // Fade descriptions while scrolling
    const updateDescriptions = () => {
      const scrollY = window.scrollY;
  
      reasons.forEach((reason, index) => {
        const description =
          reason.querySelector<HTMLElement>(".why-description");
  
        if (!description) return;
  
        const absoluteTop = originalPositions[index];
  
        const stickyTop =
          parseFloat(getComputedStyle(reason).top) || 0;
  
        const fadeStart = absoluteTop - stickyTop;
        const fadeDistance = 180;
  
        const progress = Math.max(
          0,
          Math.min(1, (scrollY - fadeStart) / fadeDistance)
        );
  
        const opacity = 1 - progress;
  
        description.style.setProperty(
          "--description-opacity",
          String(opacity)
        );
      });
    };
  
    // Initial calculation
    calculatePositions();
    updateDescriptions();
  
    // Scroll listener
    window.addEventListener("scroll", updateDescriptions, {
      passive: true,
    });
  
    // Resize listener
    const handleResize = () => {
      calculatePositions();
      updateDescriptions();
    };
  
    window.addEventListener("resize", handleResize);
  
    return () => {
      window.removeEventListener("scroll", updateDescriptions);
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  return (
    <section className="why-section section-wrap">
      <figure className="why-photo">
        <img
          src="https://i.postimg.cc/rFfmsb14/warde-portrait1.png"
          alt="Founder of Warde Interiors"
        />
      </figure>

      <div className="why-content">

        <div className="why-section-heading">
          <p className="eyebrow">THE WARDE APPROACH</p>
          <h2>Why Warde Interiors?</h2>
        </div>

        <div className="why-reasons">
          {wardeReasons.map(({ title, summary }, index) => (
            <article
              className="why-reason"
              key={title}
              style={{ "--reason-index": index } as React.CSSProperties}
            >
              <div className="why-reason-heading">
                <span className="why-number">
                  0{index + 1}
                </span>

                <h3>{title}</h3>
              </div>

              <p className="why-description">{summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


const demoTestimonials = [
  { quote: "Client feedback will appear here when supplied by the studio.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "This space is reserved for an approved client review.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "A client story will be added here after it is shared with the studio.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "Approved feedback from a Warde Interiors client will appear here.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "Client feedback will appear here when supplied by the studio.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "This space is reserved for an approved client review.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "A client story will be added here after it is shared with the studio.", name: "Client name to be added", location: "Testimonial placeholder" },
  { quote: "Approved feedback from a Warde Interiors client will appear here.", name: "Client name to be added", location: "Testimonial placeholder" },
];

function TestimonialColumn({ items, direction }: { items: typeof demoTestimonials; direction: "up" | "down" }) {
  return <div className={`testimonial-column testimonial-column--${direction}`}><div className="testimonial-track"><div className="testimonial-group">{items.map((item) => <TestimonialCard item={item} key={item.name} />)}</div><div className="testimonial-group" aria-hidden="true">{items.map((item) => <TestimonialCard item={item} key={`${item.name}-loop`} />)}</div></div></div>;
}

function TestimonialCard({ item }: { item: (typeof demoTestimonials)[number] }) {
  return <article className="testimonial-demo"><span className="quote-mark" aria-hidden="true">“</span><p>{item.quote}</p><div><span aria-hidden="true">{item.name.slice(-2)}</span><p><strong>{item.name}</strong><small>{item.location}</small></p></div></article>;
}

function TestimonialsMarquee() {
  return <section className="testimonial-peek testimonial-marquee-section"><div className="testimonial-layout"><div className="testimonial-heading"><p className="eyebrow">A PERSONAL DESIGN JOURNEY</p><h2>Words from those we’ve served.</h2></div><div className="testimonial-columns"><TestimonialColumn items={demoTestimonials.slice(0, 4)} direction="up" /><TestimonialColumn items={demoTestimonials.slice(4)} direction="down" /></div></div></section>;
}

export function PrivacyPage() {
  return <main><PageIntro eyebrow="YOUR INFORMATION" title="Privacy policy" lead="How project enquiry details are handled by Warde Interiors." /><article className="privacy-copy section-wrap"><h2>Project enquiries</h2><p>When you send a project enquiry, the details you provide—including your name, contact details and information about your home—are stored so the studio can review and respond to your request.</p><h2>How information is used</h2><p>Your enquiry information is used to understand your project and communicate with you about it. It is not displayed publicly on this website.</p><h2>Questions</h2><p>For questions about an enquiry you have sent, please contact Warde Interiors through the project enquiry form.</p><p className="placeholder-note">This privacy notice is a starting point and should be reviewed by the studio before publication.</p></article></main>;
}

export function TestimonialsPlaceholderMark() {
  return <span className="quote-mark" aria-hidden="true">“</span>;
}
