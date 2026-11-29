import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  Menu,
  Scale,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DrawnArrow, Sparkle, Splash } from "@/components/portfolio/art";
import { DetailModal, type Detail } from "@/components/portfolio/modal";
import { Contact } from "@/components/portfolio/contact";
import { collaborationBrands, education, experience, services } from "@/lib/portfolio-content";
import portrait from "@/assets/editorial-portrait.jpg";
import aboutPhoto from "@/assets/editorial-about.jpg";
import camera from "@/assets/creative-photography.jpg";
import collaboration from "@/assets/creative-collaborations.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vuyelwa Mavuma | A little structure. A lot of vision." },
      {
        name: "description",
        content:
          "Meet Vuyelwa Mavuma: law student and creative professional offering legal administration, client intake, executive assistance and creative support.",
      },
      { property: "og:title", content: "Vuyelwa Mavuma | Structure meets vision" },
      {
        property: "og:description",
        content:
          "Thoughtful professional support with a creative eye. Explore Vuyelwa’s background, services and creative world.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["About", "about"],
  ["Services", "services"],
  ["Experience", "experience"],
  ["Creative Work", "creative"],
  ["Contact", "contact"],
];
const serviceIcons = [Scale, UserRound, Lightbulb];
const projects = [
  {
    title: "Brand collaborations",
    category: "Brutal Fruit · Monkey Shoulder · AstroPay",
    image: collaboration,
    description:
      "A creative background that includes collaborations with Brutal Fruit, Monkey Shoulder and AstroPay. Individual campaign materials and project details will be added here.",
    items: collaborationBrands,
  },
  {
    title: "Through my lens",
    category: "Photography & visual storytelling",
    image: camera,
    description:
      "An eye for composition, atmosphere and the stories in everyday details. Original photography and personal projects will be added to this collection.",
  },
  {
    title: "In the frame",
    category: "Modelling & visual campaigns",
    image: aboutPhoto,
    description:
      "Exploring expression, style and visual storytelling through modelling and creative campaigns. Original photographs and project credits will be added here.",
  },
  {
    title: "A digital perspective",
    category: "Content & front-end development",
    image: portrait,
    description:
      "Where ideas meet digital craft: creative content, social media projects and front-end development. A selection of original digital work will be added here.",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const aboutDetail = {
    title: "A little more about me.",
    description:
      "My journey brings together an understanding of business operations, communication, visual storytelling and technology. I enjoy creating order, supporting people and bringing ideas to life. As a law student at the University of South Africa, I’m in the final semester of my Diploma in Law. My creative and digital education includes Film and Television Techniques at CityVarsity and a Junior Developer Certification with SheCodes.",
    items: [
      "People-first communication",
      "A thoughtful approach to organisation",
      "Curiosity, creativity and continuous learning",
    ],
  };
  return (
    <div className="portfolio" id="top">
      <header className="site-header page-width">
        <a href="#top" className="wordmark" aria-label="Vuyelwa home">
          VUYELWA
        </a>
        <div className="nav-line" />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-item ${id === "contact" ? "nav-contact" : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`nav-item ${id === "contact" ? "nav-contact" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section className="hero page-width" aria-label="Vuyelwa Mavuma introduction">
          <div className="hero-art">
            <div className="hero-shape" />
            <div className="hero-photo">
              <img
                src={portrait}
                alt="Temporary editorial portrait of a woman in a tailored black suit"
                width={1024}
                height={1280}
                fetchPriority="high"
              />
            </div>
            <div className="annotation detail-note">
              detail-
              <br />
              minded
              <DrawnArrow />
            </div>
            <div className="annotation thinker-note">
              creative
              <br />
              thinker
              <DrawnArrow />
            </div>
            <div className="annotation people-note">
              people-
              <br />
              first
              <DrawnArrow />
            </div>
            <Sparkle className="hero-sparkle" />
          </div>
          <div className="hero-copy">
            <h1>
              <span>A little</span>
              <span>structure.</span>
              <em>A lot of vision.</em>
            </h1>
            <p className="hero-disciplines">
              Legal Administration · Client Intake · Creative Support
            </p>
            <p className="hero-intro">
              I bring structure, thoughtful communication
              <br />
              and a creative eye to business.
            </p>
            <div className="hero-cta">
              <Button variant="organic" asChild>
                <a href="#contact">
                  LET’S CONNECT <ArrowRight />
                </a>
              </Button>
              <Splash />
            </div>
          </div>
          <a href="#about" className="hero-bottom-note">
            A little more about me <ArrowDown />
          </a>
        </section>
        <section id="about" className="about page-width reveal">
          <div className="about-copy">
            <span className="section-label">about me</span>
            <h2 className="section-title">
              About
              <br />
              Me<span className="period">.</span>
            </h2>
            <p>
              I’m Vuyelwa — a law student at the University of South Africa, a creative
              professional, and a multi-talented individual with a passion for people, ideas and
              innovation.
            </p>
            <p>
              With experience in legal administration, client intake, executive support, brand
              collaborations, photography and front-end development, I thrive at the intersection of
              structure and creativity.
            </p>
            <Button variant="editorial" onClick={() => setDetail(aboutDetail)}>
              LEARN MORE <ArrowRight />
            </Button>
          </div>
          <div className="about-art">
            <svg className="crown-doodle" viewBox="0 0 50 45" aria-hidden="true">
              <path d="m5 16 10 10 1-20 13 16 10-12-2 26H11Z" />
            </svg>
            <div className="about-photo">
              <img
                src={aboutPhoto}
                alt="Temporary editorial portrait of a woman holding a laptop"
                loading="lazy"
                width={1024}
                height={1280}
              />
            </div>
            <Sparkle className="about-sparkle" />
          </div>
          <aside className="about-aside">
            <div className="handwritten">
              Versatile.
              <br />
              Driven. Creative.
            </div>
            <p>
              My journey is one of curiosity — a blend of law, creativity and technology, with a
              vision to build a career that creates impact.
            </p>
            <svg className="heart-doodle" viewBox="0 0 50 45" aria-hidden="true">
              <path d="M24 40C12 26 4 18 7 9c5-13 16-3 18 8 2-12 12-20 17-10 6 11-6 22-18 33Z" />
            </svg>
          </aside>
        </section>
        <section id="services" className="services page-width reveal">
          <div className="section-heading">
            <div>
              <span className="section-label">what I do</span>
              <h2 className="section-title">
                What I Do<span className="period">.</span>
              </h2>
            </div>
            <p className="section-intro">
              A thoughtful blend of organisation, professional support and creative thinking.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Scale;
              return (
                <article className="service-item" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <Icon className="service-icon" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Button
                    variant="circle"
                    size="icon"
                    aria-label={`Explore ${service.title.replace("\n", " ")}`}
                    onClick={() => setDetail(service)}
                  >
                    <ArrowRight />
                  </Button>
                </article>
              );
            })}
          </div>
        </section>
        <section id="experience" className="experience-band">
          <div className="experience-layout page-width reveal">
            <div className="experience-title">
              <span className="section-label">the journey so far</span>
              <h2 className="section-title">
                Experience &<br />
                <em>Professional</em>
                <br />
                Background<span className="period">.</span>
              </h2>
              <p>
                Different environments. A shared thread: supporting people, bringing clarity and
                making things happen.
              </p>
              <DrawnArrow className="experience-flourish" />
            </div>
            <div className="experience-list">
              {experience.map(([title, description], index) => (
                <article className="experience-row" key={title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="creative" className="creative page-width reveal">
          <div className="section-heading">
            <div>
              <span className="section-label">my creative side</span>
              <h2 className="section-title">
                Beyond the Desk —<br />
                <em>Creative Work</em>
                <span className="period">.</span>
              </h2>
            </div>
            <p className="section-intro">
              A different lens. The same attention to detail.
              <br />A glimpse into my creative world.
            </p>
          </div>
          <div className="creative-gallery">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <Button
                  variant="ghost"
                  className="project-button"
                  onClick={() => setDetail({ ...project, sample: true })}
                >
                  <div className="project-image">
                    <img
                      src={project.image}
                      alt={`Editorial sample for ${project.title}`}
                      width={1024}
                      height={1280}
                      loading="lazy"
                    />
                  </div>
                  <span className="project-name">
                    {project.title}
                    <ArrowUpRight />
                  </span>
                  <span className="project-category">{project.category}</span>
                </Button>
              </article>
            ))}
          </div>
          <div className="brands-row">
            <span>A few familiar names</span>
            {collaborationBrands.map((brand) => (
              <p key={brand}>{brand}</p>
            ))}
          </div>
          <p className="sample-note">
            Temporary editorial imagery throughout. Personal photographs and original project
            materials coming soon.
          </p>
        </section>
        <section id="education" className="education page-width reveal">
          <div className="education-layout">
            <div>
              <span className="section-label">always growing</span>
              <h2 className="section-title">
                Education &<br />
                <em>Development</em>
                <span className="period">.</span>
              </h2>
            </div>
            <div>
              {education.map((item) => (
                <article className="education-entry" key={item.institution}>
                  <div>
                    <h3>{item.institution}</h3>
                    <p>{item.qualification}</p>
                  </div>
                  <span className="education-status">{item.status}</span>
                </article>
              ))}
              <p className="learning-note">
                Continuing to grow through professional development and technology-related training.
              </p>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <DetailModal detail={detail} onClose={() => setDetail(null)} />
    </div>
  );
}
