import { SectionHeader } from '../components/SectionHeader';
import { siteData } from '../config/siteData';

export const PrivacyPolicy = () => {
  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="プライバシーポリシー" subtitle="Privacy Policy" />
        </div>
      </div>

      <section className="section-padding container">
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          <p>
            {siteData.studioName}（以下「当スタジオ」）は、お客様の個人情報保護の重要性について認識し、個人情報の保護に関する法律（以下「個人情報保護法」）を遵守すると共に、以下のプライバシーポリシー（以下「本ポリシー」）に従い、適切な取扱い及び保護に努めます。
          </p>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>1. 個人情報の取得について</h3>
            <p>当スタジオは、適法かつ公正な手段によって、個人情報を取得いたします。主に体験レッスンのご予約、お問い合わせ、会員登録の際に、氏名、メールアドレス、電話番号、ヨガの経験等の情報を収集いたします。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>2. 利用目的</h3>
            <p>当スタジオは、取得した個人情報を以下の目的で利用いたします。</p>
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>レッスンの予約管理およびご本人確認のため</li>
              <li>お問い合わせに対する回答のため</li>
              <li>当スタジオのサービス、イベント、休講等の情報提供のため</li>
              <li>サービス向上のためのアンケート調査等を実施するため</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>3. レッスン予約情報の管理</h3>
            <p>ご予約時に入力いただいた健康状態やヨガの経験に関する情報は、インストラクターが安全かつ適切なレッスンを提供するためにのみ共有・利用され、厳重に管理されます。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>4. 第三者提供について</h3>
            <p>当スタジオは、個人情報保護法等の法令に定めのある場合を除き、個人情報をあらかじめご本人の同意を得ることなく、第三者に提供致しません。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>5. 安全管理</h3>
            <p>当スタジオは、個人情報の紛失、破壊、改ざん及び漏洩などのリスクに対して、個人情報の安全管理が図られるよう、当スタジオの従業員に対し、必要かつ適切な監督を行います。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>6. Cookieの利用</h3>
            <p>当ウェブサイトでは、利用状況を把握するためにCookieを使用する場合があります。これにより個人を特定できる情報の収集を行えるものではなく、お客様のプライバシーを侵害するものではありません。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>7. お問い合わせ窓口</h3>
            <p>個人情報の取扱いに関するお問い合わせは、下記の窓口までお願いいたします。</p>
            <p style={{ marginTop: '0.5rem' }}>
              {siteData.studioName}<br />
              Email: {siteData.email}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>8. 改定について</h3>
            <p>当スタジオは、本ポリシーを適宜見直し、継続的な改善に努めます。重要な変更がある場合には、当ウェブサイト上でお知らせいたします。</p>
          </div>

        </div>
      </section>
    </div>
  );
};
