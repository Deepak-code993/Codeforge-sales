import { useEffect, useState } from 'react';
import ProjectSection from '../ProjectSection.jsx';

const heroSlides = [
  new URL('../img (1).png', import.meta.url).href,
  new URL('../img (2).png', import.meta.url).href,
  new URL('../img (3).png', import.meta.url).href,
  new URL('../img (4).png', import.meta.url).href,
  new URL('../img (5).png', import.meta.url).href
];

const enrollmentProjects = [
  ['1', 'Health Disease Predictor', 'Python, Machine Learning', 'AI / Healthcare'],
  ['2', 'QR Code Generator', 'Python, Flask', 'Web Utility'],
  ['3', 'E-Commerce Platform', 'React, Node.js', 'Full Stack'],
  ['4', 'Blog CMS System', 'Django, SQL', 'Content Management'],
  ['5', 'Student Portal', 'React, Firebase', 'Education'],
  ['6', 'Expense Tracker', 'Vue, MongoDB', 'Finance'],
  ['7', 'Weather Dashboard', 'JavaScript, API', 'Dashboard'],
  ['8', 'Chat Application', 'Socket.io, Node.js', 'Realtime App'],
  ['9', 'Library Management', 'PHP, MySQL', 'Management System'],
  ['10', 'Job Portal', 'React, Express', 'Career Platform'],
  ['11', 'Restaurant Booking', 'Flask, SQL', 'Booking System'],
  ['12', 'Inventory System', 'Django, Charts', 'Business Tool'],
  ['13', 'Online Quiz App', 'React, Firebase', 'Education'],
  ['14', 'Social Media Dashboard', 'Next.js, API', 'Dashboard'],
  ['15', 'Task Manager (Kanban)', 'React, DnD', 'Productivity'],
  ['16', 'Notes & Reminder App', 'Flutter, Dart', 'Mobile App'],
  ['17', 'Hotel Booking System', 'Flask, MySQL', 'Booking System'],
  ['18', 'Food Delivery Clone', 'React, Maps API', 'Delivery App'],
  ['19', 'Fitness Tracker App', 'React Native', 'Health App'],
  ['20', 'AI Chatbot Interface', 'Python, OpenAI', 'AI Application']
].map(([id, name, tech, category]) => ({ id, name, tech, category }));

function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [route, setRoute] = useState(() => window.location.pathname);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const scrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const goHome = () => {
    window.history.pushState({}, '', '/');
    setRoute('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToEnrollment = (plan = null) => {
    setSelectedPlan(plan);
    window.history.pushState({}, '', '/order');
    setRoute('/order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (route === '/order') {
    return <OrderPage onBack={goHome} selectedPlan={selectedPlan} />;
  }

  return (
    <>
      <Header
        onEnroll={scrollToPricing}
        onHome={goHome}
        scrolled={navScrolled}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((current) => !current)}
      />

      <main>
        <Hero onEnroll={scrollToPricing} />

        <ProjectSection />

        <Pricing onRegister={goToEnrollment} />
      </main>

      <Footer />
    </>
  );
}

function FloatingBackground() {
  return (
    <ul className="floating-bg" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, index) => <li key={index}></li>)}
    </ul>
  );
}

function Header({ onEnroll, onHome, scrolled, darkMode, onToggleTheme }) {
  return (
    <header
      className="nav"
      style={{
        boxShadow: scrolled
          ? '0 4px 24px rgba(45,55,72,0.12)'
          : '0 2px 16px rgba(45,55,72,0.07)'
      }}
    >
      <div className="nav__inner">
        <a className="nav__brand" href="#" onClick={(event) => { event.preventDefault(); onHome?.(); }}>
          <span className="nav__logo">&lt;/&gt;</span>
          <span className="nav__name">Code<span>Forge</span></span>
        </a>

        <div className="nav__search">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Search projects..." aria-label="Search" />
        </div>

        <nav className="nav__links" aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#pricing">Pricing</a>
        </nav>

        <button className="nav__cta" onClick={onEnroll}>Buy a Project</button>
        <button
          type="button"
          className="nav__theme"
          onClick={onToggleTheme}
          aria-pressed={darkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="nav__theme-icon" aria-hidden="true">{darkMode ? 'L' : 'D'}</span>
          <span>{darkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}

function Hero({ onEnroll }) {
  const heroHighlights = [
    '100+ project ideas',
    'Web, Python, PHP and data science projects',
    'Complete project delivery',
    'Easy ordering over WhatsApp'
  ];

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__copy">
          <h1>
            <span className="hero__hello">Welcome to CodeForge</span>
            Ready-Built Projects
            <strong>for College Students</strong>
          </h1>

          <p className="hero__sub">
            Choose a real-world project in the technology you need and order it
            directly from CodeForge.
          </p>

          <ul className="hero__feature-list" aria-label="Why buy from CodeForge">
            {heroHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <div className="hero__actions">
            <button className="btn btn--primary btn-wave" onClick={onEnroll}>
              Buy a Project
              <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

        </div>

        <div className="hero__visual hero-slider" aria-label="CodeForge project illustrations">
          <div className="hero-slider__frame">
            {heroSlides.map((slide, index) => (
              <figure
                className="hero-slider__slide"
                style={{ '--slide-index': index }}
                key={slide}
              >
                <img src={slide} alt={`CodeForge project illustration ${index + 1}`} />
              </figure>
            ))}
          </div>
          <div className="hero-slider__dots" aria-hidden="true">
            {heroSlides.map((slide, index) => (
              <span style={{ '--slide-index': index }} key={`dot-${slide}`}></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing({ onRegister }) {
  const pricingCourses = [
    {
      id: 'php-mysql',
      name: 'PHP and MySQL',
      price: '1700',
      features: ['Complete backend project', 'Database design with MySQL', 'Ready-to-run project']
    },
    {
      id: 'python-data-science',
      name: 'PYTHON+DATA SCIENCE',
      price: '1700',
      features: ['Complete Python project', 'Data analysis workflow', 'Data science features included']
    },
    {
      id: 'python-flask',
      name: 'PYTHON(Flask)',
      price: '1700',
      features: ['Complete Flask web app', 'API and backend routing', 'Clean web app structure']
    }
  ];
  return (
    <section id="pricing" className="pricing">
      <h2 className="section-title">Pricing</h2>
      <p className="section-sub">Choose the technology you want your project built in.</p>
      <div className="plan-grid">
        {pricingCourses.map((course, index) => (
          <div className={`plan ${index === 1 ? 'plan--featured' : ''}`} key={course.id}>
            {index === 1 && <p className="plan__ribbon">Popular</p>}
            <p className="plan__name">{course.name}</p>
            <p className="plan__price"><span>Rs.</span>{course.price}</p>
            <ul className="plan__list">
              {course.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="plan__actions">
              <button className="btn btn--primary btn--full" onClick={() => onRegister({ label: `${course.name} Project` })}>
                Buy {course.name} Project
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function OrderPage({ onBack, selectedPlan }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    phone2: '',
    course: ''
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  const selectedProjectName = enrollmentProjects.find((project) => project.id === selectedProject)?.name || 'your project';
  const visibleProjects = showMoreProjects ? enrollmentProjects : enrollmentProjects.slice(0, 5);
  const courseLabels = {
    bca: 'BCA - Bachelor of Computer Applications',
    bsc: 'BSc - Bachelor of Science',
    other: 'Other'
  };
  const selectedPlanLabel = selectedPlan?.label || 'No pricing plan selected';
  const canSubmit = Boolean(form.name.trim() && form.email.trim() && form.phone.trim() && form.course && selectedProject && confirmed);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    const message = `Hello CodeForge, I want to buy a project. Name: ${form.name.trim()}, Course: ${courseLabels[form.course]}, Selected plan: ${selectedPlanLabel}, Project: ${selectedProjectName}.`;
    window.location.href = `https://wa.me/918618447092?text=${encodeURIComponent(message)}`;
  };

  return (
    <main className="enrollment-page">
      <form className="enrollment" onSubmit={handleSubmit}>
        <button type="button" className="enrollment__back" onClick={onBack}>
          Back to CodeForge
        </button>

        <h1>Order Your Project<br /><span>from CodeForge</span></h1>
        <p className="enrollment__sub">
          Fill in your details and pick a project. We will continue on WhatsApp.
        </p>

        <p className="enrollment__label">Personal Details</p>
        <label className="enrollment__field">
          <span>Full name</span>
          <input name="name" type="text" placeholder="Priya Sharma" value={form.name} onChange={updateField} />
        </label>
        <label className="enrollment__field">
          <span>Email address</span>
          <input name="email" type="email" placeholder="priya@email.com" value={form.email} onChange={updateField} />
        </label>
        <div className="enrollment__two">
          <label className="enrollment__field">
            <span>Phone number</span>
            <input name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={updateField} />
          </label>
          <label className="enrollment__field">
            <span>Secondary phone <small>(optional)</small></span>
            <input name="phone2" type="tel" placeholder="+91 98765 43211" value={form.phone2} onChange={updateField} />
          </label>
        </div>

        <p className="enrollment__label">Your Details</p>
        <div className="enrollment__selected-plan" role="status">
          <span>Selected plan</span>
          <strong>{selectedPlanLabel}</strong>
        </div>
        <label className="enrollment__field">
          <span>Select your degree course</span>
          <select name="course" value={form.course} onChange={updateField}>
            <option value="">Choose a course</option>
            <option value="bca">BCA - Bachelor of Computer Applications</option>
            <option value="bsc">BSc - Bachelor of Science</option>
            <option value="other">Other</option>
          </select>
        </label>

        <p className="enrollment__label">Select a Project</p>
        <div className="enrollment__projects">
          {visibleProjects.map((project) => (
            <button
              type="button"
              key={project.id}
              className={`enrollment__project ${selectedProject === project.id ? 'is-selected' : ''}`}
              onClick={() => setSelectedProject(project.id)}
            >
              <span className="enrollment__project-category">{project.category}</span>
              <strong>{project.name}</strong>
              <span className="enrollment__project-tech">Tech used: {project.tech}</span>
            </button>
          ))}
          {!showMoreProjects && (
            <button
              type="button"
              className="enrollment__project enrollment__project-more"
              onClick={() => setShowMoreProjects(true)}
            >
              <span className="enrollment__project-category">More Options</span>
              <strong>View more projects</strong>
              <span className="enrollment__project-tech">Explore 15 additional project choices</span>
            </button>
          )}
        </div>

        <label className={`enrollment__confirm ${confirmed ? 'is-selected' : ''}`}>
          <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
          <span className="enrollment__check" aria-hidden="true"></span>
          <span className="enrollment__confirm-copy">
            <span>
              I confirm all details are correct - <strong>{form.name.trim() || 'your name'}</strong>, <strong>{form.email.trim() || 'your email'}</strong>, course: <strong>{courseLabels[form.course] || 'your course'}</strong>, project: <strong>{selectedProjectName}</strong>.
            </span>
            <span className="enrollment__confirm-plan">
              WhatsApp selected plan: <strong>{selectedPlanLabel}</strong>
            </span>
          </span>
        </label>

        <button className="enrollment__submit" type="submit" disabled={!canSubmit}>
          Order on WhatsApp <span>-&gt;</span>
        </button>

      </form>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">&lt;/&gt; CodeForge</div>
      <p>Real-world projects, built for students.</p>
    </footer>
  );
}

export default App;
