import { motion } from 'motion/react';
import { Award, Trophy, Star, Calendar, Users } from 'lucide-react';

const achievements = [
  {
    title: '15+ Events Conducted',
    subtitle: 'Technical & Non-Technical',
    icon: <Calendar className="text-secondary" />,
    description: 'Successfully planned, coordinated, and conducted over 15 technical and non-technical events, fostering innovation and collaboration across multiple disciplines.',
    year: '2023–25',
    featured: true
  },
  {
    title: '3 International level Hackathons',
    subtitle: 'Organized & Led',
    icon: <Trophy className="text-primary-container" />,
    description: 'Organized 3 national-level hackathons, bringing together hundreds of participants from across the country to solve real-world challenges through technology.',
    year: '2024',
    featured: false
  },
  {
    title: '500 + Students Mentored',
    subtitle: 'Community Impact',
    icon: <Users className="text-secondary" />,
    description: 'Mentored and guided over 500 students in technical skills, career development, and project execution—empowering the next generation of innovators.',
    year: '2023–25',
    featured: false
  }
];

export default function Achievements() {
  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 overflow-hidden">
      <div className="absolute inset-0 blueprint-grid pointer-events-none z-0 opacity-20"></div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[20%] -left-20 w-[600px] h-[600px] bg-primary-container/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 -right-20 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-label text-sm uppercase tracking-[0.4em] text-secondary font-bold">The Records</span>
            <h1 className="font-headline text-5xl md:text-8xl font-black mt-4 tracking-tighter uppercase leading-[0.8]">
              Proven <br/><span className="text-primary-container">Excellence.</span>
            </h1>
          </div>
          <div className="flex flex-col gap-4 text-left md:text-right">
            <div className="text-5xl font-black text-on-surface-variant/20 italic">01 // 03</div>
            <p className="text-xs font-label uppercase tracking-widest text-outline">Collection of Significant Milestones</p>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className={`p-10 rounded-2xl border transition-all duration-500 group ${
                item.featured 
                  ? 'bg-surface-container-highest border-primary-container/30 shadow-[0_0_40px_rgba(0,242,255,0.05)]' 
                  : 'bg-surface-container border-outline-variant/10 hover:border-outline-variant/30'
              }`}
            >
              <div className="flex justify-between items-start mb-12">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500 ${item.featured ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-highest text-on-surface'}`}>
                  {item.icon}
                </div>
                <span className="text-6xl font-black text-on-surface-variant/5 italic select-none group-hover:text-primary-container/10 transition-colors duration-500">
                  {idx + 1}
                </span>
              </div>
              
              <div className="mb-8">
                <span className="text-xs font-label font-bold text-secondary uppercase tracking-[0.2em]">{item.year}</span>
                <h3 className="font-headline text-2xl font-bold mt-2 leading-tight group-hover:text-primary-fixed-dim transition-colors">{item.title}</h3>
                <p className="text-sm font-label text-on-surface-variant font-bold mt-1 uppercase tracking-tighter opacity-70">{item.subtitle}</p>
              </div>

              <p className="font-body text-on-surface/60 text-sm leading-relaxed mb-8">
                {item.description}
              </p>

              <div className="pt-8 border-t border-outline-variant/10 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-surface-container-highest bg-outline-variant"></div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        <section className="mt-40 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 p-1 bg-surface-container-highest rounded-2xl shadow-2xl skew-y-1">
          
             
            </div>
            <div className="absolute inset-0 bg-primary-container/20 -skew-y-2 -z-10 translate-x-4 translate-y-4 rounded-2xl"></div>
          </div>
          
          <div className="space-y-8">
            <h2 className="font-headline text-4xl md:text-5xl font-bold leading-tight">
              Driven by <span className="text-primary-container italic font-black">Impact</span> & Growth.
            </h2>
            <p className="font-body text-on-surface/70 text-lg leading-relaxed">
              Every accolade represents a commitment to excellence and a milestone in my journey toward building high-performance digital ecosystems. My focus remains on sustainable innovation and technical mastery.
            </p>
            <div className="flex gap-12 pt-8">
              <div>
                <div className="text-4xl font-black text-secondary">15+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-outline">Projects Delivered</div>
              </div>
              <div>
                <div className="text-4xl font-black text-primary-container">03</div>
                <div className="text-xs font-bold uppercase tracking-widest text-outline">Active Ventures</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
