import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Bot, CheckCircle2, FileText, Globe2, Heart, Languages, Quote, Sparkles } from 'lucide-react';
import avatarImage from '../../docs/avatar.png';
import avatarImage1 from '../../docs/avatar1.jpg';
import avatarImage3 from '../../docs/avatar3.jpg';

export default function HomeTab() {
  const { student, overview } = portfolioData;

  const profileCards = [
    ['Profile', 'Trọng tâm học tập', 'Tiếng Việt và Văn hoá Việt Nam, văn hóa Việt Nam và năng lực giao tiếp trong môi trường học thuật hiện đại.', Languages],
    ['Objective', 'Mục tiêu học phần', 'Thành thạo công cụ số, biết đánh giá thông tin và sử dụng AI như một trợ lý học tập có trách nhiệm.', Bot],
    ['Purpose', 'Lý do xây dựng portfolio', 'Hệ thống hóa sản phẩm, minh chứng tiến bộ và nhìn lại hành trình phát triển kỹ năng.', Sparkles],
    ['Skills', 'Kỹ năng mũi nhọn', student.skills.join(' · '), Globe2],
  ];

  return (
    <div className="relative z-10 space-y-0">
      <section id="overview" data-reveal className="reveal section-anchor relative pb-20 pt-8 md:pb-28 md:pt-16">
        <Sparkles className="sparkle-dot right-8 top-8 hidden md:block" size={34} strokeWidth={1.2} />
        <Sparkles className="sparkle-dot bottom-20 left-4 hidden md:block" size={24} strokeWidth={1.2} style={{ animationDelay: '1.8s' }} />

        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 pt-4 md:pt-10 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex rounded-lg bg-academic-yellow/70 px-5 py-2 section-kicker text-academic-deep-rose">
                Portfolio / Digital & AI Learning
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-white/55 px-4 py-2 text-sm font-bold text-academic-muted backdrop-blur-xl">
                <CheckCircle2 size={16} />
                2025 - 2026
              </span>
            </div>

            <h1 className="editorial-title mt-8 max-w-4xl text-[3.7rem] text-academic-deep-rose sm:text-7xl lg:text-[6.8rem]">
              <span className="block">Personal portfolio</span>
              <span className="block italic font-light">{student.name}</span>
            </h1>
            <p className="mt-6 max-w-3xl text-wrap font-serif text-2xl italic leading-snug text-academic-warning md:text-[2rem]">
              Vietnamese Language & Culture Learning Portfolio
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-academic-muted">
              {student.bio}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#assignments" className="primary-button inline-flex w-full items-center justify-center gap-3 px-9 py-4 text-sm uppercase sm:w-auto">
                Xem bài tập
                <ArrowRight size={20} />
              </a>
              <a href="#evidence" className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-academic-deep-rose/30 bg-white/35 px-9 py-4 text-sm font-extrabold uppercase tracking-[0.04em] text-academic-deep-rose backdrop-blur-xl transition hover:bg-white/60 active:scale-[0.98] sm:w-auto">
                Mở minh chứng
                <FileText size={19} />
              </a>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-5 border-t border-academic-deep-rose/20 pt-8">
              {[
                ['06', 'Projects'],
                ['12+', 'Evidence items'],
                ['100%', 'Ready'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-serif text-4xl text-academic-deep-rose">{value}</p>
                  <p className="section-kicker mt-1 text-[0.58rem]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="glass-card relative overflow-visible rounded-xl p-5 md:p-6 lg:col-span-5">
            <span className="absolute -right-5 -top-5 text-5xl text-academic-deep-rose/35" aria-hidden="true">✦</span>
            <span className="absolute -bottom-5 -left-4 text-4xl text-academic-warning/30" aria-hidden="true">✦</span>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-academic-ivory ring-1 ring-academic-deep-rose/10">
              <img
                src={avatarImage}
                alt={`Ảnh chân dung ${student.name}`}
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.06]"
              />
              <div className="absolute inset-x-6 bottom-6 rounded-lg border border-white/20 bg-academic-ink/55 p-4 text-white shadow-soft backdrop-blur-md">
                <p className="section-kicker text-white/75">Portfolio owner</p>
                <div className="mt-1 flex items-end justify-between gap-4">
                  <p className="font-serif text-3xl">Vũ Thị Hằng</p>
                  <p className="text-xs font-bold text-white/70">ID: 25040313</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-6 top-24 hidden rounded-lg border border-academic-blue-light/30 bg-white px-6 py-4 shadow-glass xl:block">
              <p className="section-kicker text-[0.56rem]">Affiliation</p>
              <p className="mt-1 text-sm text-academic-muted">ULIS - VNU</p>
            </div>
            <div className="mt-6 space-y-4 px-2">
              <div className="flex items-center justify-between gap-6">
                <span className="section-kicker">Student ID</span>
                <span className="font-serif text-xl text-academic-deep-rose">25040313</span>
              </div>
              <div className="editorial-rule" />
              <div>
                <span className="section-kicker">Affiliation</span>
                <p className="mt-2 text-base text-academic-muted">ULIS - Vietnam National University</p>
              </div>
            </div>
          </aside>
        </div>

        <div data-reveal className="reveal mt-24 grid items-center gap-10 border-t border-academic-deep-rose/10 pt-16 md:grid-cols-2">
          <div className="stitch-card glass-pattern order-2 flex min-h-80 items-center justify-center p-10 text-center md:order-1">
            <div className="relative z-10">
              <Languages className="mx-auto text-academic-deep-rose" size={58} strokeWidth={1.2} />
              <p className="mt-6 font-serif text-3xl italic leading-tight text-academic-deep-rose">
                “Giáo dục là vũ khí mạnh nhất để thay đổi thế giới.”
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="section-kicker">Mục đích & Tầm nhìn</span>
            <h2 className="stitch-title mt-4 text-5xl text-academic-ink md:text-6xl">
              Fusion of Vietnamese Culture & Digital Innovation
            </h2>
            <p className="mt-6 text-lg leading-8 text-academic-muted">
              Portfolio này không chỉ là một kho lưu trữ, mà là hành trình khám phá nơi mỗi bài tập là một bước tiến gần hơn đến sự hoàn thiện bản thân trong kỷ nguyên số.
            </p>
            <div className="mt-8 flex gap-3">
              <span className="h-1 w-12 rounded-full bg-academic-deep-rose" />
              <span className="h-1 w-4 rounded-full bg-academic-border" />
              <span className="h-1 w-4 rounded-full bg-academic-border" />
            </div>
          </div>
        </div>
      </section>

      <section id="profile" className="stitch-section section-anchor relative">
        <Sparkles className="sparkle-dot right-[10%] top-16 hidden md:block" size={25} strokeWidth={1.2} />
        <div data-reveal className="reveal stitch-grid mb-20 items-center">
          <div className="col-span-12 md:col-span-7">
            <span className="section-kicker">Digital learning profile</span>
            <h2 className="stitch-title mt-5 text-5xl text-academic-ink md:text-7xl">Hồ sơ học tập</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-academic-muted md:text-lg">
              Portfolio phản ánh cách kiến thức ngôn ngữ, năng lực số và tư duy học thuật được kết nối thành một quá trình học tập có hệ thống.
            </p>
            <div className="mt-8 rounded-2xl border border-academic-deep-rose/10 bg-white/40 p-6 backdrop-blur-xl md:p-8 relative overflow-hidden">
              <div className="absolute right-4 top-4 text-academic-deep-rose/10" aria-hidden="true">
                <Heart size={48} strokeWidth={1.5} />
              </div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-academic-deep-rose/10 text-academic-deep-rose">
                  <Heart size={14} />
                </span>
                <span className="section-kicker text-academic-deep-rose">Giới thiệu & Sở thích</span>
              </div>
              <p className="text-base leading-8 text-academic-muted font-normal">
                {student.about}
              </p>
            </div>
          </div>
          <figure className="media-frame col-span-12 rounded-lg md:col-span-5">
            <div className="relative z-10 overflow-hidden rounded-lg border border-academic-deep-rose/15 bg-academic-ivory">
              <img src={avatarImage1} alt={`Ảnh hồ sơ ${student.name}`} className="aspect-[4/3] w-full object-cover md:aspect-[4/5]" />
            </div>
          </figure>
        </div>

        <div className="stitch-grid">
          {profileCards.slice(0, 3).map(([label, title, description, Icon]) => (
            <article data-reveal className={`reveal stitch-card p-8 md:col-span-4 ${label === 'Objective' ? 'crimson-panel' : ''}`} key={label}>
              <div className="mb-6 flex items-start justify-between gap-4">
                <span className={`section-kicker ${label === 'Objective' ? 'text-white/80' : ''}`}>{label}</span>
                <Icon className={label === 'Objective' ? 'text-white/80' : 'text-academic-deep-rose'} size={32} strokeWidth={1.4} />
              </div>
              <h3 className={`stitch-title text-3xl ${label === 'Objective' ? 'text-white' : 'text-academic-deep-rose'}`}>{title}</h3>
              <p className={`mt-4 text-base leading-7 ${label === 'Objective' ? 'text-white/85' : 'text-academic-muted'}`}>{description}</p>
            </article>
          ))}

          <blockquote data-reveal className="reveal stitch-card relative overflow-hidden p-8 md:col-span-8 md:p-10">
            <Quote className="absolute right-7 top-7 text-academic-deep-rose/10" size={96} strokeWidth={1.1} />
            <span className="section-kicker">A note</span>
            <p className="mt-6 max-w-3xl font-serif text-3xl italic leading-tight text-academic-ink">
              “Công nghệ không thay thế quá trình tự học, nhưng nếu được sử dụng tỉnh táo, nó giúp người học chủ động hơn.”
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {student.skills.slice(0, 4).map((skill) => <span className="tag" key={skill}>{skill}</span>)}
            </div>
          </blockquote>

          <figure data-reveal className="reveal stitch-card overflow-hidden p-4 md:col-span-4">
            <img src={avatarImage3} alt={`Ảnh hồ sơ ${student.name}`} className="aspect-square w-full rounded-md object-cover" />
          </figure>

          {profileCards.slice(3).map(([label, title, description, Icon]) => (
            <article data-reveal className="reveal stitch-card p-8 md:col-span-6" key={label}>
              <div className="mb-6 flex items-start justify-between gap-4">
                <span className="section-kicker">{label}</span>
                <Icon className="text-academic-deep-rose" size={30} strokeWidth={1.4} />
              </div>
              <h3 className="stitch-title text-3xl text-academic-deep-rose">{title}</h3>
              <p className="mt-4 text-base leading-7 text-academic-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="learning-map" data-reveal className="reveal stitch-section section-anchor relative">
        <Sparkles className="sparkle-dot left-6 top-40 hidden md:block" size={30} strokeWidth={1.2} />
        <Sparkles className="sparkle-dot bottom-20 right-8 hidden md:block" size={24} strokeWidth={1.2} style={{ animationDelay: '2s' }} />
        <div className="stitch-grid mb-20 items-center">
          <div className="col-span-12 md:col-span-6">
            <span className="section-kicker">Learning index</span>
            <h2 className="stitch-title mt-4 text-5xl text-academic-ink md:text-7xl">Bản đồ học tập</h2>
          </div>
          <p className="col-span-12 max-w-md border-l border-academic-deep-rose/15 pl-8 font-serif text-3xl italic leading-tight text-academic-deep-rose md:col-span-5 md:col-start-8 md:text-right">
            Sáu năng lực nền tảng định hướng hành trình học tập và sáu bài thực hành trong portfolio.
          </p>
        </div>
        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <svg className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full opacity-20 lg:block" aria-hidden="true" preserveAspectRatio="none">
            <path className="stagger-line" d="M 70 160 C 270 40, 510 260, 720 150 S 1070 70, 1180 230" fill="none" stroke="#87394e" strokeWidth="2" />
            <path className="stagger-line" d="M 110 530 C 360 640, 680 410, 1110 565" fill="none" stroke="#7c4251" strokeWidth="2" style={{ animationDelay: '500ms' }} />
          </svg>
          {overview.map((item, index) => {
            const Icon = item.icon;
            const offsets = ['', 'lg:translate-y-12', '', 'lg:-translate-y-6', 'lg:translate-y-6', ''];
            return (
              <article data-reveal key={item.id} className={`reveal stitch-card group relative min-h-[270px] overflow-hidden p-8 ${offsets[index]}`}>
                <div className="flex items-start justify-between">
                  <span className="select-none font-serif text-6xl font-bold text-academic-deep-rose/14">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-academic-rose text-academic-deep-rose transition-colors group-hover:bg-academic-deep-rose group-hover:text-white">
                    <Icon size={22} />
                  </span>
                </div>
                <div className="mt-12">
                  <h3 className="stitch-title text-3xl text-academic-ink">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-academic-muted">{item.desc}</p>
                  <div className="mt-8 h-px w-14 bg-academic-blue-light transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
