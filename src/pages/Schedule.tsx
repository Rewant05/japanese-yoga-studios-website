import { SectionHeader } from '../components/SectionHeader';
import { siteData } from '../config/siteData';
import { Link } from '../router';

export const Schedule = () => {
  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="スケジュール" subtitle="Schedule" />
        </div>
      </div>

      <section className="section-padding container">
        <div className="table-wrapper">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>曜日</th>
                <th>時間</th>
                <th>クラス</th>
                <th>担当</th>
                <th>レベル</th>
                <th>予約</th>
              </tr>
            </thead>
            <tbody>
              {siteData.schedule.flatMap(day => 
                day.classes.map((cls, idx) => (
                  <tr key={`${day.day}-${idx}`}>
                    {idx === 0 && (
                      <td rowSpan={day.classes.length} style={{ verticalAlign: 'top', fontWeight: 500, fontSize: '1.1rem', paddingTop: '1.5rem' }}>
                        {day.day}
                      </td>
                    )}
                    <td style={{ paddingTop: idx === 0 ? '1.5rem' : '1rem' }}>{cls.time}</td>
                    <td style={{ paddingTop: idx === 0 ? '1.5rem' : '1rem' }}>
                      <span style={{ display: 'block', fontWeight: 500 }}>{cls.name}</span>
                    </td>
                    <td style={{ paddingTop: idx === 0 ? '1.5rem' : '1rem' }}>{cls.instructor}</td>
                    <td style={{ paddingTop: idx === 0 ? '1.5rem' : '1rem', color: 'var(--color-accent-sage)', letterSpacing: '0.1em' }}>{cls.level}</td>
                    <td style={{ paddingTop: idx === 0 ? '1.5rem' : '1rem' }}>
                      <Link to="/contact" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>予約</Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '4rem', padding: '2rem', backgroundColor: 'var(--color-bg-sand)', borderRadius: '4px' }}>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>レッスンのご案内</h4>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            <li>★☆☆：初心者・未経験者向け。運動量が少なく、リラックス重視のクラス。</li>
            <li>★★☆：初級〜中級者向け。基本的なポーズを流れるように行うクラス。</li>
            <li>ドアオープンはレッスン開始の15分前です。開始5分前までにはスタジオにお入りください。</li>
            <li>キャンセルは前日の20:00までにお願いいたします。</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
