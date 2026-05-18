import { useState } from 'react'

export default function ContactModal({ isOpen, onClose }) {
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [phone,    setPhone]    = useState('')
  const [interest, setInterest] = useState('Buying a Property')
  const [message,  setMessage]  = useState('')
  const [success,  setSuccess]  = useState(false)

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) {
      alert('Please fill in your name and email address.')
      return
    }
    setSuccess(true)
  }

  const handleClose = () => {
    // Reset state when modal closes
    setName('')
    setEmail('')
    setPhone('')
    setInterest('Buying a Property')
    setMessage('')
    setSuccess(false)
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040 }}
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ zIndex: 1050 }}
        aria-modal="true"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Contact an Agent</h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={handleClose}
              />
            </div>

            <div className="modal-body p-4">
              {!success ? (
                <>
                  <div className="mb-3">
                    <label className="form-label-custom">Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. John Smith"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label-custom">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label-custom">Phone (optional)</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+971 50 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label-custom">I'm interested in...</label>
                    <select
                      className="form-select"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                    >
                      <option>Buying a Property</option>
                      <option>Renting a Property</option>
                      <option>Selling my Property</option>
                      <option>Investment Advice</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label-custom">Message</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Tell us more about what you're looking for..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      style={{ resize: 'none' }}
                    />
                  </div>
                </>
              ) : (
                <div className="form-success-box">
                  <i
                    className="bi bi-check-circle"
                    style={{ fontSize: '2rem', display: 'block', marginBottom: '10px' }}
                  ></i>
                  <strong>Message sent!</strong>
                  <br />
                  An agent will contact you within 24 hours.
                </div>
              )}
            </div>

            {!success && (
              <div className="modal-footer">
                <button className="btn-outline-gold" onClick={handleClose}>
                  Cancel
                </button>
                <button className="btn-gold" onClick={handleSubmit}>
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
