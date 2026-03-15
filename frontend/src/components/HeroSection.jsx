function HeroSection() {
  return (
    <section className="w-full min-h-[90vh] flex items-center px-8 md:px-20 py-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left — Text */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <span className="w-fit text-xs font-semibold text-[#6366F1] bg-[#6366F1]/10 border border-[#6366F1]/20 px-4 py-1.5 rounded-full">
            Your all-in-one life dashboard
          </span>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Track Every Part
            <br />
            of Your <span className="text-[#6366F1]">Life</span>
          </h1>

          {/* Subtext */}
          <p className="text-slate-400 text-lg leading-relaxed max-w-md">
            Monitor habits, savings, goals, study sessions and more —
            all in one beautiful dashboard built for real progress.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 mt-2">
            {['💰 Finance', '📚 Study', '🎯 Goals', '🚭 Habits', '💪 Fitness'].map((item) => (
              <span key={item} className="text-xs font-medium text-slate-300 bg-[#1E293B] border border-white/10 px-3 py-1.5 rounded-full">
                {item}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 mt-4">
            <a href="#" className="bg-[#6366F1] hover:bg-indigo-500 text-white font-semibold px-7 py-3 rounded-xl transition-colors text-sm">
              Get Started Free
            </a>
            <a href="#" className="text-slate-300 hover:text-white font-medium text-sm flex items-center gap-2 transition-colors">
              See how it works
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Right — Dashboard mockup placeholder */}
        <div className="hidden md:flex items-center justify-center">
          <div className="w-full max-w-lg h-80 rounded-2xl bg-[#1E293B] border border-white/10 flex items-center justify-center">
            <span className="text-slate-500 text-sm">Dashboard preview coming soon</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default HeroSection