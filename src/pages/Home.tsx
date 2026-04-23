import { motion } from 'motion/react';
import { Download, Rocket, Cpu, Megaphone, Terminal, Database, Code, Layout as LayoutIcon, Globe, Palette, Film, Smartphone } from 'lucide-react';

export default function Home() {
  const skills = [
    { name: 'Python', icon: <Code className="w-6 h-6" />, color: 'text-primary-container' },
    { name: 'SQL', icon: <Database className="w-6 h-6" />, color: 'text-primary-container' },
    { name: 'JavaScript', icon: <Terminal className="w-6 h-6" />, color: 'text-primary-container' },
    { name: 'HTML/CSS', icon: <LayoutIcon className="w-6 h-6" />, color: 'text-primary-container' },
    { name: 'Canva', icon: <Palette className="w-6 h-6" />, color: 'text-secondary' },
    { name: 'Photoshop', icon: <Palette className="w-6 h-6" />, color: 'text-secondary' },
    { name: 'Premiere Pro', icon: <Film className="w-6 h-6" />, color: 'text-secondary' },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden blueprint-grid mesh-bg">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-container/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-8 relative z-10 w-full text-left">
          <div className="flex flex-col gap-6 md:w-3/4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <span className="text-secondary font-headline font-bold text-sm tracking-[0.3em] uppercase">Digital Architect</span>
              <div className="h-[1px] w-12 bg-primary-container"></div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary">Yashvanth M R</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl md:text-4xl font-light text-on-surface-variant max-w-3xl leading-snug"
            >
              I build digital experiences, brands, and scalable solutions.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 py-4"
            >
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-highest rounded text-xs font-bold text-primary-fixed-dim border border-outline-variant/10">
                <Rocket className="w-3 h-3" /> FOUNDER OF SPYNAD
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-highest rounded text-xs font-bold text-secondary border border-outline-variant/10">
                <Code className="w-3 h-3" /> DEVELOPER
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-highest rounded text-xs font-bold text-primary-container border border-outline-variant/10">
                <Cpu className="w-3 h-3" /> CREATIVE STRATEGIST
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-6 mt-8"
            >
              <button className="bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] transition-all cursor-pointer">
                View My Work
              </button>
              <a href="/YASHVANTH M R- Resume.pdf" target="_blank" rel="noopener noreferrer" className="border border-outline-variant/30 text-on-surface px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-surface-container-low transition-all flex items-center gap-2 cursor-pointer">
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education / Mission Summary */}
      <section className="py-24 bg-surface-container-low relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            <div className="md:col-span-8 glass-card p-12 rounded-xl flex flex-col justify-between border-l-4 border-l-primary-container">
              <div>
                <span className="text-secondary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Education</span>
                <h2 className="text-4xl font-bold mb-6 leading-tight">Pursuing B.Tech CSE at <span className="text-primary-container">SRM IST</span></h2>
                <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl">
                  Specializing in Computer Science Engineering, focusing on the convergence of technical architecture and business scalability. Currently maintaining a high academic standing while leading entrepreneurial ventures.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap gap-12">
                <div>
                  <div className="text-5xl font-black text-primary-container">9.19</div>
                  <div className="text-xs uppercase tracking-widest text-outline mt-2 font-bold">Current CGPA</div>
                </div>
                <div>
                  <div className="text-5xl font-black text-secondary">2027</div>
                  <div className="text-xs uppercase tracking-widest text-outline mt-2 font-bold">Graduation Year</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 bg-surface-container-highest rounded-xl flex flex-col overflow-hidden">
              <div className="flex-grow overflow-hidden">
                <img 
                  src="/ME.jpg" 
                  alt="Yashvanth M R" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <a href="/YASHVANTH M R- Resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full bg-primary-container text-on-primary-container py-5 rounded-xl font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all block text-center">
                  Download Full Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-surface relative">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row gap-20">
          <div className="md:w-1/2">
            <div className="sticky top-32">
              <span className="text-secondary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">The Mission</span>
              <h2 className="text-5xl md:text-6xl font-bold mb-8">Merging Code with <span className="text-primary-container">Strategy.</span></h2>
              <div className="w-16 h-1 bg-primary-container mb-8"></div>
              <p className="text-on-surface-variant text-xl leading-relaxed">
                I thrive at the intersection of technical engineering and creative marketing. My journey is defined by a relentless curiosity for how things work—whether it's a complex React component, a full-stack web application, or a high-impact digital marketing campaign.
              </p>
            </div>
          </div>
          
          <div className="md:w-1/2 flex flex-col gap-8">
            <div className="glass-card p-10 rounded-xl hover:translate-x-2 transition-transform">
              <h4 className="text-primary-container font-bold text-xl mb-4 flex items-center gap-3">
                <Rocket size={24} /> Entrepreneurship
              </h4>
              <p className="text-on-surface-variant">
                As the Founder of Spynad, I am building solutions that empower brands to scale through high-performance digital infrastructure and strategic visual identity.
              </p>
            </div>
            <div className="glass-card p-10 rounded-xl md:translate-x-4 hover:translate-x-6 transition-transform">
              <h4 className="text-secondary font-bold text-xl mb-4 flex items-center gap-3">
                <Globe size={24} /> Web Development
              </h4>
              <p className="text-on-surface-variant">
                Building modern, responsive web applications with cutting-edge technologies. From intuitive frontends to robust backends, I craft seamless digital experiences that perform at scale.
              </p>
            </div>
            <div className="glass-card p-10 rounded-xl hover:translate-x-2 transition-transform">
              <h4 className="text-primary-container font-bold text-xl mb-4 flex items-center gap-3">
                <Megaphone size={24} /> Digital Marketing
              </h4>
              <p className="text-on-surface-variant">
                Mastery in Meta Ads and growth strategies allows me to not just build products, but ensure they find the right audience and convert effectively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col items-center mb-16 text-center">
            <span className="text-secondary text-xs font-bold tracking-[0.2em] uppercase mb-4">Toolkit</span>
            <h2 className="text-4xl font-bold">Technological Arsenal</h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {skills.map((skill, idx) => (
              <div 
                key={idx}
                className="bg-surface-container p-6 rounded-xl flex flex-col items-center justify-center gap-4 border border-transparent hover:border-primary-container/40 transition-all group"
              >
                <div className={`w-12 h-12 bg-surface-container-highest rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform ${skill.color}`}>
                  {skill.icon}
                </div>
                <span className="font-bold text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
