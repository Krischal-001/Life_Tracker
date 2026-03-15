function Navbar() {
  return (
    <nav className="w-full px-8 py-5 flex items-center justify-between bg-[#0F172A] border-b border-white/10">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#6366F1] flex items-center justify-center">
          <span className="text-white font-bold text-sm">LT</span>
        </div>
        <span className="text-white font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          LifeTracker
        </span>
      </div>

      {/* Nav Links */}
      <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
        <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
        <li><a href="#" className="hover:text-white transition-colors">Goals</a></li>
        <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
      </ul>

      {/* Auth Buttons */}
      <div className="flex items-center gap-3">
        <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-4 py-2">
          Login
        </a>
        <a href="#" className="text-sm font-semibold bg-[#6366F1] hover:bg-indigo-500 text-white px-5 py-2 rounded-lg transition-colors">
          Sign Up
        </a>
      </div>
    </nav>
  )
}

export default Navbar