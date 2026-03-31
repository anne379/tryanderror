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
    <div className="landing-container">
      <div className="landing-nav-shell">
        <nav className="landing-nav">
          <div className="nav-logo" onClick={() => navigate('/')}>
            <img src="/lumi-logo.png" alt="Lumi" className="nav-logo-image" />
            <span className="nav-logo-text">Lumi</span>
          </div>

          <div className="nav-center-links" aria-label="Primary">
            <a href="#0">Pricing</a>
            <a href="#0">Docs</a>
            <a href="#0">Blog</a>
            <a href="#0">Tutorials</a>
            <a href="#0">Deploy</a>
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
        <section className="hero-section reveal-on-scroll">
          <h1 className="hero-title">Learn by doing, not by guessing.</h1>
          <p className="hero-subtitle">
            Lumi helps learners practice with confidence using guided lessons, adaptive recommendations, and progress insights that actually make sense.
          </p>
          <div className="hero-actions">
            <button className="pill-btn pill-btn-primary" onClick={() => handleAuthNavigation(false)}>
              Start free
            </button>
            <button className="pill-btn pill-btn-outline" onClick={() => handleAuthNavigation(true)}>
              Log in
            </button>
          </div>
          <div className="logo-row">
            <span>Schools using Lumi</span>
            <div className="logo-chip">Ashesi</div>
            <div className="logo-chip">UG</div>
            <div className="logo-chip">KNUST</div>
            <div className="logo-chip">UCC</div>
          </div>
        </section>

        <section className="proof-section reveal-on-scroll">
          <h2>Join over 10 million learners worldwide</h2>
          <p>4.8/5 average experience rating from students and educators</p>
          <div className="ratings-row">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
            <img src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&q=80" alt="Learner avatar" />
            <span>Trusted by top schools and private tutors.</span>
          </div>
        </section>

        <section className="feature-block reveal-on-scroll">
          <div className="feature-media-card">
            <img
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80"
              alt="Student studying with digital notes"
            />
          </div>
          <div className="feature-content">
            <span className="feature-tag">Concepts</span>
            <h3>Understand difficult concepts with visual explanations</h3>
            <p>
              From chemistry equations to literature analysis, Lumi breaks topics into clear steps and examples so learners understand before memorizing.
            </p>
          </div>
        </section>

        <section className="feature-block reverse reveal-on-scroll soft-gray">
          <div className="feature-media-card">
            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80"
              alt="Personalized dashboard interface"
            />
          </div>
          <div className="feature-content">
            <span className="feature-tag">Personalized Learning</span>
            <h3>Study paths that adapt to each learner</h3>
            <p>
              Smart recommendations focus on weak areas first, helping learners spend time where it matters and improve faster.
            </p>
          </div>
        </section>

        <section className="feature-block reveal-on-scroll">
          <div className="feature-media-card">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80"
              alt="Guided lesson on laptop"
            />
          </div>
          <div className="feature-content">
            <span className="feature-tag">Guided Lessons</span>
            <h3>Step-by-step lessons with instant feedback</h3>
            <p>
              Practice actively with curated questions and explanations that help learners build confidence one lesson at a time.
            </p>
          </div>
        </section>

        <section className="dark-feature reveal-on-scroll">
          <div className="dark-content">
            <h3>Everything your students need in one calm workspace</h3>
            <p>
              Assign work, monitor performance, and guide learners with an interface that feels focused and distraction-free.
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
        </section>

        <section className="feature-block reverse reveal-on-scroll">
          <div className="feature-media-card icon-cluster">
            <div className="icon-pill"><HiOutlineSparkles /></div>
            <div className="icon-pill"><HiOutlineChartBar /></div>
            <div className="icon-pill"><HiOutlineAcademicCap /></div>
          </div>
          <div className="feature-content">
            <span className="feature-tag">Stay Motivated</span>
            <h3>Motivation built into daily study habits</h3>
            <p>
              Gentle nudges, visible streaks, and clear progress snapshots keep learners focused without overwhelming them.
            </p>
          </div>
        </section>

        <section className="feature-block reveal-on-scroll soft-gray">
          <div className="feature-media-card">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
              alt="Students learning together"
            />
          </div>
          <div className="feature-content">
            <span className="feature-tag">More Effective</span>
            <h3>Better outcomes with focused practice</h3>
            <p>
              Schools using Lumi report faster topic mastery, stronger exam confidence, and better retention over time.
            </p>
          </div>
        </section>

        <section className="experts-section reveal-on-scroll">
          <h3>Designed with teachers and learning scientists</h3>
          <p>Built from evidence-based methods and classroom feedback.</p>

          <button className="pill-btn pill-btn-outline" onClick={() => handleAuthNavigation(false)}>
            Start now
          </button>
        </section>

        <section className="final-cta reveal-on-scroll">
          <h2>Discover a smarter, calmer way to learn</h2>
          <p>Join millions of learners building mastery with Lumi.</p>
         
          <img
            className="final-cta-image"
            src="/final-cta-students-dark-v2.png"
            alt="Diverse learners celebrating together"
          />
        </section>

        <footer className="landing-footer">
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
                  <a href="#0">Product</a>
                  <a href="#0">Pricing</a>
                  <a href="#0">API</a>
                </div>
                <div className="footer-link-col">
                  <a href="#0">Join Us</a>
                  <a href="#0">Education Program</a>
                  <a href="#0">Learning Center</a>
                </div>
                <div className="footer-link-col">
                  <a href="#0">Media kit</a>
                  <a href="#0">Terms of Service</a>
                  <a href="#0">Privacy Policy</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Intro;