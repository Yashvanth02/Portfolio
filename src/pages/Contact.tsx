import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Twitter, ArrowUpRight, Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const socials = [
    { name: 'LinkedIn', icon: <Linkedin />, link: 'https://www.linkedin.com/in/yashvanthmr0145/', color: 'bg-secondary' },
    { name: 'GitHub', icon: <Github />, link: 'https://github.com/Yashvanth02', color: 'bg-primary-container' },
  ];

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6">
      <div className="absolute inset-0 blueprint-grid pointer-events-none z-0 opacity-40"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="mb-20">
          <span className="font-label text-sm uppercase tracking-[0.4em] text-secondary font-bold">Transmission Terminal</span>
          <h1 className="font-headline text-6xl md:text-8xl font-black mt-4 tracking-tighter uppercase">
            Let's <span className="text-secondary">Sync.</span>
          </h1>
          <p className="mt-8 text-on-surface-variant max-w-xl text-lg">
            Ready to initiate a new project or discuss collaborative opportunities in digital architecture? Reach out through the terminal below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center text-primary-container">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">E mail</h4>
                  <p className="text-on-surface-variant">yashvanthmr0145@gmail.com</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center text-secondary">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Location</h4>
                  <p className="text-on-surface-variant">Chennai, India</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center text-primary-container">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Contact</h4>
                  <p className="text-on-surface-variant">+91 70101 50145</p>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-outline-variant/10">
              <h4 className="font-headline font-bold text-sm uppercase tracking-[0.2em] mb-8">Digital Nodes</h4>
              <div className="grid grid-cols-2 gap-4">
                {socials.map((social, idx) => (
                  <a 
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant/10 rounded-xl hover:border-primary-container/30 hover:bg-surface-container transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-surface ${social.color}`}>
                        {social.icon}
                      </div>
                      <span className="font-bold text-sm">{social.name}</span>
                    </div>
                    <ArrowUpRight size={16} className="text-outline group-hover:text-primary-container transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.form 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-10 md:p-12 rounded-3xl space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-secondary ml-1">Identity</label>
                  <input 
                    type="text" 
                    placeholder="NAME / AGENT"
                    className="w-full bg-surface-container-highest border border-outline-variant/20 rounded-xl py-4 px-6 focus:outline-none focus:border-primary-container transition-all font-headline font-bold tracking-tight"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-secondary ml-1">Coordinates</label>
                  <input 
                    type="email" 
                    placeholder="EMAIL@DOMAIN.COM"
                    className="w-full bg-surface-container-highest border border-outline-variant/20 rounded-xl py-4 px-6 focus:outline-none focus:border-primary-container transition-all font-headline font-bold tracking-tight"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-secondary ml-1">Objective</label>
                <select className="w-full bg-surface-container-highest border border-outline-variant/20 rounded-xl py-4 px-6 focus:outline-none focus:border-primary-container transition-all font-headline font-bold tracking-tight appearance-none">
                  <option>NEW PROJECT COLLABORATION</option>
                  <option>HIRING / INTERNSHIP</option>
                  <option>BRAND ARCHITECTURE</option>
                  <option>GENERAL INQUIRY</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-secondary ml-1">Transmission Content</label>
                <textarea 
                  rows={5}
                  placeholder="DETAILS OF YOUR MISSION..."
                  className="w-full bg-surface-container-highest border border-outline-variant/20 rounded-xl py-4 px-6 focus:outline-none focus:border-primary-container transition-all font-headline font-bold tracking-tight resize-none"
                ></textarea>
              </div>

              <button className="w-full bg-primary-container text-on-primary-container py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-sm hover:shadow-[0_0_40px_rgba(0,242,255,0.4)] transition-all flex items-center justify-center gap-4 group">
                Initialize Transmission
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
}
