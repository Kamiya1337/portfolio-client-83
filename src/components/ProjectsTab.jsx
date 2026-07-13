import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const unavailable = (value) => !value || value === 'Sẽ cập nhật sau';
const notRequired = (value) => value === 'Không yêu cầu';

function PreviewModal({ previewData, onClose }) {
  useEffect(() => {
    if (!previewData.isOpen) return undefined;
    const handleEscape = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [previewData.isOpen, onClose]);

  if (!previewData.isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="glass-card flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] shadow-glass" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 border-b border-academic-deep-rose/10 bg-white/45 px-5 py-4">
          <div>
            <p className="section-kicker">Preview</p>
            <h3 className="mt-1 text-xl text-academic-ink">{previewData.type === 'pdf' ? 'Trình xem PDF (Báo cáo)' : 'Trình xem Hình ảnh (Screenshot)'}</h3>
          </div>
          <div className="flex items-center gap-2">
            <a href={previewData.url} target="_blank" rel="noreferrer" className="icon-button" aria-label="Mở trong tab mới"><ExternalLink size={18} /></a>
            <button type="button" onClick={onClose} className="icon-button" aria-label="Đóng bản xem trước"><X size={20} /></button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden bg-white/35">
          {previewData.type === 'pdf' ? (
            <iframe
              src={previewData.url}
              title="Bản xem trước báo cáo PDF"
              className="block h-full w-full border-0 bg-transparent"
            />
          ) : (
            <div className="flex h-full items-center justify-center overflow-auto bg-transparent">
              <img src={previewData.url} alt="Ảnh minh chứng bài tập" className="block max-h-full max-w-full object-contain" />
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ResourceAction({ value, type, onPreview }) {
  const config = {
    pdf: { label: 'Báo cáo PDF', icon: FileText },
  }[type];
  const Icon = config.icon;

  if (unavailable(value)) return <span className="resource-disabled"><Icon size={17} /> Sẽ cập nhật sau</span>;
  if (notRequired(value)) return <span className="resource-disabled"><Icon size={17} /> Không yêu cầu</span>;

  return (
    <a
      href={value}
      onClick={(event) => onPreview(event, value, type)}
      className="resource-action"
    >
      <Icon size={17} />
      {config.label}
      <Maximize2 size={14} />
    </a>
  );
}

export default function ProjectsTab() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });

  const openPreview = (event, url, type) => {
    event.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };
  const closePreview = () => setPreviewData({ isOpen: false, url: '', type: '' });

  return (
    <section id="assignments" data-reveal className="reveal stitch-section section-anchor relative space-y-16" aria-labelledby="cases-title">
      <PreviewModal previewData={previewData} onClose={closePreview} />

      <div className="max-w-4xl">
        <p className="section-kicker">Academic redesign</p>
        <h2 id="cases-title" className="stitch-title mt-5 text-5xl text-academic-ink md:text-7xl">6 case học phần</h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-academic-muted md:text-lg">
          Sáu bài tập ghi lại cách kiến thức được chuyển thành sản phẩm, minh chứng và trải nghiệm học tập thực tế.
        </p>
      </div>

      {selectedProject && (
        <article className="stitch-card overflow-hidden">
          <div className="p-7 text-academic-ink md:p-10">
            <button type="button" onClick={() => setSelectedProject(null)} className="mb-8 inline-flex items-center gap-2 rounded-lg border border-academic-deep-rose/20 bg-white/45 px-4 py-2 text-sm font-bold text-academic-deep-rose backdrop-blur-xl transition hover:bg-white/75">
              <ArrowLeft size={17} /> Trở lại 6 case
            </button>
            <p className="section-kicker">Case {String(selectedProject.id).padStart(2, '0')} · {selectedProject.chapter}</p>
            <h3 className="stitch-title mt-4 max-w-4xl text-4xl text-academic-ink md:text-6xl">{selectedProject.title}</h3>
            <p className="mt-5 max-w-3xl text-base leading-8 text-academic-muted">{selectedProject.shortDesc}</p>
          </div>

          <div className="grid gap-6 p-7 pt-0 md:p-10 md:pt-0 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="rounded-lg border border-academic-deep-rose/10 bg-white/38 p-6 backdrop-blur-xl">
                <span className="section-kicker">Mục tiêu</span>
                <p className="mt-4 leading-7 text-academic-muted">{selectedProject.target}</p>
              </div>
              <div className="rounded-lg border border-academic-deep-rose/10 bg-white/38 p-6 backdrop-blur-xl">
                <span className="section-kicker">Kỹ năng</span>
                <div className="mt-4 flex flex-wrap gap-2">{selectedProject.skills?.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
              </div>
            </div>
            <div className="grid gap-6">
              <div className="rounded-lg border border-academic-deep-rose/10 bg-white/38 p-6 backdrop-blur-xl">
                <span className="section-kicker">Quá trình thực hiện</span>
                <p className="mt-4 text-sm leading-8 text-academic-muted">{selectedProject.process}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-academic-deep-rose/10 bg-white/25 p-7 md:px-10">
            <p className="section-kicker mb-4">Tài liệu & minh chứng</p>
            <div className="flex flex-wrap gap-3">
              <ResourceAction value={selectedProject.report} type="pdf" onPreview={openPreview} />
            </div>
          </div>
        </article>
      )}

      <div className={`${selectedProject ? 'hidden' : 'grid'} gap-10 md:grid-cols-2 lg:grid-cols-3`} aria-hidden={Boolean(selectedProject)}>
        {projects.map((project) => (
          <article data-reveal key={project.id} className="reveal stitch-card group flex min-h-[390px] flex-col p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="section-kicker">Case {String(project.id).padStart(2, '0')}</span>
                <p className="mt-3 text-sm font-extrabold uppercase tracking-[0.08em] text-academic-muted">{project.chapter}</p>
              </div>
              <span className="rounded-full bg-academic-rose px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-academic-deep-rose">{project.status}</span>
            </div>
            <h3 className="stitch-title mt-8 text-3xl text-academic-ink md:text-4xl">{project.title}</h3>
            <p className="mt-5 flex-1 text-base leading-8 text-academic-muted">{project.shortDesc}</p>
            <div className="mt-6 flex flex-wrap gap-2">{project.skills?.slice(0, 3).map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
            <div className="mt-8 flex items-center justify-between border-t border-academic-deep-rose/15 pt-6">
              <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex items-center gap-2 border-b border-academic-deep-rose pb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-academic-deep-rose transition group-hover:translate-x-1">
                Xem chi tiết <ArrowLeft className="rotate-180" size={15} />
              </button>
              <button type="button" onClick={(event) => openPreview(event, project.report, 'pdf')} disabled={unavailable(project.report) || notRequired(project.report)} className="icon-button h-14 w-14 disabled:cursor-not-allowed disabled:opacity-35" aria-label={`Xem báo cáo ${project.title}`}><FileText size={21} /></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
