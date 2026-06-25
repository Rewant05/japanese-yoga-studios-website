import { SectionHeader } from '../components/SectionHeader';
import { InstructorCard } from '../components/InstructorCard';
import { siteData } from '../config/siteData';

export const Instructors = () => {
  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="インストラクター" subtitle="Instructors">
            <p style={{ textAlign: 'center' }}>
              経験豊かで個性あふれるインストラクターが、<br />
              皆様の心と身体の健康をサポートします。
            </p>
          </SectionHeader>
        </div>
      </div>

      <section className="section-padding container">
        <div className="grid-cols-2" style={{ gap: '6rem 4rem' }}>
          {siteData.instructors.map((inst) => (
            <InstructorCard key={inst.id} {...inst} />
          ))}
        </div>
      </section>
    </div>
  );
};
