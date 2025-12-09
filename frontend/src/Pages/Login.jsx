import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Sparkles } from 'lucide-react'

const highlights = [
  {
    title: 'Bank-grade security',
    body: 'SOC2 compliant infrastructure with encrypted storage.',
    icon: ShieldCheck,
  },
  {
    title: 'AI-powered workspace',
    body: 'Summaries, insights, and exports tuned for teams.',
    icon: Sparkles,
  },
]

function Login() {
  const backendBase = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001'

  const startGoogleOAuth = () => {
    window.location.href = `${backendBase}/auth/google`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-extralight via-white to-primary-light text-primary-dark px-4 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <section className="space-y-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-dark shadow">
            DocSummarizer Platform
          </p>
          <div className="space-y-4">
            <div className='flex'>
              <h1 className="text-4xl sm:text-5xl font-bold text-primary-dark leading-tight">
                Welcome back to your intelligent document HQ
              </h1>
                <img src="/documents.png" alt="documents" className="w-[20vh]" />
            </div>
            <p className="text-base sm:text-lg text-primary-dark/80">
              Centralize uploads, run OCR, and generate AI summaries in moments. Sign in to unlock your recent workspaces and continue where you left off.
            </p>
           
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ title, body, icon }) => {
              const IconComponent = icon
              return (
                <div key={title} className="rounded-2xl border border-primary-light bg-white/70 p-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-2 text-primary">
                    <IconComponent className="w-5 h-5" />
                    <p className="text-sm font-semibold">{title}</p>
                  </div>
                  <p className="text-xs text-primary-dark/70">{body}</p>
                </div>
              )
            })}
          </div>

          <div className="hidden lg:block relative">
            <div className="rounded-3xl bg-primary/90 p-8 text-white shadow-2xl overflow-hidden">
              
              <p className="text-2xl font-semibold mb-2">Keep your research flowing</p>
              <p className="text-sm text-white/80 max-w-md">
                Upload PDFs, scans, and slides. Generate shareable summaries tailored for leadership, peers, or clients with a single click.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="bg-white/95 backdrop-blur-sm border border-primary-light rounded-3xl shadow-xl p-8 sm:p-10">
            <div className="mb-6 space-y-2 text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-primary-dark/70">Sign in</p>
              <h2 className="text-2xl font-semibold text-primary-dark">Access your DocSummarizer workspace</h2>
              <p className="text-sm text-primary-dark/70">Use your Google account to stay in sync across devices.</p>
            </div>

            <button
              onClick={startGoogleOAuth}
              className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-2xl border border-primary-light bg-primary-extralight hover:bg-primary-light hover:border-primary transition font-medium"
              aria-label="Sign in with Google"
            >
              <img src="/google_login.png" alt="Google" className="w-6 h-6" />
              <span className="text-primary-dark">Continue with Google</span>
            </button>

            <div className="mt-6 text-xs text-primary-dark/60 text-center">
              By continuing you agree to our <a className="underline">Terms of Service</a> & <a className="underline">Privacy Policy</a>.
            </div>

            <div className="mt-8 flex flex-col gap-3 text-center">
              <Link to="/" className="text-sm font-medium text-primary hover:text-primary-dark">
                ← Back to landing page
              </Link>
              <p className="text-xs text-primary-dark/50">Need help? support@docanalyse.local</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Login