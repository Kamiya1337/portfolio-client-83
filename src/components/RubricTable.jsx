import { CheckCircle2, CircleDashed, RefreshCw } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function RubricTable() {
  const { projects, rubric } = portfolioData;
  const totalMilestones = projects.length;
  const completedMilestones = projects.reduce((acc, project) => {
    const reportDone = project.report !== 'Sẽ cập nhật sau' && project.report !== '' && project.report !== 'Không yêu cầu';
    return acc + (reportDone ? 1 : 0);
  }, 0);
  const progressPercent = Math.round(50 + (completedMilestones / totalMilestones) * 50);

  return (
    <div className="relative space-y-10">
      <div className="bloom-orb -right-24 top-8 h-80 w-80 bg-academic-blush" aria-hidden="true" />
      <div data-reveal className="reveal glass-card outcome-glow relative overflow-hidden rounded-[32px] p-8 md:p-10 lg:p-12">
        <span className="absolute right-8 top-8 text-4xl text-academic-blush/80" aria-hidden="true">✦</span>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex rounded-full bg-white/45 px-5 py-2 section-kicker">Learning outcomes & digital skills</span>
            <h2 className="editorial-title mt-7 text-5xl text-academic-ink md:text-7xl">Tổng kết kỹ năng</h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-academic-muted">
              Hành trình sáu bài tập kết nối quản lý dữ liệu, nghiên cứu thông tin, tư duy AI, cộng tác, sáng tạo và liêm chính học thuật.
            </p>
          </div>
          <div className="aspect-square w-full max-w-72 rounded-[24px] border-2 border-academic-deep-rose/20 bg-white/40 px-10 py-8 text-center shadow-soft backdrop-blur-xl">
            <p className="mt-8 font-serif text-7xl text-academic-deep-rose">{progressPercent}<span className="text-4xl">%</span></p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-academic-muted">Portfolio readiness</p>
          </div>
        </div>
        <div className="mt-9 h-2 overflow-hidden rounded-full bg-academic-deep-rose/12">
          <div className="h-full rounded-full bg-academic-deep-rose transition-all duration-700" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="mt-5 flex items-center gap-2 text-sm text-academic-muted">
          <RefreshCw size={15} />
          <span>{completedMilestones}/{totalMilestones} mục báo cáo đã được đồng bộ.</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const reportDone = project.report !== 'Sẽ cập nhật sau' && project.report !== '' && project.report !== 'Không yêu cầu';
          const isFullyDone = reportDone;
          const rubricItem = rubric[project.id - 1];

          return (
            <article data-reveal key={project.id} className="reveal glass-card hover-lift group relative overflow-hidden rounded-[28px] p-8">
              <span className="select-none font-serif text-7xl text-academic-deep-rose/10">{String(project.id).padStart(2, '0')}</span>
              <span className="absolute right-8 top-8 flex h-9 w-9 items-center justify-center rounded-full bg-academic-yellow text-academic-warning">
                {isFullyDone ? <CheckCircle2 size={20} /> : <CircleDashed size={20} />}
              </span>
              <h3 className="mt-8 text-2xl leading-tight text-academic-ink">{project.title}</h3>
              <p className="mt-5 inline-flex rounded-md bg-academic-yellow px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-academic-warning">
                {isFullyDone ? 'Đạt chuẩn báo cáo' : 'Cần bổ sung báo cáo'}
              </p>
              {rubricItem && <p className="mt-6 text-base leading-8 text-academic-muted">{rubricItem.action}</p>}
              <div className="editorial-rule mt-7 w-12 transition-all duration-500 group-hover:w-full" />
            </article>
          );
        })}
      </div>

      <div data-reveal className="reveal glass-card overflow-hidden rounded-[28px]">
        <div className="grid gap-4 border-b border-academic-deep-rose/10 bg-white/35 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-8">
          <div>
            <span className="section-kicker">Rubric matrix</span>
            <h3 className="mt-3 text-4xl leading-tight text-academic-ink">Bảng đối chiếu tiêu chí</h3>
          </div>
          <p className="max-w-md text-sm leading-7 text-academic-muted md:text-right">
            Giữ nguyên tiêu chí, mức xuất sắc, trạng thái và hành động hoàn thiện trong dữ liệu gốc.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-academic-deep-rose/10 bg-academic-rose/70 text-xs uppercase tracking-[0.12em] text-academic-deep-rose">
                <th className="w-[24%] p-4 font-bold">Tiêu chí</th>
                <th className="w-[34%] p-4 font-bold">Mức xuất sắc</th>
                <th className="p-4 font-bold">Trạng thái</th>
                <th className="w-[28%] p-4 font-bold">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-academic-deep-rose/10">
              {rubric.map((item, index) => (
                <tr key={item.criteria} className="transition-colors hover:bg-white/35">
                  <td className="p-4 align-top">
                    <span className="font-serif text-2xl text-academic-deep-rose">{String(index + 1).padStart(2, '0')}</span>
                    <p className="mt-2 font-bold leading-7 text-academic-ink">{item.criteria}</p>
                  </td>
                  <td className="p-4 align-top text-sm leading-7 text-academic-muted">{item.excellent}</td>
                  <td className="p-4 align-top">
                    <span className="inline-flex rounded-full bg-academic-yellow px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.06em] text-academic-warning">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 align-top text-sm leading-7 text-academic-muted">{item.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
