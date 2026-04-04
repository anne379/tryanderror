import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HiAcademicCap, HiChartBar, HiCheckCircle, HiClock } from 'react-icons/hi';

function AuthShell({ badge, title, subtitle, children, screenClassName = '' }) {
  const navigate = useNavigate();

  return (
    <div className={`examprep-container auth-screen ${screenClassName}`.trim()}>
      <div className="background-overlay"></div>

      <div className="auth-page-frame">
        <header className="auth-topbar">
          <button type="button" className="auth-brand" onClick={() => navigate('/')}>
            <img src="/logo.png" alt="Lumi logo" className="auth-brand-logo" />
            <span>Lumi</span>
          </button>
        </header>

        <main className="auth-stage">
          <section className="auth-panel-column">
            <div className="auth-panel-inner">
              <span className="auth-badge">{badge}</span>

              <div className="auth-heading">
                <h1 className="title">{title}</h1>
                <p className="subtitle auth-subtitle">{subtitle}</p>
              </div>

              {children}
            </div>
          </section>

          <aside className="auth-showcase" aria-label="Lumi preview">
            <div className="auth-showcase-surface">
              <div className="auth-showcase-copy">
                <span className="auth-showcase-label">Focused study workspace</span>
                <h2>Revision that feels calm, clear, and organized.</h2>
                <p>
                  Practice by subject, prepare with mock exams, and track improvement in one clean
                  learning flow.
                </p>
              </div>

              <div className="auth-device-wrap">
                <div className="auth-device-frame">
                  <div className="auth-device-shell">
                    <div className="auth-device-sidebar">
                      <span className="auth-device-sidebar-title">Workspace</span>
                      <span className="auth-device-sidebar-item is-active">Home</span>
                      <span className="auth-device-sidebar-item">Subjects</span>
                      <span className="auth-device-sidebar-item">Mock exams</span>
                      <span className="auth-device-sidebar-item">Progress</span>
                    </div>

                    <div className="auth-device-main">
                      <div className="auth-device-main-copy">
                        <h3>Hello, Michelle</h3>
                        <p>Continue where you left off today.</p>
                      </div>

                      <div className="auth-device-card-grid">
                        <article className="auth-preview-card is-warm">
                          <HiAcademicCap />
                          <strong>Past Questions</strong>
                          <span>Continue your Biology drill from yesterday.</span>
                        </article>

                        <article className="auth-preview-card is-green">
                          <HiChartBar />
                          <strong>Practice Analytics</strong>
                          <span>Accuracy is up 12% this week.</span>
                        </article>

                        <article className="auth-preview-card is-cool">
                          <HiClock />
                          <strong>Mock Review</strong>
                          <span>Timed session ready when you are.</span>
                        </article>
                      </div>

                      <div className="auth-showcase-metrics">
                        <span>
                          <HiCheckCircle />
                          Guided practice
                        </span>
                        <span>
                          <HiCheckCircle />
                          Daily momentum
                        </span>
                        <span>
                          <HiCheckCircle />
                          Clear progress
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

export default AuthShell;
