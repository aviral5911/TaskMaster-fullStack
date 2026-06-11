import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import './Landing.css';

function Landing() {
  return (
    <>
      <Navbar />
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">Welcome to TaskMaster</h1>
          <p className="landing-subtitle">
            Your modern, minimal task management solution
          </p>
          <p className="landing-description">
            Stay organized, boost productivity, and achieve your goals with our intuitive task management platform. 
            Simple, clean, and powerful.
          </p>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Simple & Clean</h3>
              <p>Intuitive interface designed for minimal distraction</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast & Responsive</h3>
              <p>Lightning-quick performance on all devices</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure</h3>
              <p>Your tasks and data are protected with authentication</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Stay Focused</h3>
              <p>Organize your goals and track progress effortlessly</p>
            </div>
          </div>

          <div className="cta-section">
            <p className="cta-text">Ready to get started?</p>
            <Link to="/register" className="cta-button">
              Create Your Account
            </Link>
            <p className="login-prompt">
              Already have an account? <Link to="/login" className="login-link">Sign in here</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Landing;
