import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { siteData } from '../config/siteData';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: '体験レッスンについて',
    date: '',
    experience: '未経験',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('お問い合わせを受け付けました。（デモ）');
  };

  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="お問い合わせ・ご予約" subtitle="Contact & Booking" />
        </div>
      </div>

      <section className="section-padding container">
        <div className="grid-cols-2" style={{ gap: '4rem' }}>
          
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>スタジオ情報</h3>
            <p style={{ marginBottom: '2rem', lineHeight: 2 }}>
              {siteData.studioName}<br />
              〒152-0035<br />
              {siteData.address}<br />
              TEL: {siteData.phone}<br />
              Email: {siteData.email}
            </p>
            
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>営業時間</h4>
            <p style={{ marginBottom: '2rem' }}>{siteData.businessHours}</p>

            <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>アクセス</h4>
            <p style={{ marginBottom: '1.5rem' }}>
              東急東横線・大井町線「自由が丘駅」正面口より徒歩5分。<br />
              ※専用駐車場はございません。お近くのコインパーキングをご利用ください。
            </p>
            
            <div style={{ width: '100%', aspectRatio: '16/9', backgroundColor: 'var(--color-bg-sand)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              地図
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>お問い合わせフォーム</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">お名前 <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="text" 
                  id="name" 
                  className="form-control" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">メールアドレス <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="email" 
                  id="email" 
                  className="form-control" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="type">お問い合わせ種別</label>
                <select 
                  id="type" 
                  className="form-control"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <option>体験レッスンについて</option>
                  <option>クラスについて</option>
                  <option>料金について</option>
                  <option>法人・イベント依頼</option>
                  <option>その他</option>
                </select>
              </div>

              {(formData.type === '体験レッスンについて') && (
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="date">体験希望日</label>
                    <input 
                      type="date" 
                      id="date" 
                      className="form-control"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="experience">ヨガの経験</label>
                    <select 
                      id="experience" 
                      className="form-control"
                      value={formData.experience}
                      onChange={e => setFormData({...formData, experience: e.target.value})}
                    >
                      <option>未経験</option>
                      <option>1年未満</option>
                      <option>1年以上〜3年未満</option>
                      <option>3年以上</option>
                    </select>
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="message">メッセージ</label>
                <textarea 
                  id="message" 
                  className="form-control"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
                送信する
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};
