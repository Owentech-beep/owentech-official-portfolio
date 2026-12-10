import { useState } from 'react'
import type { FormEvent } from 'react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { CONTACT, PROFILE } from '@/data/portfolio'

/**
 * The contact form in the dark Contact section. It posts { name, email, message } as JSON to FormSubmit
 * (CONTACT.endpoint), which emails it on. "_honey" is FormSubmit's hidden honeypot: people never fill it, bots do,
 * and FormSubmit drops any message that has it.
 */

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = {
      ...Object.fromEntries(new FormData(form)),
      _subject: CONTACT.subject,
      _template: 'table',
      _captcha: 'false'
    }

    setStatus('sending')
    try {
      const response = await fetch(CONTACT.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
      const result: { success?: string | boolean } = await response.json()
      if (!response.ok || String(result.success) !== 'true') throw new Error('FormSubmit did not accept the message')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <form className='cf-form' onSubmit={handleSubmit} aria-describedby='cf-status'>
      <style>{FORM_CSS}</style>

      <div className='cf-row'>
        <label className='cf-field'>
          <span className='cf-label'>Your name</span>
          <input name='name' type='text' autoComplete='name' required maxLength={100} disabled={sending} />
        </label>
        <label className='cf-field'>
          <span className='cf-label'>Email</span>
          <input name='email' type='email' autoComplete='email' required maxLength={200} disabled={sending} />
        </label>
      </div>

      <label className='cf-field'>
        <span className='cf-label'>Message</span>
        <textarea name='message' rows={5} required minLength={10} maxLength={5000} disabled={sending} />
      </label>

      {/* Honeypot: hidden from people and screen readers */}
      <label aria-hidden className='cf-trap'>
        Company
        <input name='_honey' type='text' tabIndex={-1} autoComplete='off' />
      </label>

      <div className='cf-actions'>
        <InkButton type='submit' label={sending ? 'Sending…' : 'Send message'} disabled={sending} />
        <p id='cf-status' role='status' aria-live='polite' className='cf-status'>
          {status === 'sent' && 'Thanks, your message is on its way. I will get back to you soon.'}
          {status === 'error' && (
            <>
              Something went wrong sending that. Please email me at{' '}
              <a href={`mailto:${PROFILE.email}`} className='ea-link'>
                {PROFILE.email}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  )
}

const FORM_CSS = `
.cf-form {
  display: grid;
  gap: 28px;
}

.cf-row {
  display: grid;
  gap: 28px;
}

@media (min-width: 640px) {
  .cf-row { grid-template-columns: 1fr 1fr; }
}

.cf-field {
  display: grid;
  gap: 10px;
}

.cf-label {
  color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.cf-field input,
.cf-field textarea {
  width: 100%;
  padding: 10px 0;
  border: 0;
  border-bottom: 1px solid rgb(246 244 240 / 0.3);
  border-radius: 0;
  background: transparent;
  color: var(--color-ea-page);
  font: inherit;
  font-size: 18px;
  font-weight: 300;
  transition: border-color 0.3s ease;
}

.cf-field textarea {
  resize: vertical;
  min-height: 120px;
}

.cf-field input:focus,
.cf-field textarea:focus {
  outline: none;
  border-bottom-color: var(--color-ea-accent);
}

.cf-field input:focus-visible,
.cf-field textarea:focus-visible {
  box-shadow: 0 1px 0 0 var(--color-ea-accent);
}

.cf-field input:disabled,
.cf-field textarea:disabled {
  opacity: 0.6;
}

.cf-trap {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.cf-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.cf-status {
  max-width: 40ch;
  color: color-mix(in oklab, var(--color-ea-page) 80%, transparent);
  font-size: 15px;
  line-height: 1.5;
}
`
