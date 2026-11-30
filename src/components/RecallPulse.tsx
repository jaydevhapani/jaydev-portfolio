import { FiArrowUpRight, FiCheckCircle, FiCpu, FiLayers, FiUsers } from 'react-icons/fi'

const highlights = [
  { icon: FiCheckCircle, title: 'Built around real follow-ups', text: 'After-call notes, tags and reminders help turn conversations into clear next steps. A web dashboard gives teams a shared view of their work.' },
  { icon: FiCpu, title: 'AI-assisted engineering', text: 'My engineering approach combines AI tooling with hands-on implementation and review, from exploring solutions to refining the product.' },
  { icon: FiLayers, title: 'Architecture that can evolve', text: 'A focus on clear code structure, maintainability and dependable user flows — with product quality at the centre of each engineering decision.' },
]

export default function RecallPulse() {
  return (
    <article className="glass-card overflow-hidden mb-16" aria-labelledby="recallpulse-title" style={{ border: '1px solid #06b6d444' }}>
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-6">
            <span className="uppercase tracking-widest" style={{ color: '#06b6d4' }}>Featured personal product</span>
            <span className="rounded-full px-3 py-1" style={{ background: '#10b98118', color: '#10b981' }}>Live on Google Play</span>
          </div>
          <h3 id="recallpulse-title" className="text-4xl sm:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>RecallPulse</h3>
          <p className="text-xl leading-relaxed mb-4">Every call deserves a next step.</p>
          <p className="leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
            An Android app for call notes, follow-ups and CRM, paired with a business dashboard. Built to help people remember the details, organise contacts and keep their next conversation on track.
          </p>
          <p className="flex items-center gap-2 text-sm mb-7" style={{ color: 'var(--text-secondary)' }}>
            <FiUsers className="shrink-0" /> Co-created with my partner · Personal product
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://recallpulse.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">Explore RecallPulse <FiArrowUpRight aria-hidden="true" /></a>
            <a href="https://play.google.com/store/apps/details?id=com.recallpulse.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold border border-cyan-500/40 hover:bg-cyan-500/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">Get the Android app <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="relative min-h-[340px] sm:min-h-[420px] overflow-hidden p-6 sm:p-10 flex items-center" style={{ background: 'linear-gradient(145deg, #083344, #0f172a 65%, #312e81)' }}>
          <img src="/images/recallpulse/dashboard.webp" alt="RecallPulse business dashboard overview" loading="lazy" width="2880" height="1800" className="w-[85%] rounded-xl border border-white/10 shadow-2xl" />
          <img src="/images/recallpulse/app-home.webp" alt="RecallPulse Android app home screen" loading="lazy" width="720" height="1600" className="absolute right-5 sm:right-8 bottom-6 h-[85%] max-w-[42%] object-contain rounded-2xl shadow-2xl" />
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-7 p-6 sm:p-10 border-t border-cyan-500/15">
        {highlights.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <Icon size={22} className="mb-3 text-cyan-500" aria-hidden="true" />
            <h4 className="font-semibold mb-2">{title}</h4>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{text}</p>
          </div>
        ))}
      </div>
    </article>
  )
}
