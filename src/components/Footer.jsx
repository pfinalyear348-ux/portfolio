import { memo } from 'react';
import { Gsap } from '../utils/gsapAnimate';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { exponentialEaseOut } from '../utils/easing';
import { profile } from '../data/portfolio';

const Footer = memo(function Footer() {
  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (window.lenisInstance && typeof window.lenisInstance.scrollTo === 'function') {
      window.lenisInstance.scrollTo(target, {
        offset: -24,
        duration: 1.5,
        easing: exponentialEaseOut
      });
      return;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="contact-section" className="bg-[#0A0A0A] text-white pt-20 md:pt-24 lg:pt-32 pb-12 w-full relative overflow-hidden">
      {/* Subtle Matrix BG */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-5 sm:px-6 md:px-12 relative z-10 flex flex-col justify-between min-h-[50vh]">

        {/* ── SECTION HEADER ── */}
        <Gsap.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex lg:hidden items-center gap-4 mb-16 md:mb-24"
        >
          <div className="w-2 h-2 bg-lime-400 rounded-[2px] animate-pulse" />
          <span className="font-mono text-[12px] md:text-xs font-bold uppercase tracking-[0.18em] md:tracking-[0.26em] text-white/70">
            Contact
          </span>
          <div className="flex-1 h-[1px] bg-white/10" />
        </Gsap.div>

        {/* Main Grid Layout */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 md:gap-16 lg:gap-8 mb-20 md:mb-24">

          {/* Left: Huge Name & Status */}
          <div className="lg:w-1/2 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.95] sm:leading-[0.9] text-white mb-6">
                LET'S <br />
                <span className="text-lime-400 transform inline-block italic pr-4">CONNECT.</span>
              </h2>
              <p className="font-sans text-sm md:text-base text-white/60 max-w-md leading-7 md:leading-8">
                I'm looking for an internship from March 2027. Email me about a role, a project or a question.
              </p>
              <a href={`mailto:${profile.email}`} className="inline-block mt-6 text-lg md:text-2xl font-bold underline underline-offset-4 hover:text-lime-400">{profile.email}</a>
            </div>
          </div>

          {/* Right: Connect & Navigation */}
          <div className="lg:w-1/2 flex flex-col sm:flex-row gap-12 sm:gap-16 lg:justify-end">

            {/* Navigation */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[12px] text-white/70 uppercase tracking-[0.18em] md:tracking-[0.24em] mb-4 border-l-2 border-white/20 pl-3">On this page</span>

              {[
                { label: 'About', id: 'about-section' },
                { label: 'Projects', id: 'project-section' },
                { label: 'Experience', id: 'highlights-section' },
                { label: 'Skills', id: 'capabilities-section' }
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left font-mono text-xs md:text-sm font-bold uppercase text-white/60 hover:text-lime-400 transition-colors flex items-center gap-3 group py-1"
                >
                  <span className="w-1.5 h-1.5 bg-white/20 group-hover:bg-lime-400 transition-colors" />
                  <span className="tracking-[0.14em] md:tracking-[0.2em] relative">
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-lime-400 group-hover:w-full transition-all duration-300" />
                  </span>
                </button>
              ))}
            </div>

            {/* Connect Links */}
            <div className="flex flex-col gap-4 min-w-[200px]">
              <span className="font-mono text-[12px] text-white/70 uppercase tracking-[0.18em] md:tracking-[0.24em] mb-4 border-l-2 border-lime-400 pl-3">Get in touch</span>

              {[
                { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
                { label: 'University email', href: `mailto:${profile.studentEmail}`, icon: Mail },
                { label: 'GitHub', href: profile.github, icon: Github },
                { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
              ].filter((link) => link.href).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-white/10 bg-[#111111] hover:bg-lime-400 hover:border-lime-400 transition-colors duration-300 p-3"
                >
                  <div className="flex items-center gap-3">
                    <link.icon size={16} className="text-white/70 group-hover:text-black transition-colors" />
                    <span className="font-mono text-xs md:text-sm font-bold uppercase text-white/80 group-hover:text-black tracking-[0.14em] md:tracking-[0.2em] transition-colors">{link.label}</span>
                  </div>
                  <ArrowUpRight size={14} className="text-white/70 group-hover:text-black transition-colors" />
                </a>
              ))}

            </div>

          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-4">
          <div className="font-mono text-[12px] md:text-xs text-white/70 uppercase tracking-[0.14em] md:tracking-[0.2em] text-center md:text-right">
            &copy; {new Date().getFullYear()} {profile.firstName} {profile.lastName}
          </div>
        </div>

      </div>
    </footer>
  );
});

export default Footer;
