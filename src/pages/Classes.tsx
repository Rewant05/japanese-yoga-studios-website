import { SectionHeader } from '../components/SectionHeader';
import { ClassCard } from '../components/ClassCard';
import { siteData } from '../config/siteData';

export const Classes = () => {
  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="クラス" subtitle="Classes">
            <p style={{ textAlign: 'center' }}>
              目的や経験に合わせて選べる多彩なプログラムをご用意しています。<br />
              初心者の方から、より深めたい方まで、ご自身のペースでご参加ください。
            </p>
          </SectionHeader>
        </div>
      </div>

      <section className="section-padding container">
        <div className="grid-cols-3">
          {siteData.classes.map((cls) => (
            <ClassCard key={cls.id} {...cls} />
          ))}
        </div>
      </section>
    </div>
  );
};
