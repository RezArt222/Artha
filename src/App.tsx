import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Code2, Mail } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('index');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['index', 'projects', 'about', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { id: 'index', label: 'Index' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'Archives' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F5F5F5] font-sans flex flex-col md:border-[12px] border-[#1A1A1A]">
      {/* Navigation Bar */}
      <nav className="h-20 border-b border-white/10 flex items-center justify-between px-6 md:px-10 shrink-0 sticky top-0 bg-[#0F0F0F] z-50">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-[#E44D26] rounded-full animate-pulse"></div>
          <span className="font-bold tracking-widest text-sm uppercase hidden sm:block">M. REZKY P. A.</span>
        </div>
        <div className="flex gap-6 md:gap-10 text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`transition-colors uppercase hidden md:block ${activeSection === link.id ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
            >
              {link.label}
            </button>
          ))}
          {/* Mobile minimal nav indicator */}
          <div className="md:hidden flex items-center">
            <span className="text-[#E44D26] uppercase font-bold tracking-widest">{activeSection}</span>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col">
        {/* Hero Section */}
        <section id="index" className="grid grid-cols-1 md:grid-cols-12 flex-grow border-b border-white/10">
          <div className="md:col-span-8 border-b md:border-b-0 md:border-r border-white/10 p-6 md:p-12 flex flex-col justify-between min-h-[80vh] md:min-h-[auto]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[#E44D26] font-mono text-xs mb-4 tracking-widest uppercase">// Professional Programmer Portfolio</p>
              <h1 className="text-6xl md:text-[110px] leading-[0.9] font-light tracking-tighter mb-8 md:mb-16">
                M REZKY<br/>
                <span className="italic font-serif pl-0 md:pl-8 text-zinc-400">Puji Artha</span>
              </h1>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-end gap-8"
            >
              <div className="w-full sm:w-48 h-64 bg-[#1A1A1A] border border-white/10 relative group overflow-hidden shrink-0">
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                 <div className="absolute bottom-4 left-4">
                   <p className="text-[10px] uppercase tracking-widest text-zinc-400">Based in</p>
                   <p className="text-sm">Bekasi, Indonesia</p>
                 </div>
              </div>
              <div className="max-w-md pb-0 sm:pb-4">
                <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-light">
                  A passionate developer from <span className="text-white">SMK Karya Guna 2 Bekasi</span>, bridging the gap between elegant design and high-performance technical architecture.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-4 flex flex-col">
            {/* Skills Section */}
            <div className="flex-grow border-b border-white/10 p-6 md:p-10">
              <h3 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-zinc-500">01. Core Expertise</h3>
              <ul className="space-y-6">
                {[
                  { label: "Frontend Engine", tech: "React / Tailwind" },
                  { label: "Backend Systems", tech: "Node.js / Express" },
                  { label: "Data Management", tech: "MySQL / Firebase" },
                  { label: "Design Prototyping", tech: "Figma" }
                ].map((skill, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex justify-between items-end border-b border-white/5 pb-2"
                  >
                    <span className="text-sm font-medium">{skill.label}</span>
                    <span className="text-[10px] font-mono text-[#E44D26] uppercase">{skill.tech}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Social Section */}
            <div className="p-6 md:p-10 flex flex-col justify-center gap-6">
              <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-500">02. Connectivity</h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="h-12 border border-white/10 flex items-center justify-center text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors">GitHub</a>
                <a href="#" className="h-12 border border-white/10 flex items-center justify-center text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors">LinkedIn</a>
                <a href="#" className="h-12 border border-white/10 flex items-center justify-center text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors">Instagram</a>
                <a href="mailto:eqrezky.artha@gmail.com" className="h-12 border border-white/10 flex items-center justify-center text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-[#E44D26]">Email</a>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-b border-white/10">
          <div className="p-6 md:p-12 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
             <div>
              <p className="text-[#E44D26] font-mono text-xs mb-2 tracking-widest uppercase">// Selected Works</p>
              <h2 className="text-4xl md:text-6xl font-light tracking-tighter">Projects <span className="italic font-serif text-zinc-500">& Case Studies</span></h2>
             </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {[
              {
                title: 'Aplikasi Manajemen Tugas',
                desc: 'Aplikasi web interaktif untuk mengelola tugas harian, dilengkapi dengan drag-and-drop, kategori, dan tenggat waktu.',
                tags: ['React', 'Tailwind', 'Firebase'],
                year: '2024'
              },
              {
                title: 'Sistem Informasi Sekolah',
                desc: 'Dashboard purwarupa untuk mengelola data siswa, jadwal pelajaran, dan pengumuman sekolah secara terstruktur.',
                tags: ['Node.js', 'Express', 'PostgreSQL'],
                year: '2024'
              },
              {
                title: 'Katalog Buku Digital',
                desc: 'Website responsif untuk mencari, membaca ringkasan, dan menyimpan daftar buku favorit menggunakan Google Books API.',
                tags: ['JavaScript', 'HTML/CSS', 'API'],
                year: '2023'
              },
              {
                title: 'Landing Page Elegan',
                desc: 'Desain halaman depan dengan animasi halus dan estetika editorial, berfokus pada tipografi dan tata letak minimalis.',
                tags: ['React', 'Framer Motion'],
                year: '2024'
              }
            ].map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`p-8 md:p-12 border-white/10 flex flex-col justify-between min-h-[320px] group ${idx % 2 === 0 ? 'md:border-r border-b md:border-b-0' : 'border-b md:border-b-0'} ${idx < 2 ? 'md:border-b' : ''} ${idx === 3 ? 'border-b-0' : ''}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-xs font-mono text-zinc-500">NO. 0{idx + 1}</span>
                    <span className="text-[10px] tracking-widest uppercase border border-white/10 px-2 py-1">{project.year}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-light tracking-tight mb-4 group-hover:text-[#E44D26] transition-colors">{project.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-sm">{project.desc}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                  <div className="flex flex-wrap gap-3 text-[10px] font-mono uppercase text-zinc-500">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="flex items-center gap-4">
                    <button aria-label="View Code" className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
                      <Code2 className="w-4 h-4" />
                    </button>
                    <button aria-label="View Live Project" className="text-white hover:text-[#E44D26] transition-colors flex items-center gap-2 text-xs tracking-widest uppercase cursor-pointer">
                      View <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Archives / About Section */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10">
          <div className="md:col-span-5 p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/10 bg-[#141414]">
             <p className="text-[#E44D26] font-mono text-xs mb-4 tracking-widest uppercase">// Philosophy</p>
             <h2 className="text-3xl lg:text-4xl font-serif italic font-light mb-8 text-zinc-300 leading-relaxed">
               "Good design is obvious. Great design is <span className="text-white not-italic font-sans font-medium">transparent</span>."
             </h2>
             <div className="w-full h-[1px] bg-white/10 mb-8"></div>
             <p className="text-sm text-zinc-400 leading-loose">
               Sebagai seorang pelajar di kejuruan rekayasa perangkat lunak SMK Karya Guna 2 Bekasi, saya percaya bahwa kode yang efisien harus didampingi dengan antarmuka yang memperhitungkan pengalaman penggunanya. Setiap komponen, setiap spasi, dan setiap transisi memiliki tujuannya tersendiri.
             </p>
          </div>
          <div className="md:col-span-7 p-6 md:p-12 flex flex-col justify-center">
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-zinc-500">Milestones</h3>
            <div className="space-y-6">
               <div className="flex gap-4 md:gap-6 group">
                 <div className="w-12 md:w-16 shrink-0 text-xs font-mono text-zinc-500 pt-1 border-t border-transparent group-hover:border-[#E44D26] transition-colors">2024</div>
                 <div className="pb-6 border-b border-white/10 w-full">
                   <h4 className="text-lg font-medium mb-2 group-hover:text-[#E44D26] transition-colors">Fokus Pengembangan</h4>
                   <p className="text-sm text-zinc-400">Proyek kolaborasi berbasis web dan eksplorasi lebih dalam pada arsitektur server serta database.</p>
                 </div>
               </div>
               <div className="flex gap-4 md:gap-6 group">
                 <div className="w-12 md:w-16 shrink-0 text-xs font-mono text-zinc-500 pt-1 border-t border-transparent group-hover:border-[#E44D26] transition-colors">2023</div>
                 <div className="pb-6 border-b border-white/10 w-full">
                   <h4 className="text-lg font-medium mb-2 group-hover:text-[#E44D26] transition-colors">Eksplorasi Modern Stack</h4>
                   <p className="text-sm text-zinc-400">Beralih ke pengembangan modern dengan React, manajemen state, dan Tailwind CSS untuk antarmuka.</p>
                 </div>
               </div>
               <div className="flex gap-4 md:gap-6 group">
                 <div className="w-12 md:w-16 shrink-0 text-xs font-mono text-zinc-500 pt-1 border-t border-transparent group-hover:border-[#E44D26] transition-colors">2022</div>
                 <div className="w-full">
                   <h4 className="text-lg font-medium mb-2 group-hover:text-[#E44D26] transition-colors">Langkah Awal</h4>
                   <p className="text-sm text-zinc-400">Memulai perjalanan di dunia web melalui HTML, CSS klasik, dan fundamental logika pemrograman.</p>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="p-6 md:p-20 text-center flex flex-col items-center justify-center min-h-[50vh]">
          <p className="text-[#E44D26] font-mono text-xs mb-6 tracking-widest uppercase">// Get in touch</p>
          <h2 className="text-4xl md:text-7xl font-light tracking-tighter mb-8 max-w-2xl mx-auto">
            Let's build something <span className="italic font-serif text-white">extraordinary</span> together.
          </h2>
          <a 
            href="mailto:eqrezky.artha@gmail.com"
            className="inline-flex items-center gap-4 bg-white text-black px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-[#E44D26] hover:text-white transition-all duration-300"
          >
            Send a message <Mail className="w-4 h-4" />
          </a>
        </section>

        {/* Footer Strip */}
        <footer className="py-6 md:h-16 border-t border-white/10 flex flex-col md:flex-row items-center px-6 md:px-10 justify-between shrink-0 gap-6 md:gap-0 bg-[#0F0F0F]">
          <div className="flex flex-col md:flex-row gap-2 md:gap-8 text-[10px] text-zinc-500 font-mono text-center md:text-left">
            <span>© {new Date().getFullYear()} PORTFOLIO</span>
            <span>SMK KARYA GUNA 2 BEKASI</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 hidden sm:inline-block">Availability:</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Open for Collaboration</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
