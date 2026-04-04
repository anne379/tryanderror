import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineSparkles, HiOutlineChartBar, HiOutlineAcademicCap, HiArrowRight } from 'react-icons/hi';
import { FaInstagram, FaYoutube, FaXTwitter, FaTiktok, FaLinkedinIn } from 'react-icons/fa6';
import '../styles/Landing.css';

const Intro = () => {
  const navigate = useNavigate();

  const handleAuthNavigation = (isLoginParam) => {
    navigate('/auth', { state: { isLogin: isLoginParam } });
  };

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.16 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-container" id="top">
      <div className="landing-nav-shell">
        <nav className="landing-nav">
          <div className="nav-logo" onClick={() => navigate('/')}>
            <img src="/logo.png" alt="Lumi" className="nav-logo-image" />
            <span className="nav-logo-text">Lumi</span>
          </div>

          <div className="nav-center-links" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#results">Results</a>
            <a href="#educators">Educators</a>
            <a href="#footer">Contact</a>
          </div>

          <div className="nav-auth-actions">
            <button className="nav-login-btn" onClick={() => handleAuthNavigation(true)}>
              Login
            </button>
            <button className="nav-signup-btn" onClick={() => handleAuthNavigation(false)}>
              Sign up
            </button>
          </div>
        </nav>
      </div>

      <main className="landing-main">
        <section className="landing-band hero-band reveal-on-scroll">
          <div className="section-shell hero-shell">
            <div className="hero-grid">
              <div className="hero-copy">
                <span className="hero-eyebrow">Focused learning for stronger exam performance</span>
                <h1 className="hero-title">
                  Learn with structure, clarity, and progress you can actually feel.
                </h1>
                <p className="hero-subtitle">
                  Lumi helps students prepare with guided lessons, adaptive practice, and simple
                  progress tracking in one professional learning experience.
                </p>

                <div className="hero-actions">
                  <button className="pill-btn pill-btn-primary" onClick={() => handleAuthNavigation(false)}>
                    Start free
                  </button>
                  <button className="pill-btn pill-btn-outline" onClick={() => handleAuthNavigation(true)}>
                    Log in
                  </button>
                </div>

                <div className="hero-stats" aria-label="Key platform highlights">
                  <div className="hero-stat">
                    <strong>10M+</strong>
                    <span>Learners supported</span>
                  </div>
                  <div className="hero-stat">
                    <strong>4.8/5</strong>
                    <span>Average learner rating</span>
                  </div>
                  <div className="hero-stat">
                    <strong>92%</strong>
                    <span>Report stronger topic clarity</span>
                  </div>
                </div>
              </div>

              <aside className="hero-panel" aria-label="Why choose Lumi">
                <div className="hero-panel-top">
                  <span className="panel-kicker">Why students keep coming back</span>
                  <h2>Built to make daily learning feel lighter and more effective.</h2>
                </div>

                <div className="hero-panel-list">
                  <div className="panel-feature">
                    <div className="panel-icon">
                      <HiOutlineAcademicCap />
                    </div>
                    <div>
                      <h3>Guided understanding</h3>
                      <p>Break difficult topics into clear learning steps before revision pressure starts to build.</p>
                    </div>
                  </div>

                  <div className="panel-feature">
                    <div className="panel-icon">
                      <HiOutlineChartBar />
                    </div>
                    <div>
                      <h3>Visible growth</h3>
                      <p>Track effort, accuracy, and momentum with progress views that are easy to understand.</p>
                    </div>
                  </div>

                  <div className="panel-feature">
                    <div className="panel-icon">
                      <HiOutlineSparkles />
                    </div>
                    <div>
                      <h3>Calm product design</h3>
                      <p>Stay focused in a clean workspace that feels thoughtful, modern, and distraction-free.</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            <div className="logo-row">
              <span>Trusted by learners from</span>
              <div className="logo-chip">Ashesi</div>
              <div className="logo-chip">UG</div>
              <div className="logo-chip">KNUST</div>
              <div className="logo-chip">UCC</div>
            </div>
          </div>
        </section>

        <section id="results" className="landing-band proof-band reveal-on-scroll">
          <div className="section-shell proof-shell">
            <div className="section-intro section-intro-centered">
              <span className="section-label">Trusted outcomes</span>
              <h2>Built for confident learning at scale</h2>
              <p>
                From self-paced revision to school-wide programs, Lumi gives learners the structure,
                consistency, and clarity they need to perform with confidence.
              </p>
            </div>

            <div className="proof-grid">
              <article className="proof-card">
                <strong>4.8/5</strong>
                <span>Average learner satisfaction rating</span>
              </article>
              <article className="proof-card">
                <strong>92%</strong>
                <span>Say guided practice improves topic clarity</span>
              </article>
              <article className="proof-card">
                <strong>24/7</strong>
                <span>Access to lessons, revision, and progress tracking</span>
              </article>
            </div>

            <div className="ratings-row">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
              <img src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
              <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
              <span>Trusted by top schools, tutors, and ambitious learners.</span>
            </div>
          </div>
        </section>

        <section id="features" className="landing-band feature-band reveal-on-scroll">
          <div className="section-shell feature-shell">
            <div className="feature-media-card">
              <img
                src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80"
                alt="Student studying with digital notes"
              />
            </div>
            <div className="feature-content">
              <span className="feature-tag">Concepts</span>
              <h3>Understand difficult topics with clear, visual explanations</h3>
              <p>
                Lumi breaks challenging ideas into simple teaching steps so learners understand what
                they are doing before they start memorizing.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-band feature-band feature-band-alt reveal-on-scroll">
          <div className="section-shell feature-shell feature-shell-reverse">
            <div className="feature-media-card">
              <img
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80"
                alt="Personalized dashboard interface"
              />
            </div>
            <div className="feature-content">
              <span className="feature-tag">Personalized learning</span>
              <h3>Study paths that adapt to each learner</h3>
              <p>
                Smart recommendations help students spend more time on weaker areas and less time
                repeating what they already understand.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-band feature-band reveal-on-scroll">
          <div className="section-shell feature-shell">
            <div className="feature-media-card">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80"
                alt="Guided lesson on laptop"
              />
            </div>
            <div className="feature-content">
              <span className="feature-tag">Guided lessons</span>
              <h3>Step-by-step practice with instant feedback</h3>
              <p>
                Curated questions and helpful explanations make it easier for learners to build
                confidence one session at a time.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-band dark-band reveal-on-scroll">
          <div className="section-shell dark-shell">
            <div className="dark-content">
              <span className="section-label section-label-dark">Teacher visibility</span>
              <h3>Everything students need, with the oversight educators expect</h3>
              <p>
                Assign practice, monitor performance trends, and guide learners with a platform that
                stays organized, focused, and easy to use.
              </p>
              <button className="pill-btn pill-btn-primary" onClick={() => navigate('/dashboard')}>
                Explore dashboard <HiArrowRight />
              </button>
            </div>
            <div className="dark-preview-card">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                alt="Product preview on tablet"
              />
            </div>
          </div>
        </section>

        <section className="landing-band feature-band feature-band-soft reveal-on-scroll">
          <div className="section-shell feature-shell feature-shell-reverse">
            <div className="feature-media-card icon-cluster">
              <div className="icon-pill"><HiOutlineSparkles /></div>
              <div className="icon-pill"><HiOutlineChartBar /></div>
              <div className="icon-pill"><HiOutlineAcademicCap /></div>
            </div>
            <div className="feature-content">
              <span className="feature-tag">Stay motivated</span>
              <h3>Motivation built into sustainable daily study habits</h3>
              <p>
                Gentle reminders, visible streaks, and clear progress snapshots keep learners moving
                forward without creating unnecessary pressure.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-band feature-band reveal-on-scroll">
          <div className="section-shell feature-shell">
            <div className="feature-media-card">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="Students learning together"
              />
            </div>
            <div className="feature-content">
              <span className="feature-tag">Better outcomes</span>
              <h3>Stronger performance through focused practice</h3>
              <p>
                Schools using Lumi report faster topic mastery, better exam confidence, and more
                consistent retention over time.
              </p>
            </div>
          </div>
        </section>

        <section id="educators" className="landing-band educators-band reveal-on-scroll">
          <div className="section-shell educators-shell">
            <div className="experts-copy">
              <span className="section-label">Built with educators</span>
              <h3>Designed with teachers and learning scientists</h3>
              <p>
                Every study flow is shaped by classroom feedback, evidence-based learning methods,
                and a commitment to clarity over clutter.
              </p>
            </div>

            <div className="experts-points">
              <article className="expert-point">
                <strong>Evidence-based</strong>
                <span>Practice and feedback built around real learning behaviors.</span>
              </article>
              <article className="expert-point">
                <strong>Classroom-ready</strong>
                <span>Simple enough for learners, structured enough for teachers.</span>
              </article>
              <article className="expert-point">
                <strong>Progress-focused</strong>
                <span>Clear visibility into performance, effort, and improvement.</span>
              </article>
            </div>

            <div className="experts-actions">
              <button className="pill-btn pill-btn-outline" onClick={() => handleAuthNavigation(false)}>
                Create an account
              </button>
            </div>
          </div>
        </section>

        <section className="landing-band final-band reveal-on-scroll">
          <div className="section-shell final-shell">
            <div className="final-cta-copy">
              <span className="section-label section-label-dark">Ready to begin?</span>
              <h2>Discover a smarter, calmer way to prepare for exams</h2>
              <p>
                Join learners building mastery with structured lessons, adaptive support, and
                progress you can actually trust.
              </p>

              <div className="hero-actions final-cta-actions">
                <button className="pill-btn pill-btn-primary" onClick={() => handleAuthNavigation(false)}>
                  Start free
                </button>
                <button className="pill-btn pill-btn-outline-light" onClick={() => handleAuthNavigation(true)}>
                  Log in
                </button>
              </div>
            </div>

            <img
              className="final-cta-image"
              src="/final-cta-students-dark-v2.png"
              alt="Diverse learners celebrating together"
            />
          </div>
        </section>

        <footer id="footer" className="landing-footer">
          <div className="footer-inner">
            <div className="footer-layout">
              <div className="footer-brand-block">
                <h3>Lumi</h3>

                <div className="footer-socials" aria-label="Social links">
                  <a href="#0" aria-label="Instagram"><FaInstagram /></a>
                  <a href="#0" aria-label="YouTube"><FaYoutube /></a>
                  <a href="#0" aria-label="X"><FaXTwitter /></a>
                  <a href="#0" aria-label="TikTok"><FaTiktok /></a>
                  <a href="#0" aria-label="LinkedIn"><FaLinkedinIn /></a>
                </div>
              </div>

              <div className="footer-links-wrap">
                <div className="footer-link-col">
                  <span className="footer-heading">Product</span>
                  <a href="#features">Features</a>
                  <a href="#results">Results</a>
                  <a href="#educators">For educators</a>
                </div>
                <div className="footer-link-col">
                  <span className="footer-heading">Resources</span>
                  <a href="#0">Pricing</a>
                  <a href="#0">Learning center</a>
                  <a href="#0">Support</a>
                </div>
                <div className="footer-link-col">
                  <span className="footer-heading">Company</span>
                  <a href="#0">About</a>
                  <a href="#0">Privacy policy</a>
                  <a href="#0">Terms of service</a>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p>Copyright 2026 Lumi. Built for clear, confident learning.</p>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Intro;
