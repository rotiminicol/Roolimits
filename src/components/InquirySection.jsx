import React, { useState } from 'react';
import {
  INQUIRY_BUDGETS,
  INQUIRY_DELIVERY,
  INQUIRY_SERVICES,
  INQUIRY_SOURCES,
} from '../data/siteData';
import { GetStartedDivider } from './SvgAssets';

export function InquirySection() {
  const [services, setServices] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [details, setDetails] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [delivery, setDelivery] = useState('');
  const [source, setSource] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const toggleItem = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setStatusMsg('Please fill in your project details, name, and email.');
      return;
    }
    setStatusMsg('Thank you! Sofia and the Merge team received your brief and will reply shortly.');
  };

  return (
    <section id="get-started" className="inquiry-section">
      <div className="inquiry-divider">
        <GetStartedDivider className="inquiry-divider__svg" />
        <span className="inquiry-divider__label">Get Started!</span>
      </div>

      <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
        {/* Row 1: Services & Budget */}
        <p className="inquiry-label">Tell Sofia What You Need</p>
        <div className="inquiry-check-list" role="group" aria-label="Our Services">
          {INQUIRY_SERVICES.map((item) => {
            const checked = services.includes(item);
            return (
              <label
                key={item}
                className={`inquiry-check-item ${checked ? 'inquiry-check-item--checked' : ''}`}
              >
                <input
                  type="checkbox"
                  className="inquiry-checkbox"
                  checked={checked}
                  onChange={() => toggleItem(services, setServices, item)}
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>

        <p className="inquiry-label">For How Much?</p>
        <div className="inquiry-check-list" role="group" aria-label="Budget">
          {INQUIRY_BUDGETS.map((item) => {
            const checked = budgets.includes(item);
            return (
              <label
                key={item}
                className={`inquiry-check-item ${checked ? 'inquiry-check-item--checked' : ''}`}
              >
                <input
                  type="checkbox"
                  className="inquiry-checkbox"
                  checked={checked}
                  onChange={() => toggleItem(budgets, setBudgets, item)}
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>

        {/* Row 2: Project Details */}
        <p className="inquiry-label">Project Details</p>
        <div className="inquiry-textarea-wrap">
          <textarea
            className="inquiry-underline-field"
            rows={2}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            aria-label="Project Details"
            required
          />
        </div>

        {/* Row 3: Your Details */}
        <p className="inquiry-label">Your Details</p>
        <div className="inquiry-details-row">
          <input
            type="text"
            className="inquiry-underline-field"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            className="inquiry-underline-field"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            className="inquiry-underline-field"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>

        {/* Row 4: Delivery Date & Source */}
        <p className="inquiry-label">Delivery Date</p>
        <div className="inquiry-check-list" role="radiogroup" aria-label="Delivery Date">
          {INQUIRY_DELIVERY.map((item) => {
            const checked = delivery === item;
            return (
              <label
                key={item}
                className={`inquiry-check-item ${checked ? 'inquiry-check-item--checked' : ''}`}
              >
                <input
                  type="radio"
                  name="deliveryDate"
                  className="inquiry-radio"
                  checked={checked}
                  onChange={() => setDelivery(item)}
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>

        <p className="inquiry-label">Where Did You Hear From Us?</p>
        <div className="inquiry-check-list" role="radiogroup" aria-label="Where Did You Hear From Us?">
          {INQUIRY_SOURCES.map((item) => {
            const checked = source === item;
            return (
              <label
                key={item}
                className={`inquiry-check-item ${checked ? 'inquiry-check-item--checked' : ''}`}
              >
                <input
                  type="radio"
                  name="referralSource"
                  className="inquiry-radio"
                  checked={checked}
                  onChange={() => setSource(item)}
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>

        <div className="inquiry-submit-wrap">
          <button type="submit" className="inquiry-submit-btn">
            Let&apos;s Do It
          </button>
        </div>

        {statusMsg && <p className="inquiry-status">{statusMsg}</p>}
      </form>
    </section>
  );
}
