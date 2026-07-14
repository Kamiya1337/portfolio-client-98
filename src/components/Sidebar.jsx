import { BookOpen, CheckSquare, FileCheck, Home, Menu, MessageSquare, UserCircle, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const navItems = [
  { id: 'home', icon: Home, label: 'Overview' },
  { id: 'projects', icon: BookOpen, label: 'Assignments' },
  { id: 'evidence', icon: FileCheck, label: 'Evidence' },
  { id: 'rubric', icon: CheckSquare, label: 'Rubric' },
  { id: 'summary', icon: MessageSquare, label: 'Reflection' },
];

export default function Sidebar({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) {
  const { student } = portfolioData;
  const selectTab = (id) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className="portfolio-topbar fixed inset-x-0 top-0 z-50 border-b border-glass-border bg-glass-surface/90 shadow-[0_28px_80px_rgba(9,91,191,0.08)] backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 xl:px-20">
          <button type="button" onClick={() => selectTab('home')} className="group text-left">
            <p className="font-display text-2xl font-bold leading-none text-primary sm:text-3xl">Academic Portfolio</p>
            <p className="mt-1 hidden text-[10px] font-extrabold uppercase tracking-[0.16em] text-on-surface-variant sm:block">{student.name} · {student.academicYear}</p>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Portfolio sections">
            {navItems.map((item) => {
              const isActive = item.id === activeTab;
              return (
                <button type="button" key={item.id} onClick={() => selectTab(item.id)} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>
                  {isActive && <motion.span layoutId="active-pill" className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="relative">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => selectTab('summary')} className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-primary-container sm:inline-flex">Contact Me</button>
            <UserCircle className="hidden text-primary sm:block" size={26} strokeWidth={1.8} />
            <button type="button" aria-label={isMobileOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={isMobileOpen} onClick={() => setIsMobileOpen(!isMobileOpen)} className="icon-button-dark md:hidden">
              {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <aside className={`portfolio-sidebar fixed inset-x-4 top-24 z-50 flex max-h-[calc(100dvh-7rem)] flex-col rounded-[2rem] border border-glass-border bg-white/80 p-4 text-charcoal shadow-glass backdrop-blur-2xl transition-all duration-300 md:hidden ${isMobileOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'}`}>
        <div className="border-b border-border-light px-4 py-4">
          <p className="font-display text-3xl font-bold text-primary">Portfolio</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-dark">Academic Year {student.academicYear}</p>
          <p className="mt-5 text-sm font-bold">{student.name}</p>
          <p className="mt-1 text-xs text-on-surface-variant">{student.major}</p>
        </div>

        <nav className="flex-1 px-2 py-4" aria-label="Portfolio sections">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = item.id === activeTab;
            return (
              <button type="button" key={item.id} onClick={() => selectTab(item.id)} className={`group flex w-full items-center gap-3 rounded-2xl px-4 py-4 text-left text-[11px] font-bold uppercase tracking-[0.13em] transition-colors ${isActive ? 'bg-primary text-white' : 'text-muted-dark hover:bg-primary/10 hover:text-primary'}`}>
                <Icon size={17} strokeWidth={1.7} />
                <span>{String(index + 1).padStart(2, '0')} {item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {isMobileOpen && <button type="button" aria-label="Đóng menu" className="portfolio-mobile-overlay fixed inset-0 z-40 bg-primary/10 backdrop-blur-sm md:hidden" onClick={() => setIsMobileOpen(false)} />}
    </>
  );
}
