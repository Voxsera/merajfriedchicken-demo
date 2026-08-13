import React, { useState } from 'react'
import { MapPin, Phone, MessageCircle, Clock, Send, CheckCircle2 } from 'lucide-react'
import { restaurant } from '../../data/restaurant'
import { Button } from '../ui/Button'

export function ContactSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('General Inquiry')
  const [message, setMessage] = useState('')
  const [sentSuccess, setSentSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSentSuccess(true)
      setName('')
      setPhone('')
      setEmail('')
      setMessage('')
      setTimeout(() => setSentSuccess(false), 4000)
    }, 600)
  }

  return (
    <section className="bg-[var(--color-near-black)] px-4 py-16 text-white md:px-6 md:py-24 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl space-y-12">
        
        {/* Contact Info Header Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          
          {/* Left Column: Direct Channels & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-black uppercase text-[var(--color-gold)] tracking-wider">
                We're Here to Serve You
              </span>
              <h2 className="mt-2 text-3xl font-black text-white md:text-5xl leading-tight">
                Visit Us or Reach Out Anytime
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Have questions about our menu, table reservations, or bulk catering orders? Drop by our restaurant in Kishan Bagh or drop us a message below.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              
              {/* Address Card */}
              <a
                href={restaurant.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition group"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--color-gold)] text-[var(--color-near-black)] shadow-md group-hover:scale-105 transition">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase text-amber-400">Store Address</span>
                  <span className="mt-0.5 block text-sm font-bold text-white leading-snug">
                    {restaurant.address}
                  </span>
                </div>
              </a>

              {/* Phone Card */}
              <a
                href={`tel:${restaurant.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition group"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--color-gold)] text-[var(--color-near-black)] shadow-md group-hover:scale-105 transition">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase text-amber-400">Phone Support</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{restaurant.phone}</span>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                href={restaurant.social.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 hover:bg-emerald-500/20 transition group"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-500 text-white shadow-md group-hover:scale-105 transition">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase text-emerald-400">WhatsApp Instant Direct</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">+91 98765 43210</span>
                </div>
              </a>

              {/* Hours Card */}
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-500/20 text-amber-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase text-amber-400">Operating Hours</span>
                  {restaurant.openingHours.map((hours) => (
                    <span className="mt-0.5 block text-sm font-bold text-white" key={hours}>
                      {hours}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Online Message / Feedback Form */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#140909] p-6 md:p-8 space-y-6 shadow-2xl">
            
            <div>
              <h3 className="text-xl font-black uppercase text-white">Send Us a Message</h3>
              <p className="text-xs text-slate-400 mt-1">
                Fill out the form below and our store manager will get back to you promptly.
              </p>
            </div>

            {sentSuccess && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-sm font-bold animate-in fade-in">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Thank you! Your message has been sent to Miraj Fried Chicken.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-black uppercase text-slate-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Mohammed Shareef"
                    className="w-full rounded-xl border border-white/15 bg-white/5 p-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block font-black uppercase text-slate-400 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full rounded-xl border border-white/15 bg-white/5 p-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="block font-black uppercase text-slate-400 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="shareef@example.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 p-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-black uppercase text-slate-400 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#140909] p-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Table Reservation">Table Reservation</option>
                    <option value="Bulk & Catering Order">Bulk & Catering Order</option>
                    <option value="Feedback / Experience">Feedback / Experience</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-black uppercase text-slate-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you today?"
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full justify-center gap-2 py-4 text-base font-black"
                variant="red"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending Message...' : 'Submit Inquiry'}
              </Button>
            </form>

          </div>

        </div>

        {/* Embedded Interactive Google Map */}
        <div className="rounded-3xl border border-white/10 bg-[#140909] p-6 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black uppercase text-white flex items-center gap-2">
                <MapPin className="h-5 w-5 text-amber-400" />
                Find Us in Kishan Bagh, Hyderabad
              </h3>
              <p className="text-xs text-slate-400">Conveniently located on Main Road, Kishan Bagh.</p>
            </div>
            
            <a
              href={restaurant.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-black uppercase text-white hover:bg-white/20 transition self-start sm:self-auto"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="relative aspect-[21/9] w-full min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
            <iframe
              title="Miraj Fried Chicken Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.828628045617!2d78.4412!3d17.3556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97475d65427d%3A0x6b44a8fb217f2597!2sKishan%20Bagh%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[30%] contrast-[110%]"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
