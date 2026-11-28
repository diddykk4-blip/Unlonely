import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, AlertCircle, RefreshCw, CreditCard, Scale, Mail } from 'lucide-react';
import SEO from '../components/SEO';
import { getBreadcrumbSchema } from '../utils/structuredData';
import './PrivacyPolicy.css'; // Reuses matching clean typography and card styling

const TermsOfService = () => {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "https://unlonely.uk" },
    { name: "Terms of Service", url: "https://unlonely.uk/terms-of-service" }
  ]);

  return (
    <div className="privacy-page animate-fade-in">
      <SEO 
        title="Terms of Service & Cancellation Policy | Unlonely"
        description="Review Unlonely's Terms of Service: booking conditions, 48-hour cancellation policy, payment terms, DBS standards, and limitation of liability."
        pathname="terms-of-service"
        schema={[breadcrumbs]}
      />
      <div className="container">
        <header className="privacy-header">
          <span className="privacy-tag">Legal Terms &amp; Conditions</span>
          <h1 className="privacy-title">Terms of Service</h1>
          <p className="privacy-meta">
            <strong>Last updated:</strong> November 2026 &bull; Effective Date: November 2026
          </p>
        </header>

        <div className="privacy-container">
          <div className="privacy-intro-callout">
            <p>
              Welcome to <strong>Unlonely</strong>. Please read these Terms of Service carefully before booking companionship visits or using our website and services. By submitting a booking request or using our platform, you agree to be bound by these terms.
            </p>
          </div>

          {/* TABLE OF CONTENTS */}
          <nav className="privacy-toc" aria-label="Terms of service sections">
            <h3>Contents</h3>
            <ol>
              <li><a href="#about-service">1. About Our Companionship Service</a></li>
              <li><a href="#bookings-intro">2. Matching &amp; Introductions</a></li>
              <li><a href="#pricing-payment">3. Pricing &amp; Payment Terms</a></li>
              <li><a href="#cancellations-rescheduling">4. Cancellations, Rescheduling &amp; Refunds</a></li>
              <li><a href="#client-responsibilities">5. Client Conduct &amp; Safety</a></li>
              <li><a href="#companion-scope">6. Companion Standards &amp; DBS Checks</a></li>
              <li><a href="#liability">7. Limitation of Liability</a></li>
              <li><a href="#termination">8. Termination &amp; Suspension</a></li>
              <li><a href="#governing-law">9. Governing Law &amp; Jurisdiction</a></li>
              <li><a href="#contact-details">10. Contact Information</a></li>
            </ol>
          </nav>

          {/* 1. About Our Companionship Service */}
          <section className="privacy-section" id="#about-service">
            <h2>1. About Our Companionship Service</h2>
            <p>
              Unlonely is operated by <strong>Unlonely Ltd</strong> (Registered Office: 20 Belsham Street, Hackney, London, E9 6NG). We provide social companionship, friendly conversation, accompaniment on local outings, and non-clinical support.
            </p>
            <div className="privacy-highlight-box">
              <h4>Important Service Boundary (Non-Medical Notice)</h4>
              <p>
                Unlonely is <strong>not</strong> a medical agency, nursing practice, domiciliary personal care agency, or emergency response service. Our companions do not administer medication, assist with intimate personal care (bathing, dressing, toileting), conduct clinical checks, or provide professional medical/therapeutic advice.
              </p>
              <p style={{ marginBottom: 0 }}>
                If you or the recipient require clinical or emergency assistance, you must contact emergency services (999/111) or registered NHS/social care providers.
              </p>
            </div>
          </section>

          {/* 2. Matching & Introductions */}
          <section className="privacy-section" id="#bookings-intro">
            <h2>2. Matching &amp; Introductions</h2>
            <p>
              When you submit a request through our Find a Companion or Post-Op Recovery forms, our team reviews your interests, location, and requirements to match you with a vetted companion in your area.
            </p>
            <ul>
              <li><strong>Initial Consultation:</strong> An introductory conversation or meeting is arranged to ensure both parties feel comfortable and aligned.</li>
              <li><strong>No Obligation:</strong> You are under no obligation to proceed with regular visits until you have met or spoken with your companion and approved the match.</li>
              <li><strong>Companion Availability:</strong> While we endeavour to accommodate your scheduling preferences, visit times depend on companion availability in your area.</li>
            </ul>
          </section>

          {/* 3. Pricing & Payment Terms */}
          <section className="privacy-section" id="#pricing-payment">
            <h2>3. Pricing &amp; Payment Terms</h2>
            <p>
              We believe in complete transparency with no hidden costs or locked-in contracts:
            </p>
            <ul>
              <li><strong>No Long-Term Contracts:</strong> There are no minimum contract periods or long-term tie-ins. You book companionship for the period and frequency that works for you.</li>
              <li><strong>Rates:</strong> Rates for visits and phone companionship are clearly quoted and agreed upon prior to commencing sessions.</li>
              <li><strong>Payment Schedule:</strong> Invoices or payment receipts are issued digitally. Payments are collected securely via approved electronic payment methods (direct debit or card processing).</li>
              <li><strong>Direct Payments Prohibited:</strong> Clients must never pay companions directly in cash or personal bank transfer. All payments must be processed transparently through Unlonely.</li>
              <li><strong>Outing Expenses:</strong> If a visit involves public outings (such as a café visit, transport, or admission tickets), the client is responsible for their own direct refreshments/ticket costs unless otherwise agreed.</li>
            </ul>
          </section>

          {/* 4. Cancellations, Rescheduling & Refunds */}
          <section className="privacy-section" id="#cancellations-rescheduling">
            <h2>4. Cancellations, Rescheduling &amp; Refunds</h2>
            <p>
              We understand that personal circumstances, family plans, and health recovery schedules change.
            </p>
            <div className="privacy-highlight-box">
              <h4>Cancellation Notice Policy</h4>
              <ul>
                <li><strong>Advance Cancellation (48+ Hours Notice):</strong> If you notify us at least 48 hours prior to a scheduled visit, you may reschedule or cancel the session free of charge with zero penalty or receive a full credit/refund.</li>
                <li><strong>Short-Notice Cancellation (Less than 48 Hours):</strong> Cancellations made with less than 48 hours notice may be charged up to the full session fee to compensate the companion who reserved their time.</li>
                <li><strong>Hospitalization or Medical Emergencies:</strong> In the event of an unforeseen hospital admission or sudden medical emergency, please inform us as soon as practicable; cancellation fees will be waived upon notification.</li>
                <li><strong>Cancellations by Unlonely:</strong> In the rare event that a companion is unwell or unavailable, we will promptly notify you, arrange a trusted replacement companion if desired, or reschedule with zero fee.</li>
              </ul>
            </div>
          </section>

          {/* 5. Client Conduct & Safety */}
          <section className="privacy-section" id="#client-responsibilities">
            <h2>5. Client Conduct &amp; Safety</h2>
            <p>
              To maintain a safe, welcoming, and respectful environment for everyone:
            </p>
            <ul>
              <li><strong>Safe Environment:</strong> Clients agree to provide a safe, respectful, and hazard-free environment during in-home companion visits.</li>
              <li><strong>Zero Tolerance for Abuse:</strong> We maintain a strict zero-tolerance policy against physical, verbal, racial, sexual, or discriminatory abuse directed toward companions, staff, or clients. Breaches will result in immediate service cessation.</li>
              <li><strong>Emergency Contact:</strong> Clients must maintain an active emergency contact name and phone number on file with Unlonely at all times.</li>
            </ul>
          </section>

          {/* 6. Companion Standards & DBS Checks */}
          <section className="privacy-section" id="#companion-scope">
            <h2>6. Companion Standards &amp; DBS Checks</h2>
            <p>
              Your peace of mind and trust are paramount:
            </p>
            <ul>
              <li><strong>Vetting:</strong> All Unlonely companions undergo identity verification, Enhanced DBS (Disclosure and Barring Service) background checks, and reference verifications before being approved.</li>
              <li><strong>Companionship Focus:</strong> Companions operate strictly within social and practical companionship guidelines and carry appropriate public liability cover.</li>
            </ul>
          </section>

          {/* 7. Limitation of Liability */}
          <section className="privacy-section" id="#liability">
            <h2>7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted under English law:
            </p>
            <ul>
              <li>Unlonely Ltd and its personnel are not liable for any clinical, medical, or diagnostic outcomes, as our service expressly excludes medical treatment and personal nursing care.</li>
              <li>We are not liable for indirect, consequential, or economic losses, or damage to property unless directly caused by proven gross negligence or wilful misconduct.</li>
              <li>Nothing in these terms limits or excludes liability for death or personal injury resulting from negligence, fraud, or fraudulent misrepresentation, or any liability that cannot be excluded under applicable consumer law.</li>
            </ul>
          </section>

          {/* 8. Termination & Suspension */}
          <section className="privacy-section" id="#termination">
            <h2>8. Termination &amp; Suspension</h2>
            <p>
              Either party may discontinue companionship arrangements at any time:
            </p>
            <ul>
              <li>You may stop booking visits at any time with no lock-in contract or exit penalties (subject to the 48-hour cancellation policy for pre-booked visits).</li>
              <li>Unlonely reserves the right to suspend or discontinue services if terms of service are breached, safety standards are compromised, or payments remain overdue.</li>
            </ul>
          </section>

          {/* 9. Governing Law & Jurisdiction */}
          <section className="privacy-section" id="#governing-law">
            <h2>9. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms of Service and any dispute or claim arising out of or in connection with them (including non-contractual disputes or claims) shall be governed by and construed in accordance with the laws of <strong>England and Wales</strong>. The courts of England and Wales shall have exclusive jurisdiction.
            </p>
          </section>

          {/* 10. Contact Information */}
          <section className="privacy-section" id="#contact-details">
            <h2>10. Contact Information &amp; Questions</h2>
            <p>
              If you have any questions regarding these Terms of Service, cancellations, or billing, please contact our support team:
            </p>
            <div className="privacy-contact-card">
              <p><strong>Unlonely Ltd</strong></p>
              <p>Registered Office: 20 Belsham Street, Hackney, London, E9 6NG</p>
              <p>Email: <a href="mailto:support@unlonely.uk">support@unlonely.uk</a></p>
              <p>Telephone: <a href="tel:+442046520388">+44 20 4652 0388</a></p>
              <p>Website: <a href="https://unlonely.uk" target="_blank" rel="noopener noreferrer">https://unlonely.uk</a></p>
            </div>
          </section>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <Link to="/" className="btn btn-primary" style={{ marginRight: '1rem' }}>Return Home</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
