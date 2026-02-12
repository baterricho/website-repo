import React from 'react';
import RequestForm from '../components/RequestForm';
import { USER_SITE_PROFILE } from './UserWebsiteContent';

const RequestFormPage = ({ onBack }) => (
  <div className="page page-shell user-site-page user-site-standalone request-form-page">
    <div className="main-content user-site-content">
      <section className="user-section request-form-intro">
        <div className="user-section-header">
          <div>
            <div className="user-section-kicker">Request forms</div>
            <h2>Start a parish record request.</h2>
          </div>
          <p>
            {USER_SITE_PROFILE.statement}
          </p>
        </div>
        <div className="request-form-actions">
          <button type="button" className="btn user-btn ghost" onClick={onBack}>
            Back to profile
          </button>
          <a className="btn user-btn primary" href="#request-form">
            Jump to form
          </a>
        </div>
      </section>

      <section className="user-section user-contact" id="request-form">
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
        </div>
        <RequestForm className="user-contact-form" titleId="page-form-title" source="request-form-page" />
      </section>
    </div>
  </div>
);

export default RequestFormPage;
