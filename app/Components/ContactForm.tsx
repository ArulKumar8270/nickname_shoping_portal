'use client';

import { useCallback, useState } from 'react';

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

type FormErrors = Partial<Record<keyof FormData, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  const clientName = data.clientName.trim();
  if (!clientName) {
    errors.clientName = 'Company name is required.';
  } else if (clientName.length < 2) {
    errors.clientName = 'Company name must be at least 2 characters.';
  } else if (clientName.length > 200) {
    errors.clientName = 'Company name must be 200 characters or fewer.';
  }

  const contactPerson = data.contactPerson.trim();
  if (!contactPerson) {
    errors.contactPerson = 'Contact person is required.';
  } else if (contactPerson.length < 2) {
    errors.contactPerson = 'Name must be at least 2 characters.';
  } else if (contactPerson.length > 120) {
    errors.contactPerson = 'Name must be 120 characters or fewer.';
  }

  const phoneDigits = digitsOnly(data.phone);
  if (!phoneDigits) {
    errors.phone = 'Phone number is required.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number (10–15 digits).';
  }

  const email = data.email.trim();
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.';
  } else if (email.length > 254) {
    errors.email = 'Email is too long.';
  }

  const location = data.location.trim();
  if (!location) {
    errors.location = 'Location is required.';
  } else if (location.length < 2) {
    errors.location = 'Location must be at least 2 characters.';
  } else if (location.length > 200) {
    errors.location = 'Location must be 200 characters or fewer.';
  }

  if (!data.crmDate?.trim()) {
    errors.crmDate = 'Please choose a contact date.';
  } else {
    const d = new Date(data.crmDate + 'T12:00:00');
    if (Number.isNaN(d.getTime())) {
      errors.crmDate = 'Please enter a valid date.';
    }
  }

  if (data.notes.length > 2000) {
    errors.notes = 'Notes must be 2000 characters or fewer.';
  }

  return errors;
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

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormData;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev, [key]: undefined };
      delete next[key];
      return next;
    });
  };

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const name = e.target.name as keyof FormData;
      const fieldErrors = validateForm(formData);
      const msg = fieldErrors[name];
      setErrors((prev) => {
        if (msg) return { ...prev, [name]: msg };
        const next = { ...prev };
        delete next[name];
        return next;
      });
    },
    [formData]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setSubmitStatus({ type: null, message: '' });

    if (Object.keys(validationErrors).length > 0) {
      const order: (keyof FormData)[] = [
        'clientName',
        'contactPerson',
        'phone',
        'email',
        'location',
        'crmDate',
        'notes',
      ];
      const firstKey = order.find((k) => validationErrors[k]);
      if (firstKey) {
        document.getElementById(String(firstKey))?.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const companyCode =
        process.env.NEXT_PUBLIC_CRM_COMPANY_CODE || 'NICKNAMEIN';
      const apiKey = process.env.NEXT_PUBLIC_CRM_API_KEY;

      if (!apiKey) {
        throw new Error(
          'Missing CRM API key. Set NEXT_PUBLIC_CRM_API_KEY in your environment.'
        );
      }

      const payload = {
        clientName: formData.clientName.trim(),
        contactPerson: formData.contactPerson.trim(),
        phone: digitsOnly(formData.phone),
        email: formData.email.trim().toLowerCase(),
        location: formData.location.trim(),
        notes: formData.notes.trim(),
        from: 'Website',
        status: formData.status || 'New',
      };

      const response = await fetch(
        process.env.NEXT_PUBLIC_CRM_API_URL || 'http://localhost:10000/crm/public/create',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-company-code': companyCode,
            'x-api-key': apiKey,
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        const serverMessage =
          result?.Message || result?.message || 'Failed to submit form';
        throw new Error(serverMessage);
      }

      if (!result || result?.Status !== 'Success') {
        const serverMessage =
          result?.Message || result?.message || 'Failed to create CRM lead';
        throw new Error(serverMessage);
      }

      setSubmitStatus({
        type: 'success',
        message:
          result?.Message ||
          'Thank you! Your inquiry has been submitted successfully.',
      });

      // Reset form
      setErrors({});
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
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again or contact us directly.',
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
              onBlur={handleBlur}
              autoComplete="organization"
              maxLength={200}
              placeholder="Enter company name"
              className={errors.clientName ? 'nn-input-invalid' : undefined}
              aria-invalid={errors.clientName ? true : undefined}
              aria-describedby={
                errors.clientName ? 'clientName-error' : undefined
              }
            />
            {errors.clientName && (
              <span id="clientName-error" className="nn-form-error" role="alert">
                {errors.clientName}
              </span>
            )}
          </div>

          <div className="nn-form-group">
            <label htmlFor="contactPerson">Contact Person *</label>
            <input
              type="text"
              id="contactPerson"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="name"
              maxLength={120}
              placeholder="Enter contact person name"
              className={errors.contactPerson ? 'nn-input-invalid' : undefined}
              aria-invalid={errors.contactPerson ? true : undefined}
              aria-describedby={
                errors.contactPerson ? 'contactPerson-error' : undefined
              }
            />
            {errors.contactPerson && (
              <span id="contactPerson-error" className="nn-form-error" role="alert">
                {errors.contactPerson}
              </span>
            )}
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
              onBlur={handleBlur}
              autoComplete="tel"
              inputMode="numeric"
              maxLength={20}
              placeholder="e.g. 9876543210"
              className={errors.phone ? 'nn-input-invalid' : undefined}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={
                errors.phone ? 'phone-error phone-hint' : 'phone-hint'
              }
            />
            {errors.phone ? (
              <span id="phone-error" className="nn-form-error" role="alert">
                {errors.phone}
              </span>
            ) : null}
            <span id="phone-hint" className="nn-form-hint" aria-live="polite">
              10–15 digits; spaces or dashes are OK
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
              onBlur={handleBlur}
              autoComplete="email"
              maxLength={254}
              placeholder="Enter email address"
              className={errors.email ? 'nn-input-invalid' : undefined}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span id="email-error" className="nn-form-error" role="alert">
                {errors.email}
              </span>
            )}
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
              onBlur={handleBlur}
              autoComplete="address-level2"
              maxLength={200}
              placeholder="Enter location"
              className={errors.location ? 'nn-input-invalid' : undefined}
              aria-invalid={errors.location ? true : undefined}
              aria-describedby={
                errors.location ? 'location-error' : undefined
              }
            />
            {errors.location && (
              <span id="location-error" className="nn-form-error" role="alert">
                {errors.location}
              </span>
            )}
          </div>

          <div className="nn-form-group">
            <label htmlFor="crmDate">Contact On *</label>
            <input
              type="date"
              id="crmDate"
              name="crmDate"
              value={formData.crmDate}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.crmDate ? 'nn-input-invalid' : undefined}
              aria-invalid={errors.crmDate ? true : undefined}
              aria-describedby={
                errors.crmDate ? 'crmDate-error' : undefined
              }
            />
            {errors.crmDate && (
              <span id="crmDate-error" className="nn-form-error" role="alert">
                {errors.crmDate}
              </span>
            )}
          </div>
        </div>

        <div className="nn-form-group">
          <label htmlFor="notes">Notes / Message</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={4}
            maxLength={2000}
            placeholder="Enter any additional notes or message"
            className={errors.notes ? 'nn-input-invalid' : undefined}
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={
              errors.notes ? 'notes-error notes-count' : 'notes-count'
            }
          />
          {errors.notes && (
            <span id="notes-error" className="nn-form-error" role="alert">
              {errors.notes}
            </span>
          )}
          <span id="notes-count" className="nn-form-hint" aria-live="polite">
            {formData.notes.length} / 2000
          </span>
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
