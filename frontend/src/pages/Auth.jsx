import { Link, useLocation } from "react-router-dom";
import loginIllustration from "../assets/01b_Login_Illustration.svg";
import "./Auth.css";

function Auth() {
  const location = useLocation();
  const isRegister = location.pathname === "/register";

  const handleSubmit = (event) => {
    event.preventDefault();
    // Backend authentication will be connected later.
  };

  return (
    <main className="auth-page">
      {/* Left branding panel */}
      <section className="auth-brand-panel">
        <h1 className="auth-brand-name">ScholarSphere AI</h1>

        <div className="auth-brand-content">
          <h2>
            Your study abroad journey,
            <br />
            organized and guided.
          </h2>

          <p>
            Find scholarships, prepare for exams, draft SOPs and track every
            application in one place.
          </p>
        </div>

        <img
          src={loginIllustration}
          alt="ScholarSphere AI scholarship and study abroad illustration"
          className="auth-illustration"
        />
      </section>

      {/* Right authentication panel */}
      <section className="auth-form-panel">
        <div className="auth-card">
          {/* Login and Register tabs */}
          <div className="auth-tabs">
            <Link
              to="/login"
              className={`auth-tab ${!isRegister ? "active" : ""}`}
            >
              Log in
            </Link>

            <Link
              to="/register"
              className={`auth-tab ${isRegister ? "active" : ""}`}
            >
              Register
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {/* Full name - registration only */}
            {isRegister && (
              <div className="auth-field">
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            {/* Email */}
            <div className="auth-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            {/* Password */}
            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                minLength={8}
                required
              />
            </div>

            <button type="submit" className="auth-submit-button">
              {isRegister ? "Create account" : "Log in"}
            </button>
          </form>

          <div className="auth-switch-text">
            {isRegister ? (
              <>
                Already registered? <Link to="/login">Log in</Link>
              </>
            ) : (
              <>
                Don't have an account? <Link to="/register">Register</Link>
              </>
            )}
          </div>
        </div>

        <p className="auth-disclaimer">
          By continuing you agree AI results are not official decisions.
        </p>
      </section>
    </main>
  );
}

export default Auth;
