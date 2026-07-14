import { ArrowRight, FileCheck2, GraduationCap, IdCard, LibraryBig } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const words = ['Japanese', 'Language', '&', 'Teacher', 'Education', 'Portfolio'];

export default function Hero({ student, setActiveTab }) {
  const reduceMotion = useReducedMotion();
  const wordMotion = reduceMotion
    ? {}
    : {
        initial: { y: 32, opacity: 0, filter: 'blur(10px)' },
        animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
      };

  return (
    <section className="page-canvas overflow-hidden pb-16 md:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-7"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary">
            Academic Portfolio {student.academicYear}
          </span>
          <h1 className="mt-8 max-w-5xl font-display text-[clamp(3.4rem,7.4vw,7.8rem)] font-bold leading-[0.9] tracking-[-0.025em] text-primary">
            {words.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className={`${word === '&' ? 'font-display italic font-medium text-[0.9em] text-charcoal' : index === 3 ? 'italic font-semibold' : ''} mr-[0.18em] inline-block`}
                {...wordMotion}
                transition={{ delay: index * 0.08, duration: 0.65, ease: 'easeOut' }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-on-surface-variant">
            Portfolio môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo, ghi lại quá trình học tập, minh chứng và suy ngẫm học thuật của {student.name}.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={() => setActiveTab('projects')} className="button-primary">
              Mục bài tập <ArrowRight size={17} />
            </button>
            <button type="button" onClick={() => setActiveTab('evidence')} className="button-secondary">
              Minh chứng <FileCheck2 size={16} />
            </button>
          </div>
        </motion.div>

        <motion.aside
          className="relative lg:col-span-5"
          initial={reduceMotion ? false : { opacity: 0, x: 34, rotate: 1.5 }}
          animate={reduceMotion ? {} : { opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: 'easeOut' }}
        >
          <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full bg-luminous-glow/50 blur-3xl" />
          <div className="glass-panel relative p-4 sm:p-5">
            <img
              src="/avatar-dinh-thai-son.jpg"
              alt="Mai Ngọc Anh portfolio owner"
              className="aspect-[4/5] w-full rounded-[2.25rem] object-cover object-center shadow-glow"
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.5rem] bg-white/55 p-4">
                <GraduationCap className="text-primary" size={24} />
                <p className="editorial-label mt-3">Owner</p>
                <p className="mt-1 text-sm font-bold">{student.name}</p>
              </div>
              <div className="rounded-[1.5rem] bg-white/55 p-4">
                <IdCard className="text-primary" size={24} />
                <p className="editorial-label mt-3">Student ID</p>
                <p className="mt-1 text-sm font-bold">{student.id}</p>
              </div>
              <div className="rounded-[1.5rem] bg-white/55 p-4">
                <LibraryBig className="text-primary" size={24} />
                <p className="editorial-label mt-3">School</p>
                <p className="mt-1 text-sm font-bold">{student.shortUniversity}</p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
