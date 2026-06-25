import { SectionHeader } from '../components/SectionHeader';
import { siteData } from '../config/siteData';

export const About = () => {
  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="私たちについて" subtitle="About Us" />
        </div>
      </div>

      <section className="section-padding container">
        <div className="grid-cols-2" style={{ alignItems: 'center', gap: '4rem' }}>
          <div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>呼吸を整え、日々をしなやかに。</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              {siteData.studioName}は、自由が丘の静かな裏通りに佇む小さなヨガスタジオです。
              木の温もりと柔らかな自然光に包まれた空間で、日常の喧騒から離れ、自分自身と向き合う時間を提供します。
            </p>
            <p>
              私たちは、アクロバティックなポーズの完成度よりも、今ここにある呼吸の深さと、
              身体の細やかな感覚に気づくことを大切にしています。
            </p>
          </div>
          <div
            style={{ width: '100%', aspectRatio: '4/3', backgroundColor: 'var(--color-bg-sand)', overflow: 'hidden' }}
          >
            <img 
              src="/images/about_studio_1782198834849.webp" 
              alt="スタジオ風景" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      <section className="section-padding container">
        <SectionHeader title="呼吸庵の3つの特徴" />
        <div className="grid-cols-3">
          {[
            { title: "少人数制の丁寧な指導", desc: "最大8名までの少人数制クラス。一人ひとりの骨格や柔軟性、その日の体調に合わせたアジャストメント（ポーズの調整）を行います。" },
            { title: "初心者にも優しい環境", desc: "ヨガが全く初めての方や、身体が硬い方に向けた基礎クラスを充実させています。無理なく安全に続けられるサポート体制を整えています。" },
            { title: "呼吸とマインドフルネス", desc: "単なるエクササイズではなく、呼吸法と瞑想を取り入れることで、自律神経を整え、心身の深いリラクゼーションをもたらします。" }
          ].map((feature, idx) => (
            <div 
              key={idx}
              style={{ padding: '2rem', backgroundColor: 'var(--color-bg-ivory)', border: '1px solid var(--color-accent-clay)' }}
            >
              <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{feature.title}</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
