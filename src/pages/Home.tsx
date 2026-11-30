import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Hero from './Hero';
import Achievements from '../components/Achievements';
import Contact from './Contact';
import FeaturedProjectCard from '../components/FeaturedProjectCard';
import FeaturedRepos from '../components/FeaturedRepos';
import CapabilityEvidence from '../components/CapabilityEvidence';
import { profile } from '../data/profile';
import BlogCardTiltWrapper from '../components/BlogCardTiltWrapper';
import ImageWithFallback from '../components/ImageWithFallback';
import LinkButton from '../components/LinkButton';
import SectionHeading from '../components/SectionHeading';
import InteractiveTimeline from '../components/InteractiveTimeline';
import { projects } from '../data/projects';
import { blogPosts } from '../data/blog';
import { timelineData } from '../data/timeline';
import { calculateReadingTime } from '../utils/readingTime';
import { usePageTracking } from '../hooks/useAnalytics';

const aboutSummary =
  'I am an AI engineer and BUBT computer science student. I build retrieval agents, computer-vision pipelines and APIs — and I care about evaluation, clean data and code that someone else can run.';

export default function Home(): React.ReactElement {
  usePageTracking('/', 'Home');
  React.useEffect(() => {
    if (!window.location.hash.startsWith('#/contact')) return;
    let attempts = 0;
    let timer: number;
    const scrollToContact = () => {
      const el = document.getElementById('contact');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        const root = document.documentElement;
        const previous = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo({ top, behavior: 'auto' });
        root.style.scrollBehavior = previous;
      }
      // The page grows as lazy sections load; retry until the scroll sticks.
      if (window.scrollY < 1000 && attempts++ < 10) {
        timer = window.setTimeout(scrollToContact, 350);
      }
    };
    timer = window.setTimeout(scrollToContact, 600);
    return () => window.clearTimeout(timer);
  }, []);
  const featured = projects.filter((p) => p.featured).slice(0, 5);

  return (
    <>
      <Helmet>
        <title>Home | Aminul Islam Bhuiyan Amin</title>
        <meta
          name="description"
          content="Portfolio and blog of Md Aminul Islam Bhuiyan Amin, AI-driven Computer Science student at BUBT. Explore projects, skills, and writing on AI, ML and software engineering."
        />
        <meta property="og:title" content="Home | Aminul Islam Bhuiyan Amin" />
        <meta
          property="og:description"
          content="Portfolio and blog of Md Aminul Islam Bhuiyan Amin, AI-driven Computer Science student at BUBT."
        />
        <meta property="og:image" content="https://aminul01-g.github.io/logo512.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aminul01-g.github.io/" />
        <link rel="canonical" href="https://aminul01-g.github.io/" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Md Aminul Islam Bhuiyan Amin',
            jobTitle: 'AI Engineer — LLM Systems & Applied Machine Learning',
            description:
              'AI engineer and BUBT computer science student building RAG systems, computer-vision pipelines and FastAPI services.',
            url: 'https://aminul01-g.github.io',
            image: 'https://aminul01-g.github.io/logo512.png',
            sameAs: ['https://github.com/aminul01-g', 'https://linkedin.com/in/aminulai'],
            knowsAbout: [
              'Artificial Intelligence',
              'Machine Learning',
              'Deep Learning',
              'Natural Language Processing',
              'Retrieval-Augmented Generation',
              'LangGraph',
              'FastAPI',
              'Python',
              'PyTorch',
              'Computer Vision',
            ],
            alumniOf: {
              '@type': 'CollegeOrUniversity',
              name: 'Bangladesh University of Business & Technology (BUBT)',
            },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Aminul Islam Bhuiyan Amin',
            url: 'https://aminul01-g.github.io/',
            logo: 'https://aminul01-g.github.io/logo512.png',
            sameAs: ['https://github.com/aminul01-g', 'https://linkedin.com/in/aminulai'],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://aminul01-g.github.io/',
              },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SiteNavigationElement',
            name: ['Home', 'About', 'Projects', 'Blog'],
            url: [
              'https://aminul01-g.github.io/',
              'https://aminul01-g.github.io/#/about',
              'https://aminul01-g.github.io/#/projects',
              'https://aminul01-g.github.io/#/blog',
            ],
          })}
        </script>
      </Helmet>

      <div className="relative z-10 w-full min-h-screen pb-24">
        <Hero />
        {/* 01 — About */}
        <section id="about" data-ambient="about" className="bento-card scroll-mt-24">
          <SectionHeading
            index="01"
            label="About"
            title="The work behind the skills."
            description="What I can build, shown through shipped projects rather than a list of technology names."
          />
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <motion.div>
              <div className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-2xl border border-[var(--hairline)] shadow-glass sm:w-64 lg:mx-0">
                <ImageWithFallback
                  src="/images/optimized/profile_pic.webp"
                  alt="Portrait of Aminul"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[var(--accent-2)]">
                  Currently
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Working as a Data Analyst at Intelligent Image Management Inc. (IIMI) while
                  studying at BUBT — exploring prompt engineering, multimodal AI and LangChain-based
                  applications.
                </p>
                <a
                  href="#/about"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-[var(--link)] hover:underline"
                >
                  More about my journey →
                </a>
              </div>
            </motion.div>

            <div>
              <motion.p className="text-xl font-medium leading-relaxed text-[var(--ink)] md:text-2xl">
                {aboutSummary}
              </motion.p>
              <CapabilityEvidence />
            </div>
          </div>
        </section>

        {/* 02 — Achievements */}
        <section data-ambient="recognition" className="bento-card">
          <SectionHeading
            index="02"
            label="Recognition"
            title="Verified signals."
            description="Competitions and credentials with artifacts or public verification links."
          />
          <Achievements />
        </section>

        {/* 03 — Experience */}
        <InteractiveTimeline
          items={timelineData}
          title="Experience & Education"
          subtitle="A brief journey through my academic and professional work"
        />

        {/* 04 — Work */}
        <section id="work" data-ambient="work" className="bento-card scroll-mt-24">
          <SectionHeading
            index="04"
            label="Selected work"
            title="Things I've actually built."
            description="A few projects where I owned the problem, the implementation and the outcome."
          />
          <motion.div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <FeaturedProjectCard
                key={project.slug}
                project={project}
                index={i}
                total={featured.length}
              />
            ))}
          </motion.div>
          <div className="mt-10">
            <LinkButton to="/projects">All projects</LinkButton>
          </div>
        </section>

        {/* 05 — Opportunities */}
        <section data-ambient="contact" className="bento-card">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-2)]">
                Open to opportunities
              </p>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight tracking-[-0.04em] text-[var(--ink)]">
                Looking for an AI/ML or software engineering role?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                My work is public. Review the projects, download the résumé, or get in touch
                directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--hairline-strong)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--accent-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
              >
                Download résumé
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-[var(--hairline-strong)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--accent-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
              >
                Email me
              </a>
            </div>
          </div>
        </section>

        {/* 05 — GitHub */}
        <FeaturedRepos index="05" />

        {/* 06 — Writing */}
        <section data-ambient="writing" className="bento-card">
          <SectionHeading
            index="06"
            label="Writing"
            title="Notes from the journey."
            description="Occasional writing about AI, machine learning and the things I learn along the way."
          />
          {blogPosts.length === 0 ? (
            <p className="text-[var(--muted)]">No posts yet. Stay tuned.</p>
          ) : (
            <>
              <motion.div className="grid gap-5 md:grid-cols-3">
                {blogPosts.slice(0, 3).map((post) => (
                  <BlogCardTiltWrapper key={post.slug}>
                    <motion.div className="h-full rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--hairline-strong)]">
                      <a
                        href={`#/blog/${post.slug}`}
                        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
                      >
                        <h3 className="text-lg font-semibold text-[var(--ink)]">{post.title}</h3>
                        <p className="mt-2 font-mono text-xs text-[var(--muted)]">
                          {post.date} · {calculateReadingTime(post.body)}
                        </p>
                        <p className="blog-excerpt mt-4 text-sm text-[var(--muted)]">
                          {post.summary}
                        </p>
                      </a>
                    </motion.div>
                  </BlogCardTiltWrapper>
                ))}
              </motion.div>
              <div className="mt-10">
                <LinkButton to="/blog">All posts</LinkButton>
              </div>
            </>
          )}
        </section>

        <Contact />
      </div>
    </>
  );
}
