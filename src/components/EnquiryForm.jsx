import { useRef, useState } from 'react'
import { CheckCircle2, Info, Send } from 'lucide-react'
import { serviceOptions } from '../data/content.js'

const emptyForm = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  pickup: '',
  destination: '',
  details: '',
}

const KENYAN_PHONE = /^(?:\+?254|0)(?:7|1)\d{8}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (values.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.'
  const phone = values.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = 'Please enter your phone number.'
  else if (!KENYAN_PHONE.test(phone)) errors.phone = 'Enter a valid Kenyan number, e.g. 0712 345 678.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!values.service) errors.service = 'Please choose the service you need.'
  if (!values.pickup.trim()) errors.pickup = 'Please enter the pickup location.'
  if (!values.destination.trim()) errors.destination = 'Please enter the delivery destination.'
  if (values.details.length > 1000) errors.details = 'Please keep additional details under 1000 characters.'
  return errors
}

const inputClass =
  'w-full rounded-md border bg-paper px-4 py-3 text-base text-ink placeholder:text-steel/70 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-orange/40'

function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-orange-deep">
            {' '}*
          </span>
        ) : (
          <span className="font-normal text-steel"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-steel">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default function EnquiryForm() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [submittedName, setSubmittedName] = useState('')
  const formRef = useRef(null)
  const successRef = useRef(null)

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: `${inputClass} ${errors[name] ? 'border-red-700' : 'border-ink/15'}`,
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    setStatus('submitting')
    // Frontend demonstration only: no data leaves the browser.
    // Replace this timeout with a real submission (e.g. Formspree, a serverless function or email API).
    window.setTimeout(() => {
      setSubmittedName(values.fullName.trim().split(' ')[0])
      setStatus('success')
      setValues(emptyForm)
      window.requestAnimationFrame(() => successRef.current?.focus())
    }, 700)
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-5 rounded-lg bg-paper p-8 shadow-sm md:p-10"
      >
        <CheckCircle2 aria-hidden="true" className="size-10 text-orange-deep" />
        <h3 className="font-display text-2xl font-bold text-ink">Thank you, {submittedName}. Enquiry received.</h3>
        <p className="text-steel text-pretty">
          This is a demonstration form, so your details were validated but not sent. Once a submission service is
          connected, our team will respond with a quotation. For now, please call or WhatsApp us directly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="rounded-md border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="enquiry-heading"
      className="flex flex-col gap-6 rounded-lg bg-paper p-6 shadow-sm md:p-10"
    >
      <div className="flex flex-col gap-3">
        <h3 id="enquiry-heading" className="font-display text-2xl font-bold text-ink">
          Request a delivery quote
        </h3>
        <p className="flex items-start gap-2 rounded-md bg-mist p-3 text-sm text-steel">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink" />
          <span>
            Demo form: entries are validated in your browser but not sent anywhere until a submission service is
            configured.
          </span>
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <input type="text" autoComplete="name" placeholder="Jane Wanjiku" required {...fieldProps('fullName')} />
        </Field>
        <Field id="phone" label="Phone number" required error={errors.phone}>
          <input type="tel" autoComplete="tel" inputMode="tel" placeholder="0712 345 678" required {...fieldProps('phone')} />
        </Field>
        <Field id="email" label="Email address" required error={errors.email}>
          <input type="email" autoComplete="email" placeholder="you@example.com" required {...fieldProps('email')} />
        </Field>
        <Field id="service" label="Service required" required error={errors.service}>
          <select required {...fieldProps('service')}>
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field id="pickup" label="Pickup location" required error={errors.pickup}>
          <input type="text" placeholder="e.g. Westlands, Nairobi" required {...fieldProps('pickup')} />
        </Field>
        <Field id="destination" label="Delivery destination" required error={errors.destination}>
          <input type="text" placeholder="e.g. Kilimani, Nairobi" required {...fieldProps('destination')} />
        </Field>
      </div>

      <Field id="details" label="Additional details" error={errors.details}>
        <textarea
          rows={4}
          maxLength={1000}
          placeholder="Item size, preferred date and time, number of rooms for a house move..."
          {...fieldProps('details')}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-steel">
          <span aria-hidden="true" className="text-orange-deep">*</span> Required fields
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-orange px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-orange-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending...' : 'Send Enquiry'}
          <Send aria-hidden="true" className="size-4" />
        </button>
      </div>
    </form>
  )
}
