import { motion } from 'motion/react';
import { ShoppingBag, Dumbbell, Car } from 'lucide-react';

const projects = [
  {
    title: 'FitPro',
    category: 'Active System',
    icon: <Dumbbell className="text-primary-container" />,
    description: 'Next-gen Gym Management System. Engineered for seamless booking workflows, automated attendance tracking via QR codes, and cloud-first scalability for multi-branch operations.',
    tags: ['React', 'Node.js'],
    image: '/fitrpo2.png',
    color: 'primary',
  },
  {
    title: 'Teeshop',
    category: 'Retail Tech',
    icon: <ShoppingBag className="text-secondary" />,
    description: 'A high-performance e-commerce platform built with pure HTML/CSS/JS. Features a custom-engineered cart system with real-time state persistence and dynamic product filtering.',
    tags: ['HTML/ CSS', 'Vanilla JS'],
    image: '/teeshop.png',
    color: 'secondary',
  },
  {
    title: 'Lung Nodule Detection',
    category: 'Prediction',
    icon: <Car className="text-primary-container" />,
    description: 'An AI-powered web application that analyzes lung CT scan images using deep learning and machine learning to detect potential cancer with a confidence score.',
    tags: ['React Vite', 'Python'],
    image: '/lung-home.png',
    color: 'primary',
  }
];

export default function Works() {
  return (
    <div className="relative min-h-screen pt-32 pb-20">
      <div className="absolute inset-0 blueprint-grid pointer-events-none opacity-50"></div>
      
      <div className="relative max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <span className="font-label text-sm uppercase tracking-[0.3em] text-secondary font-semibold">Portfolio Explorer</span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight mt-4 mb-6">
            Crafting <span className="text-primary-fixed-dim">Digital</span> <br/>Architectures
          </h1>
          <div className="w-10 h-1 bg-primary-container"></div>
          <p className="mt-8 text-on-surface-variant max-w-2xl text-lg leading-relaxed">
            A curated selection of engineering projects where high-performance code meets intuitive user experiences. Focusing on scalability, responsiveness, and kinetic design.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card glow-hover rounded-xl overflow-hidden group flex flex-col"
            >
              <div className="relative overflow-hidden bg-surface-container-highest">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className={`bg-surface-container-highest/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-outline-variant/20 ${project.color === 'primary' ? 'text-primary-fixed-dim' : 'text-secondary'}`}>
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-headline text-2xl font-bold text-on-surface">{project.title}</h3>
                  {project.icon}
                </div>
                
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-surface-container-highest text-primary text-[10px] font-bold rounded-full uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <section className="mt-32 p-12 glass-card rounded-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 blur-[100px] -mr-32 -mt-32"></div>
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h2 className="font-headline text-3xl font-bold mb-4">Have a Vision in Mind?</h2>
            <p className="text-on-surface-variant">Let's collaborate to build your next high-performance digital product. I specialize in turning complex requirements into elegant, kinetic interfaces.</p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button className="bg-primary-container text-on-primary-container px-8 py-4 font-bold uppercase text-xs tracking-[0.2em] rounded-lg shadow-[0_0_20px_rgba(0,242,255,0.2)] hover:scale-105 transition-all">Start Project</button>
            <a href="/YASHVANTH M R- Resume.pdf" target="_blank" rel="noopener noreferrer" className="border border-outline-variant text-on-surface px-8 py-4 font-bold uppercase text-xs tracking-[0.2em] rounded-lg hover:bg-surface-container-highest transition-all text-center">Download CV</a>
          </div>
        </section>
      </div>
    </div>
  );
}

