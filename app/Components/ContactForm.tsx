'use client';

import { useState } from 'react';

interface FormData {
  crmDate: string;
  clientName: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  status: string;
  notes: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    crmDate: new Date().toISOString().split('T')[0],
    clientName: '',
    contactPerson: '',
    phone: '',
    email: '',
    location: '',
    status: 'New',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      // Get token from environment variable or use default
      const token =
        process.env.NEXT_PUBLIC_CRM_TOKEN ||
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiU2FsZXMiLCJpZCI6MzIsInVzZXJOYW1lIjoiU2FsZXNAMDA2IiwiZW1wbG95ZWVOYW1lIjoiU2FsZXMgUGVyc29uIiwiZW1wbG95ZWVJZCI6NiwiZGVzaWduYXRpb24iOiJTYWxlcyIsImRhdGVPZkpvaW5pbmciOiIyMDI2LTAxLTAxIiwiZGlzY2lwbGluZSI6IlNhbGVzIEVuZ2luZWVyIiwiZW1wbG95ZWVTdGF0dXMiOiJQZXJtYW5lbnQiLCJpYXQiOjE3Njg5MDExNDYsImV4cCI6MTc2ODk4NzU0Nn0.MoCwevKqLAkMU63PAGLg0EC_zlT6UrdnEme0i-k8Euk';

      const payload = {
        ...formData,
        tokensss: token,
      };

      const response = await fetch(
        'https://nicknameinfo.net/timesheet/crm/create',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const result = await response.json();
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your inquiry has been submitted successfully.',
      });

      // Reset form
      setFormData({
        crmDate: new Date().toISOString().split('T')[0],
        clientName: '',
        contactPerson: '',
        phone: '',
        email: '',
        location: '',
        status: 'New',
        notes: '',
      });
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message:
          'Something went wrong. Please try again or contact us directly.',
      });
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="nn-contact-form-container">
      <form 
        onSubmit={handleSubmit} 
        className="nn-contact-form"
        aria-label="Contact form"
        noValidate
      >
        <div className="nn-form-row">
          <div className="nn-form-group">
            <label htmlFor="clientName">Company Name *</label>
            <input
              type="text"
              id="clientName"
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              required
              placeholder="Enter company name"
            />
          </div>

          <div className="nn-form-group">
            <label htmlFor="contactPerson">Contact Person *</label>
            <input
              type="text"
              id="contactPerson"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              required
              placeholder="Enter contact person name"
            />
          </div>
        </div>

        <div className="nn-form-row">
          <div className="nn-form-group">
            <label htmlFor="phone">Phone *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter phone number"
              pattern="[0-9]{10,15}"
              aria-describedby="phone-hint"
            />
            <span id="phone-hint" className="nn-form-hint" aria-live="polite">
              Enter a valid phone number (10-15 digits)
            </span>
          </div>

          <div className="nn-form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter email address"
            />
          </div>
        </div>

        <div className="nn-form-row">
          <div className="nn-form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="Enter location"
            />
          </div>

          <div className="nn-form-group">
            <label htmlFor="crmDate">Contact On *</label>
            <input
              type="date"
              id="crmDate"
              name="crmDate"
              value={formData.crmDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="nn-form-group">
          <label htmlFor="notes">Notes / Message</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Enter any additional notes or message"
          />
        </div>

        {submitStatus.type && (
          <div
            className={`nn-form-status ${
              submitStatus.type === 'success' ? 'success' : 'error'
            }`}
            role="alert"
            aria-live="polite"
            aria-atomic="true"
          >
            {submitStatus.message}
          </div>
        )}

        <button
          type="submit"
          className="nn-contact-submit-btn"
          disabled={isSubmitting}
          aria-label={isSubmitting ? 'Submitting your inquiry' : 'Submit contact form'}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}
