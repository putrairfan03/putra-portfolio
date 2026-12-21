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

interface ProjectChart {
  id: string;
  shortLabel: string;
  filename: string;
  src: string;
  title: string;
  caption: string;
}

interface ProjectHandbook {
  volume: string;
  shortLabel: string;
  pages: string;
  title: string;
  subtitle: string;
  url: string;
}

interface Project {
  id: string;
  index: string;
  category: string;
  period?: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  displayUrl?: string;
  previewImage?: string;
  repoUrl?: string;
  links?: ProjectLink[];
  phases?: ProjectPhase[];
  gallery?: ProjectChart[];
  handbooks?: ProjectHandbook[];
  featuredWide?: boolean;
  statusNote: string;
  highlights?: string[];
}

const previewUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}previews/${filename}`;

const imageUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

const docUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}docs/${filename}`;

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
    id: 'bicraft',
    index: '04',
    category: 'Interactive Academy',
    title: 'BI Craft Academy: Power BI Studio',
    description:
      'Interactive Power BI learning web app (0 to Dashboard) featuring a live Power Query ETL simulator, Star Schema explorer, copy-ready DAX cheat sheet, cross-filtering Recharts dashboard sandbox, and downloadable practice CSVs.',
    tags: ['Power BI', 'React', 'TypeScript', 'Recharts'],
    liveUrl: 'https://putrairfan03.github.io/bi-craft-academy/',
    displayUrl: 'putrairfan03.github.io/bi-craft-academy',
    previewImage: previewUrl('bicraft-preview.png'),
    repoUrl: 'https://github.com/putrairfan03/bi-craft-academy',
    statusNote: 'Live Web App',
  },
  {
    id: 'hanlingo',
    index: '05',
    category: 'Interactive Language Studio',
    title: 'HànLingo (汉乐): HSK 3.0 Mandarin Studio',
    description:
      'Interactive HSK 3.0 Mandarin learning studio covering 10,898 official words across Levels 1–9, 3D flashcards, 4-mode quizzes, graded stories, Tian Zi Ge Hanzi stroke writing, and neural voice audio.',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Hanzi Writer'],
    liveUrl: 'https://putrairfan03.github.io/hanlingo/',
    displayUrl: 'putrairfan03.github.io/hanlingo',
    previewImage: previewUrl('hanlingo-preview.png'),
    repoUrl: 'https://github.com/putrairfan03/hanlingo',
    statusNote: 'Live Web App',
  },
  {
    id: 'sql-zero-to-hero',
    index: '06',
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
    index: '07',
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
    index: '08',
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
  {
    id: 'r-retail-customer-analytics',
    index: '09',
    category: 'Data Analytics & Statistical Modeling',
    period: 'December 2026',
    title: 'Retail Sales & Customer Retention Analytics in R',
    description:
      'Built an end-to-end R analytics pipeline covering automated ETL data cleaning, One-Way ANOVA branch performance testing, Logistic Regression churn prediction (81.25% accuracy), and K-Means customer segmentation, accompanied by a self-authored 3-volume R technical handbook series.',
    tags: [
      'R',
      'tidyverse (dplyr, tidyr, lubridate)',
      'ggplot2',
      'Statistical Modeling (ANOVA, GLM)',
      'K-Means Clustering',
    ],
    repoUrl: 'https://github.com/putrairfan03/r-retail-customer-analytics',
    featuredWide: true,
    statusNote: 'December 2026 · 3-Vol R Handbooks',
    highlights: [
      'Engineered a reproducible dplyr, tidyr, and lubridate ETL pipeline resolving 7 real-world data anomalies (duplicates, merged-cell NAs, mixed date formats, currency strings, negative entries, and extreme outliers).',
      'Validated multi-branch revenue variance via One-Way ANOVA (p < 0.001) and designed high-resolution ggplot2 visual reports.',
      'Built a Logistic Regression (glm) retention model achieving 81.25% classification accuracy (identifying service wait time as the primary churn driver, Odds Ratio = 0.515) and segmented customers into 3 actionable tiers (VIP, Regular, Casual) using K-Means Clustering.',
      'Authored a 3-Volume R Statistical & Data Analytics Handbook Series (PDF) documenting full workflows, code implementations, and statistical interpretations.',
    ],
    gallery: [
      {
        id: 'kmeans-segments',
        shortLabel: 'K-Means Tiers',
        filename: '03_peta_segmen_kmeans.png',
        src: imageUrl('03_peta_segmen_kmeans.png'),
        title: 'K-Means Customer Segmentation (3 Spending Profiles)',
        caption:
          'Unsupervised K-Means clustering segmenting café customers into Casual, Regular (Sederhana), and VIP tiers by monthly visit frequency and average spend (RM).',
      },
      {
        id: 'branch-sales-trend',
        shortLabel: 'Branch Revenue (ANOVA)',
        filename: '01_trend_jualan_cawangan.png',
        src: imageUrl('01_trend_jualan_cawangan.png'),
        title: 'Daily Branch Sales Trend vs Mean Transaction (RM 799.17)',
        caption:
          'High-resolution ggplot2 revenue tracking across Johor Bahru, Kota Tinggi, Pasir Gudang, and Senai—backed by One-Way ANOVA testing (p < 0.001).',
      },
      {
        id: 'logistic-repeat-order',
        shortLabel: 'Retention S-Curve (GLM)',
        filename: '02_keluk_logistik_repeat_order.png',
        src: imageUrl('02_keluk_logistik_repeat_order.png'),
        title: 'Logistic Regression Repeat-Order Probability by Wait Time',
        caption:
          'Binary GLM S-curve with 95% confidence ribbon achieving 81.25% classification accuracy, quantifying service wait time as the primary churn driver (Odds Ratio = 0.515).',
      },
    ],
    handbooks: [
      {
        volume: 'Volume 1',
        shortLabel: 'Vol. 1 · Foundations',
        pages: '7 pp. PDF',
        title: 'R Programming & Data Analysis From Scratch',
        subtitle:
          '10-Module Practical Handbook covering Base R fundamentals, logical filtering, Tidyverse pipelines, visualization, correlation & linear modeling.',
        url: docUrl('r-handbook-vol1-foundations.pdf'),
      },
      {
        volume: 'Volume 2',
        shortLabel: 'Vol. 2 · ETL & Stats',
        pages: '9 pp. PDF',
        title: 'Industrial Data Cleaning & Statistical Testing in R',
        subtitle:
          '7-Stage Industry Field Manual covering corporate export rescue, deduplication, multi-format dates, joins, ANOVA, Tukey HSD & Chi-Square testing.',
        url: docUrl('r-handbook-vol2-industrial-cleaning-stats.pdf'),
      },
      {
        volume: 'Volume 3',
        shortLabel: 'Vol. 3 · ggplot2 & ML',
        pages: '7 pp. PDF',
        title: 'Advanced Visualization & Machine Learning in R',
        subtitle:
          'Capstone & Predictive Analytics Edition covering 7-trap ETL rescue, 300 DPI ggplot2 charts, Logistic Regression (glm) & K-Means clustering.',
        url: docUrl('r-handbook-vol3-visualization-ml.pdf'),
      },
    ],
  },
];

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 2.25H10.125L13.5 5.625V15.75H4.5V2.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.75 2.25V6H13.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6.75 9.75H11.25M6.75 12.375H9.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExpandChartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.75 2.75H13.25V6.25M13.25 2.75L8.75 7.25M6.25 13.25H2.75V9.75M2.75 13.25L7.25 8.75"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [analyticsModalProject, setAnalyticsModalProject] = useState<Project | null>(null);
  const [activeChartIndices, setActiveChartIndices] = useState<Record<string, number>>({});
  const [modalChartIndex, setModalChartIndex] = useState(0);

  const getChartIndex = (projectId: string) => activeChartIndices[projectId] ?? 0;

  const setChartIndex = (projectId: string, index: number) => {
    setActiveChartIndices((prev) => ({ ...prev, [projectId]: index }));
  };

  const openAnalyticsModal = (project: Project, startIndex = 0) => {
    setModalChartIndex(startIndex);
    setAnalyticsModalProject(project);
  };

  useEffect(() => {
    if (!selectedProject && !previewProject && !analyticsModalProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setPreviewProject(null);
        setAnalyticsModalProject(null);
      } else if (analyticsModalProject?.gallery) {
        const total = analyticsModalProject.gallery.length;
        if (e.key === 'ArrowRight') {
          setModalChartIndex((prev) => (prev + 1) % total);
        } else if (e.key === 'ArrowLeft') {
          setModalChartIndex((prev) => (prev - 1 + total) % total);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, previewProject, analyticsModalProject]);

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
          {PROJECTS.map((project) => {
            const activeChartIdx = getChartIndex(project.id);
            const activeChart = project.gallery?.[activeChartIdx];

            return (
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
                      (project.phases || project.gallery) && project.featuredWide
                        ? 'project-card__body project-card__body--split'
                        : 'project-card__body'
                    }
                  >
                    <div>
                      <h3 className="project-card__title">{project.title}</h3>
                      <p className="project-card__desc">{project.description}</p>

                      {project.gallery && project.highlights && (
                        <ul
                          className="r-highlights-list"
                          aria-label="Key analytical highlights"
                        >
                          {project.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {project.handbooks && (
                        <div className="r-handbooks-strip">
                          <span className="r-handbooks-strip__label">
                            3-VOLUME R HANDBOOK SERIES (PDF)
                          </span>
                          <div className="r-handbooks-strip__links">
                            {project.handbooks.map((book) => (
                              <a
                                key={book.volume}
                                href={book.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`${book.volume}: ${book.title} (${book.pages})`}
                                className="r-handbook-pill"
                              >
                                <DocumentIcon className="r-handbook-pill__icon" />
                                <span>{book.shortLabel}</span>
                                <ArrowUpRightIcon className="r-handbook-pill__arrow" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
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

                    {project.gallery && activeChart && (
                      <div className="r-gallery-window">
                        <div className="app-preview-chrome">
                          <div className="app-preview-dots" aria-hidden="true">
                            <span className="app-preview-dot" />
                            <span className="app-preview-dot" />
                            <span className="app-preview-dot" />
                          </div>
                          <div className="app-preview-url">
                            <span className="app-preview-live-dot" aria-hidden="true" />
                            <span className="app-preview-url-text">
                              RStudio · {activeChart.filename}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="app-preview-expand-btn"
                            aria-label={`Inspect ${activeChart.title} and R handbooks`}
                            title="Inspect full-resolution charts & 3-volume handbooks"
                            onClick={() => openAnalyticsModal(project, activeChartIdx)}
                          >
                            <ExpandChartIcon className="preview-expand-icon" />
                          </button>
                        </div>

                        <div
                          className="r-gallery-stage"
                          role="button"
                          tabIndex={0}
                          aria-label={`Open full view of ${activeChart.title}`}
                          onClick={() => openAnalyticsModal(project, activeChartIdx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openAnalyticsModal(project, activeChartIdx);
                            }
                          }}
                        >
                          <img
                            src={activeChart.src}
                            alt={activeChart.title}
                            className="r-gallery-img"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="r-gallery-overlay" aria-hidden="true">
                            <span className="app-preview-overlay__pill">
                              <span>Inspect Chart &amp; Handbooks</span>
                              <ExpandChartIcon className="preview-expand-icon" />
                            </span>
                          </div>
                        </div>

                        <div className="r-gallery-footer">
                          <div
                            className="r-gallery-tabs"
                            role="tablist"
                            aria-label="RStudio analytical visualizations"
                          >
                            {project.gallery.map((chart, idx) => {
                              const isSelected = idx === activeChartIdx;
                              return (
                                <button
                                  key={chart.id}
                                  type="button"
                                  role="tab"
                                  aria-selected={isSelected}
                                  className={
                                    isSelected
                                      ? 'r-gallery-tab r-gallery-tab--active'
                                      : 'r-gallery-tab'
                                  }
                                  onClick={() => setChartIndex(project.id, idx)}
                                >
                                  <span className="r-gallery-tab__num">0{idx + 1}</span>
                                  <span>{chart.shortLabel}</span>
                                </button>
                              );
                            })}
                          </div>
                          <p className="r-gallery-caption">{activeChart.caption}</p>
                        </div>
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
                  ) : project.gallery ? (
                    <div className="project-card__actions">
                      <button
                        type="button"
                        className="pill-btn pill-btn--resume-outline pill-btn--card-outline"
                        onClick={() => openAnalyticsModal(project, activeChartIdx)}
                      >
                        <span>Charts &amp; Handbooks</span>
                      </button>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn pill-btn--card"
                        >
                          <span>View on GitHub</span>
                          <ArrowUpRightIcon className="pill-btn__arrow" />
                        </a>
                      )}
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
            );
          })}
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

      {/* Rich RStudio Charts & 3-Volume Handbooks Modal */}
      {analyticsModalProject && analyticsModalProject.gallery && (
        <div
          className="analytics-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="analytics-modal-title"
          onClick={() => setAnalyticsModalProject(null)}
        >
          <div
            className="analytics-modal-shell"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="analytics-modal-toolbar">
              <div className="analytics-modal-toolbar__left">
                <div className="project-card__meta">
                  <span className="project-card__num">{analyticsModalProject.index}</span>
                  <span className="project-card__dot" aria-hidden="true" />
                  <span className="project-card__category">
                    {analyticsModalProject.category}
                  </span>
                  {analyticsModalProject.period && (
                    <span className="analytics-modal-period">
                      · {analyticsModalProject.period}
                    </span>
                  )}
                </div>
                <h3 id="analytics-modal-title" className="analytics-modal-title">
                  {analyticsModalProject.title}
                </h3>
              </div>

              <div className="app-modal-toolbar__actions">
                {analyticsModalProject.repoUrl && (
                  <a
                    href={analyticsModalProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn--card"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRightIcon className="pill-btn__arrow" />
                  </a>
                )}
                <button
                  type="button"
                  className="project-modal__close"
                  aria-label="Close analytics and handbooks modal"
                  onClick={() => setAnalyticsModalProject(null)}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="analytics-modal-scroll">
              {/* Interactive Chart Stage */}
              <div className="analytics-modal-viewer">
                <div className="analytics-modal-viewer__top">
                  <div
                    className="r-gallery-tabs"
                    role="tablist"
                    aria-label="Full-resolution RStudio charts"
                  >
                    {analyticsModalProject.gallery.map((chart, idx) => (
                      <button
                        key={chart.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === modalChartIndex}
                        className={
                          idx === modalChartIndex
                            ? 'r-gallery-tab r-gallery-tab--active'
                            : 'r-gallery-tab'
                        }
                        onClick={() => setModalChartIndex(idx)}
                      >
                        <span className="r-gallery-tab__num">0{idx + 1}</span>
                        <span>{chart.shortLabel}</span>
                      </button>
                    ))}
                  </div>
                  <span className="analytics-modal-counter">
                    {modalChartIndex + 1} / {analyticsModalProject.gallery.length} ·{' '}
                    {analyticsModalProject.gallery[modalChartIndex].filename}
                  </span>
                </div>

                <div className="analytics-modal-stage">
                  <button
                    type="button"
                    className="analytics-modal-nav analytics-modal-nav--prev"
                    aria-label="Previous chart"
                    onClick={() =>
                      setModalChartIndex(
                        (prev) =>
                          (prev - 1 + analyticsModalProject.gallery!.length) %
                          analyticsModalProject.gallery!.length
                      )
                    }
                  >
                    ‹
                  </button>

                  <img
                    src={analyticsModalProject.gallery[modalChartIndex].src}
                    alt={analyticsModalProject.gallery[modalChartIndex].title}
                    className="analytics-modal-img"
                  />

                  <button
                    type="button"
                    className="analytics-modal-nav analytics-modal-nav--next"
                    aria-label="Next chart"
                    onClick={() =>
                      setModalChartIndex(
                        (prev) => (prev + 1) % analyticsModalProject.gallery!.length
                      )
                    }
                  >
                    ›
                  </button>
                </div>

                <div className="analytics-modal-caption-bar">
                  <strong className="analytics-modal-caption-title">
                    {analyticsModalProject.gallery[modalChartIndex].title}
                  </strong>
                  <p className="analytics-modal-caption-text">
                    {analyticsModalProject.gallery[modalChartIndex].caption}
                  </p>
                </div>
              </div>

              {/* 3-Volume R Handbook Series */}
              {analyticsModalProject.handbooks && (
                <div className="analytics-modal-section">
                  <div className="analytics-modal-section__head">
                    <span className="analytics-modal-kicker">SELF-AUTHORED DOCUMENTATION</span>
                    <h4 className="analytics-modal-heading">
                      3-Volume R Statistical &amp; Data Analytics Handbook Series
                    </h4>
                  </div>

                  <div className="analytics-handbooks-grid">
                    {analyticsModalProject.handbooks.map((book) => (
                      <a
                        key={book.volume}
                        href={book.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="analytics-handbook-card"
                      >
                        <div className="analytics-handbook-card__top">
                          <span className="analytics-handbook-card__vol">{book.volume}</span>
                          <span className="analytics-handbook-card__pages">{book.pages}</span>
                        </div>
                        <h5 className="analytics-handbook-card__title">{book.title}</h5>
                        <p className="analytics-handbook-card__sub">{book.subtitle}</p>
                        <span className="analytics-handbook-card__cta">
                          <DocumentIcon className="r-handbook-pill__icon" />
                          <span>Open PDF Handbook</span>
                          <ArrowUpRightIcon className="r-handbook-pill__arrow" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Highlights */}
              {analyticsModalProject.highlights && (
                <div className="analytics-modal-section">
                  <div className="analytics-modal-section__head">
                    <span className="analytics-modal-kicker">PIPELINE &amp; MODELING SUMMARY</span>
                    <h4 className="analytics-modal-heading">Key Highlights</h4>
                  </div>
                  <ul className="project-modal__highlights analytics-modal-highlights">
                    {analyticsModalProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
