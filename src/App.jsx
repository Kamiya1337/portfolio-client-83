import { useEffect } from 'react';
import { BookOpenText, FileCheck2, GraduationCap, Menu, UserCircle } from 'lucide-react';
import HomeTab from './components/HomeTab';
import ProjectsTab from './components/ProjectsTab';
import EvidenceTable from './components/EvidenceTable';
import RubricTable from './components/RubricTable';
import Summary from './components/Summary';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const { student } = portfolioData;
  const navigation = [
    ['Overview', '#overview'],
    ['Profile', '#profile'],
    ['Learning Map', '#learning-map'],
    ['Assignments', '#assignments'],
    ['Evidence', '#evidence'],
    ['Rubric', '#rubric'],
    ['Reflection', '#reflection'],
  ];

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    revealItems.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px' },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-academic-background text-academic-ink">
      <div className="bg-mesh" aria-hidden="true" />

      <a href="#overview" className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[1001] focus:rounded-full focus:bg-academic-deep-rose focus:px-5 focus:py-3 focus:text-white">
        Bỏ qua điều hướng
      </a>

      <header className="glass-nav no-print fixed left-0 right-0 top-0 z-50 px-4">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 py-4 md:py-5">
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Về đầu trang">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-academic-blush/70 p-1 ring-1 ring-academic-deep-rose/15">
              <img src="/logo.png" alt="Logo ULIS" className="h-full w-full object-contain" />
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-academic-deep-rose">
                Vietnamese Language Portfolio
              </span>
              <span className="block truncate text-xs text-academic-muted">Công nghệ số & AI · ULIS - VNU</span>
            </span>
          </a>

          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-3">
            <nav className="mobile-scrollbar flex min-w-0 flex-1 items-center justify-start gap-4 overflow-x-auto pl-2 text-[0.62rem] font-bold sm:justify-end md:gap-6 md:text-xs lg:gap-8" aria-label="Điều hướng chính">
              {navigation.map(([label, href]) => (
                <a key={href} className="nav-link shrink-0 whitespace-nowrap" href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <UserCircle className="hidden shrink-0 text-academic-deep-rose lg:block" size={25} strokeWidth={1.8} />
            <Menu className="shrink-0 text-academic-deep-rose sm:hidden" size={23} strokeWidth={1.7} aria-hidden="true" />
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-[1440px] space-y-16 px-5 pb-24 pt-28 md:px-16 md:pt-32 lg:space-y-24">
        <HomeTab />
        <ProjectsTab />
        <section id="evidence" className="section-anchor">
          <EvidenceTable />
        </section>
        <section id="rubric" className="section-anchor space-y-12">
          <RubricTable />
          <Summary />
        </section>
      </main>

      <footer className="no-print px-5 pb-10 pt-8 md:px-16">
        <div className="glass-card mx-auto grid max-w-[1440px] gap-8 rounded-[32px] p-8 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-academic-deep-rose/10 p-1.5 ring-1 ring-academic-deep-rose/10">
                <img src="/logo.png" alt="Logo ULIS" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-academic-ink">{student.name}</p>
                <p className="text-sm text-academic-muted">Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội</p>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-7 text-academic-muted">
              Vietnamese Language & Culture Learning Portfolio · 2025-2026
            </p>
          </div>
          <div className="grid gap-3 text-sm text-academic-muted sm:grid-cols-2 md:text-right">
            <div className="flex items-center gap-2 md:justify-end">
              <GraduationCap size={16} className="text-academic-deep-rose" />
              <span>Ngôn Ngữ, Văn hóa Việt Nam và Đông Nam Á</span>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <BookOpenText size={16} className="text-academic-blue" />
              <span>Công nghệ số & AI</span>
            </div>
            <div className="flex items-center gap-2 md:col-span-2 md:justify-end">
              <FileCheck2 size={16} className="text-academic-warning" />
              <span>Báo cáo, minh chứng và rubric được giữ nguyên dữ liệu thật</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
