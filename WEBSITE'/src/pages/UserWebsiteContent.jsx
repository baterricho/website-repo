import React, { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon';
import RequestForm from '../components/RequestForm';

export const USER_SITE_PROFILE = {
  name: 'Sofia Del Rosario',
  role: 'Parish Archivist + Community Storyteller',
  location: 'Culion, Palawan',
  availability: 'Accepting new record requests for March 2026',
  statement:
    'I help families preserve sacramental milestones with warm, accessible records and celebration guides.'
};

const USER_SITE_TAGS = [
  'Archival design',
  'Family interviews',
  'Rite preparation',
  'Heritage mapping',
  'Digital indexing'
];

const USER_SITE_STATS = [
  { value: '14', label: 'Years of service', meta: 'Archives and pastoral support' },
  { value: '320', label: 'Families served', meta: 'Digitized since 2022' },
  { value: '48', label: 'Rites guided yearly', meta: 'Baptism and marriage' },
  { value: '98%', label: 'Record accuracy', meta: 'Verified and sealed' }
];

const USER_SITE_HIGHLIGHTS = [
  {
    title: 'Heritage Archives',
    description: 'Digitize, restore, and index sacramental books for easy retrieval.',
    icon: 'registry'
  },
  {
    title: 'Rite Preparation',
    description: 'Family friendly checklists, rehearsal planning, and gentle guidance.',
    icon: 'baptism'
  },
  {
    title: 'Ceremony Design',
    description: 'Coordinate liturgy teams and keep celebrations personal and calm.',
    icon: 'marriage'
  }
];

const USER_SITE_PROJECTS = [
  {
    year: '2025',
    type: 'Archive Exhibit',
    title: 'Parish Memory Wall',
    description: 'A timeline of family milestones and parish history that lives in the lobby.',
    tags: ['Heritage', 'Exhibit', 'Storytelling']
  },
  {
    year: '2024',
    type: 'Service Design',
    title: 'Family Journey Kits',
    description: 'Printed and digital guides that simplify baptism and marriage preparation.',
    tags: ['Guides', 'Checklists', 'Care']
  },
  {
    year: '2023',
    type: 'Operations',
    title: 'Volunteer Compass',
    description: 'An onboarding playbook for registry volunteers and ministry coordinators.',
    tags: ['Training', 'Workflow', 'Culture']
  }
];

const USER_SITE_TESTIMONIALS = [
  {
    quote: 'Sofia helped us find our grandparents records with patience and care.',
    name: 'Alvin Cruz',
    role: 'Parishioner'
  },
  {
    quote: 'The preparation kit made our wedding paperwork feel calm and clear.',
    name: 'Ana Reyes',
    role: 'Marriage team lead'
  }
];

const UserWebsiteContent = ({ onOpenForms, onOpenFormsPage }) => {
  const workRef = useRef(null);
  const contactRef = useRef(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const scrollToRef = (ref) => {
    if (!ref?.current) return;
    ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenForms = () => {
    setIsFormOpen(true);
    if (typeof window !== 'undefined' && window.location.hash !== '#forms') {
      window.history.pushState(null, '', '#forms');
    }
    if (typeof onOpenForms === 'function') {
      onOpenForms();
    }
  };

  const handleOpenFormsPage = () => {
    if (typeof onOpenFormsPage === 'function') {
      onOpenFormsPage();
      return;
    }
    if (typeof window !== 'undefined') {
      window.location.assign('/forms');
    }
  };

  const handleCloseForms = () => {
    setIsFormOpen(false);
    if (typeof window !== 'undefined' && window.location.hash === '#forms') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const maybeScrollToForms = () => {
      setIsFormOpen(window.location.hash === '#forms');
    };

    const timeout = setTimeout(maybeScrollToForms, 0);
    window.addEventListener('hashchange', maybeScrollToForms);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('hashchange', maybeScrollToForms);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    document.body.classList.toggle('modal-open', isFormOpen);

    const handleKeydown = (event) => {
      if (event.key === 'Escape') {
        handleCloseForms();
      }
    };

    if (isFormOpen) {
      document.addEventListener('keydown', handleKeydown);
    }

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeydown);
    };
  }, [isFormOpen]);

  return (
    <div className="main-content user-site-content">
      <section className="user-hero">
        <div className="user-hero-text reveal">
          <span className="user-kicker">Community-first archives</span>
          <h1 className="user-title">{USER_SITE_PROFILE.name}</h1>
          <p className="user-role">{USER_SITE_PROFILE.role}</p>
          <p className="user-tagline">{USER_SITE_PROFILE.statement}</p>
          <div className="user-cta">
            <button type="button" className="btn user-btn primary" onClick={() => scrollToRef(contactRef)}>
              Start a request
            </button>
            <button type="button" className="btn user-btn ghost" onClick={() => scrollToRef(workRef)}>
              View highlights
            </button>
          </div>
          <div className="user-tags">
            {USER_SITE_TAGS.map((tag) => (
              <span key={tag} className="user-tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="user-hero-card reveal">
          <div className="user-avatar">SD</div>
          <div className="user-card-name">{USER_SITE_PROFILE.name}</div>
          <div className="user-card-role">{USER_SITE_PROFILE.role}</div>
          <div className="user-card-meta">
            <div className="user-meta-row">
              <Icon name="church" size={16} />
              {USER_SITE_PROFILE.location}
            </div>
            <div className="user-meta-row">
              <Icon name="seal" size={16} />
              Certified registry custodian
            </div>
            <div className="user-meta-row">
              <Icon name="check" size={16} />
              Family-centered preparation
            </div>
          </div>
          <div className="user-availability">
            <span className="availability-dot" />
            {USER_SITE_PROFILE.availability}
          </div>
          <button type="button" className="btn user-btn subtle" onClick={handleOpenForms}>
            Open request forms
          </button>
        </div>
      </section>

      <section className="user-stats-grid">
        {USER_SITE_STATS.map((stat, index) => (
          <div
            key={stat.label}
            className="user-stat-card reveal"
            style={{ animationDelay: `${0.1 + index * 0.08}s` }}
          >
            <div className="user-stat-value">{stat.value}</div>
            <div className="user-stat-label">{stat.label}</div>
            <div className="user-stat-meta">{stat.meta}</div>
          </div>
        ))}
      </section>

      <section className="user-section">
        <div className="user-section-header">
          <div>
            <div className="user-section-kicker">About</div>
            <h2>Archiving stories with care and clarity.</h2>
          </div>
          <p>
            From baptismal records to marriage dossiers, I turn scattered notes into a
            navigable archive. Every family deserves records that are accurate, accessible,
            and gently presented.
          </p>
        </div>
        <div className="user-highlight-grid">
          {USER_SITE_HIGHLIGHTS.map((item, index) => (
            <div
              key={item.title}
              className="user-highlight-card reveal"
              style={{ animationDelay: `${0.12 + index * 0.08}s` }}
            >
              <div className="user-highlight-icon">
                <Icon name={item.icon} size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="user-section" ref={workRef}>
        <div className="user-section-header">
          <div>
            <div className="user-section-kicker">Signature Work</div>
            <h2>Projects that make records feel human.</h2>
          </div>
          <p>Recent collaborations that blend heritage, service, and gentle guidance.</p>
        </div>
        <div className="user-project-grid">
          {USER_SITE_PROJECTS.map((project, index) => (
            <div
              key={project.title}
              className="user-project-card reveal"
              style={{ animationDelay: `${0.14 + index * 0.08}s` }}
            >
              <div className="user-project-meta">
                <span>{project.year}</span>
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="user-project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="user-section user-testimonials">
        <div className="user-section-header">
          <div>
            <div className="user-section-kicker">Community Notes</div>
            <h2>Words from families and ministry teams.</h2>
          </div>
        </div>
        <div className="user-testimonial-grid">
          {USER_SITE_TESTIMONIALS.map((note, index) => (
            <div
              key={note.name}
              className="user-testimonial-card reveal"
              style={{ animationDelay: `${0.16 + index * 0.08}s` }}
            >
              <p className="user-testimonial-quote">"{note.quote}"</p>
              <div className="user-testimonial-name">{note.name}</div>
              <div className="user-testimonial-role">{note.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="user-section user-contact" ref={contactRef} id="forms">
        <div className="user-contact-card">
          <div className="user-section-kicker">Contact</div>
          <h2>Plan your records with confidence.</h2>
          <p>
            I respond within two business days and share a clear checklist with
            every request.
          </p>
          <div className="user-contact-details">
            <div>
              <span className="user-contact-label">Office hours</span>
              <span>Mon to Fri, 9:00 AM to 4:30 PM</span>
            </div>
            <div>
              <span className="user-contact-label">Phone</span>
              <span>+63 917 555 0132</span>
            </div>
            <div>
              <span className="user-contact-label">Email</span>
              <span>records@parish.example</span>
            </div>
          </div>
        <div className="user-contact-chips">
          {USER_SITE_TAGS.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="user-contact-actions">
          <button type="button" className="btn user-btn ghost" onClick={handleOpenFormsPage}>
            Open full page form
          </button>
        </div>
        </div>
        <RequestForm className="user-contact-form" titleId="contact-form-title" source="contact-section" />
      </section>

      {isFormOpen && (
        <div className="form-modal" role="dialog" aria-modal="true" aria-labelledby="form-modal-title">
          <div className="form-modal-backdrop" onClick={handleCloseForms} />
          <div className="form-modal-panel" role="document">
            <button
              type="button"
              className="form-modal-close"
              onClick={handleCloseForms}
              aria-label="Close request forms"
            >
              ×
            </button>
            <RequestForm
              className="user-contact-form form-modal-form"
              titleId="form-modal-title"
              source="form-modal"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserWebsiteContent;
