import { ArrowLeft, ExternalLink, FileText, X } from 'lucide-react';

export default function AssignmentDetail({ project, onBack, previewData, onPreview, onClosePreview }) {
  return (
    <div className="min-h-screen px-5 py-28 sm:px-8 xl:px-20">
      {previewData.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/35 p-3 backdrop-blur-xl sm:p-6" role="dialog" aria-modal="true" aria-label="Xem trước minh chứng">
          <div className="glass-panel flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-border-light px-5 py-4"><div><p className="editorial-label">Preview</p><h3 className="serif-heading mt-1 text-2xl text-primary">{previewData.type === 'pdf' ? 'Báo cáo PDF' : 'Ảnh minh chứng'}</h3></div><div className="flex items-center gap-2"><a href={previewData.url} target="_blank" rel="noreferrer" className="button-secondary">Mở thẻ mới</a><button type="button" aria-label="Đóng xem trước" onClick={onClosePreview} className="icon-button-dark"><X size={18} /></button></div></div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-surface-container-low/70 p-4">{previewData.type === 'pdf' ? <iframe src={previewData.url} title="PDF Preview" className="h-full w-full rounded-2xl border-0 bg-white" /> : <img src={previewData.url} alt="Minh chứng" className="max-h-full max-w-full rounded-2xl object-contain" />}</div>
          </div>
        </div>
      )}

      <button type="button" onClick={onBack} className="button-secondary"><ArrowLeft size={17} /> Quay lại danh sách</button>
      <article className="glass-panel mx-auto mt-8 max-w-[1440px] overflow-hidden">
        <header className="grid gap-8 border-b border-border-light p-7 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-3"><p className="editorial-label">Assignment {String(project.id).padStart(2, '0')}</p><p className="mt-2 text-sm text-muted-dark">{project.chapter}</p></div>
          <div className="lg:col-span-8"><h1 className="font-display text-[clamp(2.7rem,5.5vw,5.7rem)] font-bold leading-[0.95] tracking-[-0.02em] text-deep-ink">{project.title}</h1><p className="mt-6 max-w-3xl text-base leading-8 text-muted-dark">{project.shortDesc}</p></div>
        </header>
        <div className="grid gap-px bg-border-light/70 lg:grid-cols-2"><section className="bg-white/35 p-7 lg:p-10"><p className="editorial-label">Mục tiêu nhiệm vụ</p><p className="mt-5 text-base leading-8">{project.target}</p></section><section className="bg-white/35 p-7 lg:p-10"><p className="editorial-label">Kỹ năng áp dụng</p><p className="mt-5 text-base italic leading-8">{project.skills?.join(', ')}</p></section></div>
        <section className="border-t border-border-light p-7 lg:p-12"><p className="editorial-label">Quá trình thực hiện</p><p className="mt-6 max-w-4xl text-base leading-8">{project.process}</p></section>
        <section className="border-t border-border-light p-7 lg:p-12">
          <p className="editorial-label">Sản phẩm & Minh chứng</p>
          <div className="mt-7">
            {(() => {
              const value = project.report;
              const isPending = !value || value === 'Sẽ cập nhật sau';
              const isNotRequired = value === 'Không yêu cầu';
              return (
                <div className="glass-card flex flex-col md:flex-row md:items-center justify-between p-6 sm:p-8 gap-6 w-full">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
                      <FileText size={28} />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-primary">Tài liệu học tập</span>
                      <h3 className="mt-1 font-display text-xl font-bold text-deep-ink">Báo cáo thực hành chi tiết</h3>
                      <p className="mt-2 text-sm text-muted-dark max-w-2xl leading-relaxed">
                        Báo cáo chi tiết dạng PDF/Word ghi nhận đầy đủ mục tiêu nhiệm vụ, kỹ năng đã áp dụng, quá trình thực hiện và kết quả thực tế của bài tập.
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center">
                    {isPending && <span className="status-muted">Sẽ cập nhật sau</span>}
                    {isNotRequired && <span className="status-muted">Không yêu cầu</span>}
                    {!isPending && !isNotRequired && (
                      <a
                        href={value}
                        onClick={(event) => onPreview(event, value, 'pdf')}
                        className="button-primary inline-flex gap-2"
                      >
                        Xem báo cáo <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      </article>
    </div>
  );
}
