import { motion } from 'motion/react';
import { Star, Globe, Terminal, Users } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Founder & Developer',
      company: 'Spynad',
      period: 'Present',
      description: 'Leading the creative and technical vision of Spynad, specializing in high-performance web development, distinct branding identities, and cinematic video editing for next-gen startups.',
      tags: ['Web Dev', 'Branding', 'Video Editing'],
      color: 'primary'
    },
    {
      role: 'Designer & Editor',
      company: 'ipromptdigital',
      period: '2022 - 2023',
      description: 'Orchestrated digital visual assets, focusing on high-impact poster design and precision video editing to elevate brand narratives across social platforms.',
      tags: ['Poster Design', 'Editing'],
      color: 'secondary'
    }
  ];

  const roles = [
    {
      title: 'President',
      org: 'Foreign Language Club',
      icon: <Globe size={20} className="text-secondary" />,
      desc: 'Fostering linguistic diversity and cultural exchange through curated events and community building.'
    },
    {
      title: 'Head of Operations',
      org: 'Codekrafters',
      icon: <Terminal size={20} className="text-primary-container" />,
      desc: 'Streamlining logistics and organizational workflows for a leading technical development collective.'
    },
    {
      title: 'Campus Head',
      org: 'Youth United Council of India',
      icon: <Users size={20} className="text-secondary" />,
      desc: 'Driving student engagement and social impact initiatives across the university ecosystem.'
    }
  ];

  return (
    <main className="relative z-10 pt-32 pb-24 px-6">
      <div className="fixed inset-0 blueprint-grid pointer-events-none z-0 opacity-30"></div>
      
      <div className="max-w-7xl mx-auto mb-20 text-left relative z-10">
        <span className="font-label text-sm text-secondary uppercase tracking-[0.3em] font-semibold">Career Architecture</span>
        <h1 className="font-headline text-5xl md:text-7xl font-bold mt-4 tracking-tighter text-on-surface">
          Professional <br/><span className="text-primary-container">Evolution.</span>
        </h1>
        <div className="mt-6 h-[1px] w-12 bg-primary-container"></div>
      </div>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        <div className="md:col-span-7 relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-primary-container to-transparent opacity-30"></div>
          
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-20 mb-16 group"
            >
              <div className={`absolute left-[-5px] md:left-[27px] top-1 w-3 h-3 rounded-full glow-node z-20 ${exp.color === 'primary' ? 'bg-primary-container shadow-[0_0_15px_#00f2ff]' : 'bg-secondary shadow-[0_0_15px_#ecb2ff]'}`}></div>
              <div className={`glass-card p-8 border border-outline-variant/10 rounded-lg group-hover:border-${exp.color}-container/30 transition-all duration-500`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-headline text-2xl font-bold text-on-surface">{exp.role}</h3>
                    <p className={`font-medium tracking-wide ${exp.color === 'primary' ? 'text-primary-container' : 'text-secondary'}`}>{exp.company}</p>
                  </div>
                  <span className="text-xs font-label text-on-surface-variant bg-surface-container-highest px-3 py-1 rounded-full uppercase tracking-tighter self-start md:self-center">
                    {exp.period}
                  </span>
                </div>
                <p className="font-body text-on-surface/70 leading-relaxed mb-6">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-label font-bold uppercase tracking-widest bg-surface-container-highest text-primary-fixed-dim px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="md:col-span-5 flex flex-col gap-8">
          <div className="bg-surface-container-low p-8 border border-outline-variant/5 rounded-xl">
            <h2 className="font-headline text-xl font-bold text-on-surface flex items-center gap-3 mb-8">
              <Star size={20} className="text-primary-container fill-primary-container" />
              Leadership Roles
            </h2>
            <div className="space-y-8">
              {roles.map((role, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="mt-1">{role.icon}</div>
                  <div>
                    <h4 className="font-headline font-bold text-on-surface">{role.title}</h4>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest mb-2">{role.org}</p>
                    <p className="text-sm font-body text-on-surface/60 leading-relaxed">{role.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-64 overflow-hidden rounded-lg group">
            
            
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent"></div>
            
          </div>
        </div>
      </section>
    </main>
  );
}
