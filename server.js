import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001

const EMAIL_USER = process.env.EMAIL_USER || process.env.SMTP_USER
const EMAIL_PASS = process.env.EMAIL_PASS || process.env.SMTP_PASS
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || process.env.CONTACT_ADMIN || process.env.EMAIL_TO

// Prefer Gmail preset unless a custom SMTP host is explicitly provided
const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 465,
      secure: String(process.env.SMTP_SECURE ?? 'true') === 'true',
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    })
  : nodemailer.createTransport({
      service: 'gmail',
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    })

app.get('/api/health', async (req, res) => {
  try {
    await transporter.verify()
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ ok: false, error: 'Mailer not ready' })
  }
})

app.post('/api/contact', async (req, res) => {
  const {
    firstName = '',
    lastName = '',
    email = '',
    company = '',
    jobTitle = '',
    phone = '',
    zipCode,
    postalCode,
    location = '',
    message = '',
  } = req.body || {}

  const zip = typeof zipCode === 'string' ? zipCode : typeof postalCode === 'string' ? postalCode : ''

  if (!firstName || !email || !company || !location || !message) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' })
  }
  if (!ADMIN_EMAIL) {
    return res.status(500).json({ ok: false, error: 'ADMIN_EMAIL not configured' })
  }
  if (!EMAIL_USER || !EMAIL_PASS) {
    return res.status(500).json({ ok: false, error: 'Email credentials not configured' })
  }

  const subject = `New Service Request from ${firstName} ${lastName}`.trim()

  const text = [
    `Name: ${firstName} ${lastName}`.trim(),
    `Email: ${email}`,
    `Company: ${company}`,
    `Job Title: ${jobTitle}`,
    `Phone: ${phone}`,
    `Zip/Postal Code: ${zip}`,
    `Location: ${location}`,
    '',
    'Message:',
    message,
  ].join('\n')

  const html = `
    <div>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Job Title:</strong> ${jobTitle}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Zip/Postal Code:</strong> ${zip}</p>
      <p><strong>Location:</strong> ${location}</p>
      <hr/>
      <p><strong>Message:</strong></p>
      <p>${String(message).replace(/\n/g, '<br/>')}</p>
    </div>
  `

  try {
    const info = await transporter.sendMail({
      from: EMAIL_USER,
      to: ADMIN_EMAIL,
      bcc: EMAIL_USER, // copy to sender inbox for visibility
      replyTo: email,
      subject,
      text,
      html,
    })
    console.log('Email sent:', { messageId: info?.messageId, response: info?.response })
    res.json({ ok: true, messageId: info?.messageId, response: info?.response })
  } catch (err) {
    console.error('Email send error:', err)
    res.status(500).json({ ok: false, error: 'Failed to send email', detail: err?.message })
  }
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})
