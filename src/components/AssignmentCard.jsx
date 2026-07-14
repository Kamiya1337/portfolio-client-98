import { ArrowRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const isAvailable = (value) => Boolean(value && value !== 'Sẽ cập nhật sau' && value !== 'Không yêu cầu');

export default function AssignmentCard({ project, onSelect }) {
  return (
    <motion.article className="glass-card flex min-h-[540px] flex-col p-6 transition duration-300 hover:-translate-y-2 hover:bg-white/70" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5 }}>
      <div className="flex items-center justify-between gap-3">
        <span className="dark-label-box">Assignment {String(project.id).padStart(2, '0')}</span>
        <span className="text-xs font-semibold text-muted-dark">{project.chapter}</span>
      </div>
      <h2 className="mt-7 font-display text-3xl font-bold leading-9 text-deep-ink">{project.title}</h2>
      <p className="mt-4 text-sm leading-7 text-muted-dark">{project.shortDesc}</p>
      <div className="mt-6 flex flex-wrap gap-2">{project.skills?.slice(0, 3).map((skill) => <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-primary">{skill}</span>)}</div>
      <div className="mt-auto pt-7">
        {isAvailable(project.report) ? <a href={project.report} target="_blank" rel="noreferrer" className="card-resource-link"><FileText size={13} /> Report</a> : <span className="card-resource-link opacity-50">Report pending</span>}
      </div>
      <button type="button" onClick={() => onSelect(project)} className="mt-3 flex min-h-12 items-center justify-between rounded-full bg-primary px-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-primary-container active:scale-[0.98]">View Case Study <ArrowRight size={16} /></button>
    </motion.article>
  );
}
