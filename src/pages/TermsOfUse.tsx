import { SectionHeader } from '../components/SectionHeader';
import { siteData } from '../config/siteData';

export const TermsOfUse = () => {
  return (
    <div className="page-enter-active">
      <div style={{ paddingTop: 'var(--page-hero-padding-top)', paddingBottom: 'var(--page-hero-padding-bottom)', backgroundColor: 'var(--color-bg-sage)' }}>
        <div className="container">
          <SectionHeader title="利用規約" subtitle="Terms of Use" />
        </div>
      </div>

      <section className="section-padding container">
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          <p>
            この利用規約（以下「本規約」）は、{siteData.studioName}（以下「当スタジオ」）が提供するサービス（以下「本サービス」）の利用条件を定めるものです。ご利用される皆様（以下「利用者」）には、本規約に従って本サービスをご利用いただきます。
          </p>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>1. サービスの利用条件</h3>
            <p>利用者は、当スタジオの理念に賛同し、他の利用者と調和を保ちながら本サービスを利用するものとします。以下に該当する方は、施設のご利用をお断りする場合があります。</p>
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>医師から運動を禁じられている方</li>
              <li>伝染病、その他他人に伝染または感染するおそれのある疾病を有している方</li>
              <li>暴力団等反社会的勢力に関係している方</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>2. レッスン予約について</h3>
            <p>レッスンの予約は、ウェブサイト、または受付にて承ります。各クラスには定員（最大8名）があるため、先着順とさせていただきます。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>3. キャンセルについて</h3>
            <p>ご予約のキャンセルは、前日の20:00までにお願いいたします。それ以降のキャンセル、または無断キャンセルの場合、キャンセル料としてレッスン1回分の料金を申し受ける場合がございます。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>4. 体調管理について</h3>
            <p>利用者は自己の責任において体調管理を行うものとします。レッスン中に体調の異変を感じた場合は、速やかにインストラクターに申し出てください。当スタジオは、レッスン中の怪我や病気について、当スタジオの故意または重大な過失による場合を除き、一切の責任を負いません。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>5. 禁止事項</h3>
            <p>利用者は、本サービスの利用にあたり、以下の行為をしてはなりません。</p>
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>他の利用者、インストラクターへの迷惑行為、または不快感を与える行為</li>
              <li>スタジオ内での無許可の撮影、録音</li>
              <li>スタジオ内での物品販売、勧誘行為</li>
              <li>法令または公序良俗に違反する行為</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>6. 免責事項</h3>
            <p>当スタジオは、施設内での所持品の紛失や盗難、利用者間でのトラブルについて、一切の責任を負いません。貴重品の管理は各自の責任において行ってください。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>7. 知的財産権</h3>
            <p>当ウェブサイト及び当スタジオが提供するすべてのコンテンツ（テキスト、画像、ロゴ等）に関する知的財産権は、当スタジオまたは正当な権利者に帰属します。無断での複製、転用は禁じます。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>8. 準拠法</h3>
            <p>本規約の解釈にあたっては、日本法を準拠法とします。本サービスに関して紛争が生じた場合には、当スタジオの本店所在地を管轄する裁判所を専属的合意管轄とします。</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-accent-clay)', paddingBottom: '0.5rem' }}>9. お問い合わせ</h3>
            <p>本規約に関するお問い合わせは、下記の窓口までお願いいたします。</p>
            <p style={{ marginTop: '0.5rem' }}>
              {siteData.studioName}<br />
              Email: {siteData.email}
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};
