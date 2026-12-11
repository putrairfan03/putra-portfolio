import { useEffect, useState } from 'react';
import { ArrowUpRightIcon } from './Hero';
import { LiveAppPreview } from './LiveAppPreview';

interface ProjectLink {
  label: string;
  url: string;
  variant: 'primary' | 'outline';
  tooltip?: string;
}

interface ProjectPhase {
  step: string;
  label: string;
  detail: string;
}

interface Project {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  displayUrl?: string;
  previewImage?: string;
  repoUrl?: string;
  links?: ProjectLink[];
  phases?: ProjectPhase[];
  featuredWide?: boolean;
  statusNote: string;
  highlights?: string[];
}

const previewUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}previews/${filename}`;

const PROJECTS: Project[] = [
  {
    id: 'sqlquest',
    index: '01',
    category: 'Interactive Academy',
    title: 'SQLQuest: Data Analyst Academy',
    description:
      'Interactive SQL learning web application with gamified levels and automated Google Sheets certificate logging.',
    tags: ['HTML/JS', 'SQL', 'Google Sheets API'],
    liveUrl: 'https://putrairfan03.github.io/sqlquest-academy/',
    displayUrl: 'putrairfan03.github.io/sqlquest-academy',
    previewImage: previewUrl('sqlquest-preview.png'),
    statusNote: 'Live Web App',
  },
  {
    id: 'pyquest',
    index: '02',
    category: 'Interactive Academy',
    title: 'PyQuest Academy',
    description:
      'Interactive Python programming academy designed for beginners to master data fundamentals.',
    tags: ['Python', 'Web App', 'GitHub Pages'],
    liveUrl: 'https://putrairfan03.github.io/pyquest-academy/',
    displayUrl: 'putrairfan03.github.io/pyquest-academy',
    previewImage: previewUrl('pyquest-preview.png'),
    statusNote: 'Live Web App',
  },
  {
    id: 'cppquest',
    index: '03',
    category: 'Interactive Academy',
    title: 'C++Quest: Numerical & OOP Academy',
    description:
      'Interactive 6-chapter C++ academy covering numerical computing, heap pointers, bisection root-finding, and object-oriented polymorphism across 24 browser-based missions.',
    tags: ['C++', 'TypeScript', 'Numerical Computing'],
    liveUrl: 'https://putrairfan03.github.io/cppquest-academy/',
    displayUrl: 'putrairfan03.github.io/cppquest-academy',
    previewImage: previewUrl('cppquest-preview.png'),
    repoUrl: 'https://github.com/putrairfan03/cppquest-academy',
    statusNote: 'Live Web App',
  },
  {
    id: 'sql-zero-to-hero',
    index: '04',
    category: 'Open-Source SQL Workbook',
    title: 'Zero to Hero: Practical SQL Data Analytics',
    description:
      'End-to-end 19-page hands-on SQLite workbook and production SQL pipeline built around an intentionally messy 3-table e-commerce dataset—guiding learners from raw data auditing to senior-level executive analytics.',
    tags: ['SQLite', 'SQL Pipeline', 'CTEs & Window Functions', '19-Page E-Book'],
    statusNote: 'Open Source · Free E-Book',
    phases: [
      {
        step: '01',
        label: 'Data Profiling & Auditing',
        detail: 'TEXT storage traps, duplicate keys, date anomalies & join fan-outs',
      },
      {
        step: '02',
        label: 'Zero-Data-Loss Staging',
        detail: 'Entity resolution, ISO date normalization & row quarantine',
      },
      {
        step: '03',
        label: 'Executive P&L & Forensic Audit',
        detail: '$31.3K net revenue KPIs & $42.6K discrepancy audit',
      },
      {
        step: '04',
        label: 'Senior SQL: CTEs & Windows',
        detail: 'MoM growth via LAG(), running totals & DENSE_RANK()',
      },
    ],
    links: [
      {
        label: '19-Page E-Book (PDF)',
        url: 'https://github.com/putrairfan03/sql-data-analytics-zero-to-hero/blob/main/Zero-to-Hero-Practical-SQL-Data-Analytics.pdf',
        variant: 'outline',
        tooltip: 'View the 19-page Print-Ready A4 Hands-On SQL Workbook PDF',
      },
      {
        label: 'View on GitHub',
        url: 'https://github.com/putrairfan03/sql-data-analytics-zero-to-hero',
        variant: 'primary',
        tooltip: 'Open sql-data-analytics-zero-to-hero repository on GitHub',
      },
    ],
  },
  {
    id: 'bmi-sql',
    index: '05',
    category: 'Data Analytics',
    title: 'District School Health & BMI SQL Analysis',
    description:
      'Anonymized SQLite data analysis evaluating BMI and SEGAK physical fitness records across 95 schools.',
    tags: ['SQLite', 'Python', 'Data Analysis'],
    statusNote: 'Case Study',
    highlights: [
      'Structured and queried anonymized student health & SEGAK fitness records across 95 district schools.',
      'Automated data cleaning, BMI classification, and summary reporting pipelines with Python & SQLite.',
      'Delivered clear district-level benchmarks to guide targeted student wellness interventions.',
    ],
  },
  {
    id: 'spm-trial-social-sciences',
    index: '06',
    category: 'Academic Analytics',
    title: '2026 SPM Trial Exam Performance Analysis (Social Sciences)',
    description:
      'District-level SPM 2026 trial exam performance reporting—combining a public Canva visual brief (History, Geography & Moral Education) with a live Google Apps Script dashboard (Sports Science & Visual Arts).',
    tags: ['Google Apps Script', 'Canva Report', 'Data Analytics'],
    statusNote: 'Live Dashboard & Report',
    links: [
      {
        label: 'Canva Report',
        url: 'https://canva.link/2g10gu8dmhqp0uk',
        variant: 'outline',
        tooltip: 'History, Geography & Moral Education — Public Canva View',
      },
      {
        label: 'Live Dashboard',
        url: 'https://script.google.com/macros/s/AKfycbx98VN-c_jhmJYiTHuQ3d6LjY2al0-hw7NzV-WZV_DFw44rXVsX85BnZhrmb3iSnRZxYQ/exec',
        variant: 'primary',
        tooltip: 'Sports Science & Visual Arts — Live Google Apps Script Dashboard',
      },
    ],
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject && !previewProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, previewProject]);

  const handleRequestWalkthrough = () => {
    setSelectedProject(null);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="portfolio-section portfolio-section--projects">
      <div className="section-container">
        <header className="section-header">
          <div className="section-eyebrow-row">
            <span className="section-index">01</span>
            <span className="section-eyebrow-line" aria-hidden="true" />
            <span className="section-eyebrow">SELECTED PROJECTS</span>
          </div>

          <div className="section-title-row">
            <h2 className="section-heading">
              Selected <span className="section-heading--italic">Projects.</span>
            </h2>
            <p className="section-lead">
              A curated collection of interactive learning platforms, large-scale SQL
              analyses, and automated operational tools.
            </p>
          </div>
        </header>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={
                project.featuredWide
                  ? 'glass-card project-card project-card--wide'
                  : 'glass-card project-card'
              }
            >
              <div>
                <div className="project-card__top">
                  <div className="project-card__meta">
                    <span className="project-card__num">{project.index}</span>
                    <span className="project-card__dot" aria-hidden="true" />
                    <span className="project-card__category">{project.category}</span>
                  </div>
                  <span className="project-card__status">{project.statusNote}</span>
                </div>

                {project.liveUrl && project.displayUrl && project.previewImage && (
                  <LiveAppPreview
                    title={project.title}
                    url={project.liveUrl}
                    displayUrl={project.displayUrl}
                    previewImage={project.previewImage}
                    onExpand={() => setPreviewProject(project)}
                  />
                )}

                <div
                  className={
                    project.phases && project.featuredWide
                      ? 'project-card__body project-card__body--split'
                      : 'project-card__body'
                  }
                >
                  <div>
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>
                  </div>

                  {project.phases && (
                    <div
                      className={
                        project.featuredWide
                          ? 'project-phases'
                          : 'project-phases project-phases--stacked'
                      }
                      aria-label="4-phase SQL analytics workflow"
                    >
                      {project.phases.map((phase) => (
                        <div key={phase.step} className="project-phase-item">
                          <span className="project-phase-item__step">{phase.step}</span>
                          <div>
                            <div className="project-phase-item__label">{phase.label}</div>
                            <div className="project-phase-item__detail">{phase.detail}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="project-card__footer">
                <ul className="tag-list" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag-pill">
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.liveUrl ? (
                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="pill-btn pill-btn--resume-outline pill-btn--card-outline"
                      onClick={() => setPreviewProject(project)}
                    >
                      <span>Preview</span>
                    </button>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-btn pill-btn--resume-outline pill-btn--card-outline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRightIcon className="pill-btn__arrow" />
                      </a>
                    )}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-btn pill-btn--card"
                    >
                      <span>View Live</span>
                      <ArrowUpRightIcon className="pill-btn__arrow" />
                    </a>
                  </div>
                ) : project.links ? (
                  <div className="project-card__actions">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={link.tooltip}
                        className={
                          link.variant === 'primary'
                            ? 'pill-btn pill-btn--card'
                            : 'pill-btn pill-btn--resume-outline pill-btn--card-outline'
                        }
                      >
                        <span>{link.label}</span>
                        <ArrowUpRightIcon className="pill-btn__arrow" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="pill-btn pill-btn--card"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Live</span>
                    <ArrowUpRightIcon className="pill-btn__arrow" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Live Web App Preview Modal */}
      {previewProject && previewProject.liveUrl && (
        <div
          className="app-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-modal-title"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="app-modal-shell"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="app-modal-toolbar">
              <div className="app-modal-toolbar__left">
                <div className="app-preview-dots" aria-hidden="true">
                  <span className="app-preview-dot" />
                  <span className="app-preview-dot" />
                  <span className="app-preview-dot" />
                </div>
                <div className="app-modal-title-group">
                  <h3 id="app-modal-title" className="app-modal-title">
                    {previewProject.title}
                  </h3>
                  <span className="app-modal-url">{previewProject.displayUrl}</span>
                </div>
              </div>

              <div className="app-modal-toolbar__actions">
                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--card"
                >
                  <span>Open Full Tab</span>
                  <ArrowUpRightIcon className="pill-btn__arrow" />
                </a>
                <button
                  type="button"
                  className="project-modal__close"
                  aria-label="Close live app preview"
                  onClick={() => setPreviewProject(null)}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="app-modal-stage">
              <iframe
                src={previewProject.liveUrl}
                title={`${previewProject.title} interactive preview`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
                className="app-modal-iframe"
              />
            </div>
          </div>
        </div>
      )}

      {/* Clean frosted modal for private/anonymized case-study projects */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-card project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal__header">
              <div className="project-card__meta">
                <span className="project-card__num">{selectedProject.index}</span>
                <span className="project-card__dot" aria-hidden="true" />
                <span className="project-card__category">{selectedProject.statusNote}</span>
              </div>
              <button
                type="button"
                className="project-modal__close"
                aria-label="Close project overview"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
            </div>

            <h3 id="modal-project-title" className="project-modal__title">
              {selectedProject.title}
            </h3>
            <p className="project-modal__desc">{selectedProject.description}</p>

            {selectedProject.highlights && (
              <ul className="project-modal__highlights">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <div className="project-modal__footer">
              <p className="project-modal__note">
                This system operates on anonymized or internal institutional data. Reach out for a
                private walkthrough or architecture demo.
              </p>
              <button
                type="button"
                className="pill-btn pill-btn--card"
                onClick={handleRequestWalkthrough}
              >
                <span>Request Walkthrough</span>
                <ArrowUpRightIcon className="pill-btn__arrow" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
