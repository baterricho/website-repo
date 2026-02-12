import React, { useState } from 'react';

const DEFAULT_VALUES = {
  fullName: '',
  email: '',
  requestType: 'Baptismal certificate',
  message: ''
};

const getEndpoint = (override) => {
  if (override) return override;
  return import.meta?.env?.VITE_REQUEST_FORMS_ENDPOINT || '';
};

const getFormspreeEndpoint = (override) => {
  if (override) return override;
  return import.meta?.env?.VITE_FORMSPREE_ENDPOINT || '';
};

const getGetformEndpoint = (override) => {
  if (override) return override;
  return import.meta?.env?.VITE_GETFORM_ENDPOINT || '';
};

const getEmailJsConfig = (override = {}) => ({
  endpoint: override.endpoint || import.meta?.env?.VITE_EMAILJS_ENDPOINT || 'https://api.emailjs.com/api/v1.0/email/send',
  serviceId: override.serviceId || import.meta?.env?.VITE_EMAILJS_SERVICE_ID || '',
  templateId: override.templateId || import.meta?.env?.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: override.publicKey || import.meta?.env?.VITE_EMAILJS_PUBLIC_KEY || '',
  accessToken: override.accessToken || import.meta?.env?.VITE_EMAILJS_ACCESS_TOKEN || ''
});

const getEmailTarget = (override) => {
  if (override) return override;
  return import.meta?.env?.VITE_REQUEST_FORMS_EMAIL || 'records@parish.example';
};

const buildMailto = (email, payload) => {
  const subject = `Record request: ${payload.requestType}`;
  const body = [
    `Full name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Request type: ${payload.requestType}`,
    '',
    payload.message || ''
  ]
    .filter(Boolean)
    .join('\n');

  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const toFormData = (payload) => {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    formData.append(key, String(value));
  });
  return formData;
};

const readResponseError = async (response) => {
  try {
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await response.json();
      if (data?.errors?.length) {
        return data.errors.map((error) => error.message).join(', ');
      }
      return data?.error || data?.message || '';
    }
    return await response.text();
  } catch (error) {
    return '';
  }
};

const RequestForm = ({
  className,
  titleId,
  source = 'user-site',
  endpoint,
  provider,
  formspreeEndpoint,
  getformEndpoint,
  emailJsConfig,
  emailTarget,
  onSuccess
}) => {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const submitEndpoint = getEndpoint(endpoint);
  const formspreeUrl = getFormspreeEndpoint(formspreeEndpoint);
  const getformUrl = getGetformEndpoint(getformEndpoint);
  const emailJs = getEmailJsConfig(emailJsConfig);
  const mailTarget = getEmailTarget(emailTarget);
  const envProvider = import.meta?.env?.VITE_REQUEST_FORMS_PROVIDER || '';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle') {
      setStatus('idle');
    }
    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus('submitting');
    setError('');

    const payload = {
      ...values,
      source,
      pageUrl: typeof window !== 'undefined' ? window.location.href : '',
      submittedAt: new Date().toISOString()
    };

    try {
      const explicitProvider = provider || envProvider;
      let resolvedProvider = explicitProvider;

      if (!resolvedProvider || resolvedProvider === 'auto') {
        if (submitEndpoint) {
          resolvedProvider = 'endpoint';
        } else if (formspreeUrl) {
          resolvedProvider = 'formspree';
        } else if (getformUrl) {
          resolvedProvider = 'getform';
        } else if (emailJs.serviceId && emailJs.templateId && emailJs.publicKey) {
          resolvedProvider = 'emailjs';
        } else {
          resolvedProvider = 'mailto';
        }
      }

      if (resolvedProvider === 'endpoint') {
        if (!submitEndpoint) {
          throw new Error('Missing VITE_REQUEST_FORMS_ENDPOINT.');
        }
        const response = await fetch(submitEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const message = await readResponseError(response);
          throw new Error(message || 'Submission failed.');
        }
      } else if (resolvedProvider === 'formspree') {
        if (!formspreeUrl) {
          throw new Error('Missing VITE_FORMSPREE_ENDPOINT.');
        }
        const response = await fetch(formspreeUrl, {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: toFormData(payload)
        });

        if (!response.ok) {
          const message = await readResponseError(response);
          throw new Error(message || 'Submission failed.');
        }
      } else if (resolvedProvider === 'getform') {
        if (!getformUrl) {
          throw new Error('Missing VITE_GETFORM_ENDPOINT.');
        }
        const response = await fetch(getformUrl, {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: toFormData(payload)
        });

        if (!response.ok) {
          const message = await readResponseError(response);
          throw new Error(message || 'Submission failed.');
        }
      } else if (resolvedProvider === 'emailjs') {
        if (!emailJs.serviceId || !emailJs.templateId || !emailJs.publicKey) {
          throw new Error('Missing EmailJS config (service, template, public key).');
        }
        const emailJsPayload = {
          service_id: emailJs.serviceId,
          template_id: emailJs.templateId,
          user_id: emailJs.publicKey,
          template_params: payload
        };
        if (emailJs.accessToken) {
          emailJsPayload.accessToken = emailJs.accessToken;
        }
        const response = await fetch(emailJs.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(emailJsPayload)
        });

        if (!response.ok) {
          const message = await readResponseError(response);
          throw new Error(message || 'Submission failed.');
        }
      } else {
        const mailto = buildMailto(mailTarget, values);
        if (typeof window !== 'undefined') {
          window.location.href = mailto;
        }
      }

      setStatus('success');
      setValues(DEFAULT_VALUES);
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
    } catch (submitError) {
      setStatus('error');
      setError(submitError?.message || 'Submission failed. Please try again.');
    }
  };

  return (
    <form className={className} onSubmit={handleSubmit}>
      <div className="user-form-header">
        <h3 id={titleId}>Start a request</h3>
        <p>Share the family name or sacrament and I will guide the next steps.</p>
      </div>
      <div className="input-group">
        <label htmlFor={`${titleId || 'request'}-full-name`}>Full name</label>
        <input
          id={`${titleId || 'request'}-full-name`}
          name="fullName"
          type="text"
          placeholder="Enter your full name"
          value={values.fullName}
          onChange={handleChange}
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor={`${titleId || 'request'}-email`}>Email address</label>
        <input
          id={`${titleId || 'request'}-email`}
          name="email"
          type="email"
          placeholder="name@email.com"
          value={values.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor={`${titleId || 'request'}-type`}>Request type</label>
        <select
          id={`${titleId || 'request'}-type`}
          name="requestType"
          value={values.requestType}
          onChange={handleChange}
        >
          <option>Baptismal certificate</option>
          <option>Marriage documentation</option>
          <option>Family timeline search</option>
          <option>General inquiry</option>
        </select>
      </div>
      <div className="input-group">
        <label htmlFor={`${titleId || 'request'}-message`}>Message</label>
        <textarea
          id={`${titleId || 'request'}-message`}
          name="message"
          rows="4"
          placeholder="Add key dates or names to help us locate records."
          value={values.message}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="btn user-btn primary full" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : 'Send request'}
      </button>
      {status === 'success' && (
        <div className="form-status success" role="status">
          Request received. I will respond within two business days.
        </div>
      )}
      {status === 'error' && (
        <div className="form-status error" role="alert">
          {error || 'Submission failed. Please try again.'}
        </div>
      )}
    </form>
  );
};

export default RequestForm;
