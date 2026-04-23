export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-outline-variant/10 bg-surface-container-lowest">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto gap-6 text-center md:text-left">
        <div className="text-lg font-bold text-on-surface">
          Yashvanth M R
        </div>
        
        <p className="font-body text-xs font-medium uppercase tracking-widest text-on-surface/50">
          © 2026 Yashvanth M R
        </p>

        <div className="flex gap-8 font-body text-xs font-medium uppercase tracking-widest">
          <a href="https://github.com/Yashvanth02" target="_blank" rel="noopener noreferrer" className="text-on-surface/50 hover:text-secondary transition-all duration-300">GitHub</a>
          <a href="https://www.linkedin.com/in/yashvanthmr0145/" target="_blank" rel="noopener noreferrer" className="text-on-surface/50 hover:text-secondary transition-all duration-300">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
