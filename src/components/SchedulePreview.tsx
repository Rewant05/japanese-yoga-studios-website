import { Link } from '../router';
import { siteData } from '../config/siteData';

export const SchedulePreview = () => {
  // Just show first 3 days for preview
  const previewDays = siteData.schedule.slice(0, 3);

  return (
    <div className="table-wrapper">
      <table className="schedule-table">
        <thead>
          <tr>
            <th>曜日</th>
            <th>時間</th>
            <th>クラス</th>
            <th>担当</th>
            <th>予約</th>
          </tr>
        </thead>
        <tbody>
          {previewDays.flatMap(day => 
            day.classes.map((cls, idx) => (
              <tr key={`${day.day}-${idx}`}>
                {idx === 0 && (
                  <td rowSpan={day.classes.length} style={{ verticalAlign: 'top', fontWeight: 500 }}>
                    {day.day}
                  </td>
                )}
                <td>{cls.time}</td>
                <td>
                  <span style={{ display: 'block', marginBottom: '0.2rem' }}>{cls.name}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-sage)' }}>{cls.level}</span>
                </td>
                <td>{cls.instructor}</td>
                <td>
                  <Link to="/contact" style={{ fontSize: '0.85rem', textDecoration: 'underline' }}>予約する</Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <Link to="/schedule" className="btn btn-outline">すべてのスケジュールを見る</Link>
      </div>
    </div>
  );
};
