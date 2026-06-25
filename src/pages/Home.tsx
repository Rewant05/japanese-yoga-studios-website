import { lazy, Suspense, useEffect, useRef, useState, type Ref } from 'react';
import { Hero } from '../components/Hero';
import { SectionHeader } from '../components/SectionHeader';
import { ClassCard } from '../components/ClassCard';
import { InstructorCard } from '../components/InstructorCard';
import { SchedulePreview } from '../components/SchedulePreview';
import { TestimonialCard } from '../components/TestimonialCard';
import { siteData } from '../config/siteData';
import { Link } from '../router';

const BreathScrollExperience = lazy(() =>
  import('../components/BreathScrollExperience').then((module) => ({ default: module.BreathScrollExperience }))
);

const BreathScrollFallback = ({ sectionRef }: { sectionRef?: Ref<HTMLElement> }) => (
  <section
    ref={sectionRef}
    aria-hidden="true"
    style={{
      height: '100vh',
      width: '100%',
      backgroundColor: 'var(--color-bg-ivory)'
    }}
  />
);

const DeferredBreathScrollExperience = () => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      const timeoutId = window.setTimeout(() => setShouldLoad(true), 1500);
      return () => window.clearTimeout(timeoutId);
    }

    let hasLoaded = false;
    const cleanup = () => {
      window.removeEventListener('scroll', loadWhenNearViewport);
      window.removeEventListener('resize', loadWhenNearViewport);
    };
    const loadWhenNearViewport = () => {
      if (section.getBoundingClientRect().top <= window.innerHeight + 420) {
        hasLoaded = true;
        setShouldLoad(true);
        cleanup();
      }
    };

    loadWhenNearViewport();

    if (!hasLoaded) {
      window.addEventListener('scroll', loadWhenNearViewport, { passive: true });
      window.addEventListener('resize', loadWhenNearViewport);
    }

    return cleanup;
  }, []);

  if (!shouldLoad) {
    return <BreathScrollFallback sectionRef={sectionRef} />;
  }

  return (
    <Suspense fallback={<BreathScrollFallback />}>
      <BreathScrollExperience />
    </Suspense>
  );
};

export const Home = () => {
  return (
    <div className="page-enter-active">
      <Hero />

      <section className="section-padding container deferred-section">
        <SectionHeader title="私たちの想い" subtitle="Philosophy">
          <p>
            呼吸庵は、ポーズの美しさを競う場所ではありません。<br />
            深く息を吸い、余分な力を抜き、今日の身体の声に気づくための小さな場所です。
          </p>
          <p style={{ marginTop: '1.5rem' }}>
            忙しい毎日の中で、ほんの少し立ち止まり、<br />
            自分自身を丁寧に扱う時間を持ちませんか。
          </p>
        </SectionHeader>
      </section>

      <DeferredBreathScrollExperience />

      <section className="section-padding container deferred-section">
        <SectionHeader title="クラス" subtitle="Classes" />
        <div className="grid-cols-3">
          {siteData.classes.slice(0, 3).map((cls) => (
            <ClassCard key={cls.id} {...cls} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/classes" className="btn btn-outline">すべてのクラスを見る</Link>
        </div>
      </section>

      <section className="section-padding deferred-section" style={{ backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="インストラクター" subtitle="Instructors" />
          <div className="grid-cols-2">
            {siteData.instructors.slice(0, 2).map((inst) => (
              <InstructorCard key={inst.id} {...inst} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/instructors" className="btn btn-outline" style={{ backgroundColor: 'transparent', borderColor: 'var(--color-text-charcoal)' }}>
              インストラクター紹介
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding container deferred-section">
        <SectionHeader title="スケジュール" subtitle="Schedule" />
        <SchedulePreview />
      </section>

      <section className="section-padding container deferred-section">
        <SectionHeader title="生徒様の声" subtitle="Testimonials" />
        <div className="grid-cols-3">
          {siteData.testimonials.map((t, idx) => (
            <TestimonialCard key={idx} text={t.text} author={t.author} />
          ))}
        </div>
      </section>

      <section className="section-padding deferred-section" style={{ backgroundColor: 'var(--color-text-charcoal)', color: 'var(--color-bg-ivory)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', color: 'var(--color-bg-ivory)' }}>
              まずは体験レッスンへ
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '3rem', opacity: 0.9 }}>
              {siteData.trialLessonPrice}で、実際のクラスを体験いただけます。<br />
              ヨガマットは無料でレンタルしております。
            </p>
            <Link to="/contact" className="btn" style={{ backgroundColor: 'var(--color-bg-ivory)', color: 'var(--color-text-charcoal)', borderColor: 'var(--color-bg-ivory)' }}>
              体験レッスンを予約する
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
