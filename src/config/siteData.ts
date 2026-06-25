export const siteData = {
  studioName: "呼吸庵ヨガスタジオ",
  romanizedName: "Kokyū-an Yoga Studio",
  tagline: "呼吸を整え、日々をしなやかに。",
  address: "東京都目黒区自由が丘2-11-8 風音ビル 3F",
  phone: "03-5726-4189",
  email: "hello@kokyuan-yoga.jp",
  businessHours: "平日 7:00〜21:00 / 土日 8:00〜18:00",
  trialLessonPrice: "初回体験 2,000円",
  socials: {
    instagram: "https://instagram.com/kokyuan.yoga",
  },
  navLinks: [
    { name: "私たちについて", path: "/about" },
    { name: "クラス", path: "/classes" },
    { name: "インストラクター", path: "/instructors" },
    { name: "スケジュール", path: "/schedule" },
    { name: "お問い合わせ", path: "/contact" },
  ],
  footerLinks: [
    { name: "プライバシーポリシー", path: "/privacy-policy" },
    { name: "利用規約", path: "/terms-of-use" },
  ],
  classes: [
    {
      id: "class-1",
      name: "朝のリセットヨガ",
      difficulty: "★☆☆",
      duration: "60分",
      audience: "初心者、朝から体を動かしたい方",
      description: "一日の始まりに深い呼吸を送り込み、心身を目覚めさせます。凝り固まった体をゆっくりとほぐし、ポジティブなエネルギーで一日をスタートします。",
      benefits: "血行促進、自律神経の調整、集中力アップ",
    },
    {
      id: "class-2",
      name: "はじめてのヨガ",
      difficulty: "★☆☆",
      duration: "60分",
      audience: "ヨガ未経験者、基礎から学びたい方",
      description: "ヨガの基本となる呼吸法と代表的なポーズを一つずつ丁寧に行います。身体が硬い方でも無理なく参加できるクラスです。",
      benefits: "柔軟性向上、ストレス解消、基礎体力作り",
    },
    {
      id: "class-3",
      name: "呼吸と瞑想",
      difficulty: "★★☆",
      duration: "45分",
      audience: "ストレスを感じている方、心を落ち着かせたい方",
      description: "座学を取り入れながら、様々な呼吸法とマインドフルネス瞑想を実践します。頭の中をクリアにし、今ここにある感覚に意識を向けます。",
      benefits: "不眠解消、ストレス緩和、マインドフルネス",
    },
    {
      id: "class-4",
      name: "肩こり改善ヨガ",
      difficulty: "★★☆",
      duration: "60分",
      audience: "デスクワークの方、肩・首の凝りが気になる方",
      description: "肩甲骨周辺や首、背中の筋肉にアプローチするポーズを中心に構成。深い呼吸とともに、上半身の緊張を解きほぐします。",
      benefits: "肩こり・首こり解消、姿勢改善、疲労回復",
    },
    {
      id: "class-5",
      name: "夜のリラックスフロー",
      difficulty: "★★☆",
      duration: "75分",
      audience: "一日の疲れを取りたい方、良質な睡眠を取りたい方",
      description: "心地よい音楽とともに、流れるようにポーズをつなげていきます。最後は長めのシャバーサナ（お休みのポーズ）で深いリラクゼーションへと導きます。",
      benefits: "リラックス効果、安眠、デトックス",
    },
    {
      id: "class-6",
      name: "産後リカバリーヨガ",
      difficulty: "★☆☆",
      duration: "60分",
      audience: "産後2ヶ月以降のお母様（赤ちゃん同伴可）",
      description: "出産でダメージを受けた骨盤底筋群の回復や、授乳・抱っこによる肩こり腰痛のケアを中心に行います。ママ同士の交流の場にもなっています。",
      benefits: "骨盤調整、体幹強化、リフレッシュ",
    },
  ],
  instructors: [
    {
      id: "inst-1",
      name: "森下 葵",
      specialty: "呼吸法・やさしいヨガ",
      profile: "大手ヨガスタジオで10年指導後、呼吸庵の立ち上げに参画。インドで伝統的な呼吸法と瞑想を学ぶ。",
      style: "一人ひとりの呼吸のペースに合わせた、穏やかで包み込むようなレッスン。",
      message: "ヨガはポーズの完成度ではなく、自分自身と向き合う時間です。呼吸を通じて、心と体を繋げる心地よさを一緒に味わいましょう。",
      image: "/images/instructor_1_1782198847119.webp"
    },
    {
      id: "inst-2",
      name: "高瀬 凛",
      specialty: "フローヨガ・姿勢改善",
      profile: "元ダンサー。怪我を機にヨガと出会い、解剖学に基づく安全な身体の使い方を追求している。",
      style: "流れるような動きの中で、正しく身体を使う意識を高めるダイナミックかつ繊細なクラス。",
      message: "身体の小さな変化に気づくことが、健やかな日々への第一歩です。無理なく、でも少しだけチャレンジする楽しさを共有したいです。",
      image: "/images/instructor_2_1782198859685.webp"
    },
    {
      id: "inst-3",
      name: "白石 麻衣",
      specialty: "瞑想・リストラティブ",
      profile: "マインドフルネス瞑想指導者。現代社会で忙しく働く人々のためのリラクゼーションプログラムを開発。",
      style: "ボルスターやブランケットを多用し、完全に身体を預けることで深い休息へと導く。",
      message: "「何もしない時間」は、現代人にとって最も贅沢で必要なものです。心身をゆるめ、ただ「在る」ことを楽しみましょう。",
      image: "/images/instructor_3_1782198876644.webp"
    },
    {
      id: "inst-4",
      name: "中村 晴香",
      specialty: "産後ケア・初心者サポート",
      profile: "二児の母。自身の産後ケアの経験から、女性のライフステージに寄り添うヨガを提案。",
      style: "和やかな雰囲気の中で、初心者や身体が硬い方でも安心して参加できる丁寧な指導。",
      message: "初めてヨガマットの上に立つ時の緊張感を、安心感に変えるお手伝いをします。自分のための優しい時間を過ごしてください。",
      image: "/images/instructor_4_1782198893348.webp"
    },
  ],
  schedule: [
    {
      day: "月曜日",
      classes: [
        { time: "07:30 - 08:30", name: "朝のリセットヨガ", instructor: "森下 葵", level: "★☆☆" },
        { time: "10:00 - 11:00", name: "はじめてのヨガ", instructor: "中村 晴香", level: "★☆☆" },
        { time: "19:00 - 20:00", name: "肩こり改善ヨガ", instructor: "高瀬 凛", level: "★★☆" },
      ]
    },
    {
      day: "火曜日",
      classes: [
        { time: "10:00 - 11:00", name: "呼吸と瞑想", instructor: "白石 麻衣", level: "★★☆" },
        { time: "13:30 - 14:30", name: "産後リカバリーヨガ", instructor: "中村 晴香", level: "★☆☆" },
        { time: "19:30 - 20:45", name: "夜のリラックスフロー", instructor: "高瀬 凛", level: "★★☆" },
      ]
    },
    {
      day: "水曜日",
      classes: [
        { time: "07:30 - 08:30", name: "朝のリセットヨガ", instructor: "森下 葵", level: "★☆☆" },
        { time: "14:00 - 15:00", name: "はじめてのヨガ", instructor: "中村 晴香", level: "★☆☆" },
        { time: "19:00 - 20:00", name: "呼吸と瞑想", instructor: "白石 麻衣", level: "★★☆" },
      ]
    },
    {
      day: "木曜日",
      classes: [
        { time: "10:00 - 11:00", name: "肩こり改善ヨガ", instructor: "高瀬 凛", level: "★★☆" },
        { time: "18:30 - 19:30", name: "はじめてのヨガ", instructor: "森下 葵", level: "★☆☆" },
        { time: "20:00 - 21:15", name: "夜のリラックスフロー", instructor: "高瀬 凛", level: "★★☆" },
      ]
    },
    {
      day: "金曜日",
      classes: [
        { time: "07:30 - 08:30", name: "朝のリセットヨガ", instructor: "森下 葵", level: "★☆☆" },
        { time: "13:30 - 14:30", name: "産後リカバリーヨガ", instructor: "中村 晴香", level: "★☆☆" },
        { time: "19:00 - 20:00", name: "呼吸と瞑想", instructor: "白石 麻衣", level: "★★☆" },
      ]
    },
    {
      day: "土曜日",
      classes: [
        { time: "08:00 - 09:00", name: "朝のリセットヨガ", instructor: "森下 葵", level: "★☆☆" },
        { time: "10:30 - 11:30", name: "肩こり改善ヨガ", instructor: "高瀬 凛", level: "★★☆" },
        { time: "13:00 - 14:00", name: "はじめてのヨガ", instructor: "中村 晴香", level: "★☆☆" },
        { time: "15:00 - 16:15", name: "夜のリラックスフロー", instructor: "白石 麻衣", level: "★★☆" },
      ]
    },
    {
      day: "日曜日",
      classes: [
        { time: "08:00 - 09:00", name: "呼吸と瞑想", instructor: "白石 麻衣", level: "★★☆" },
        { time: "10:30 - 11:30", name: "はじめてのヨガ", instructor: "森下 葵", level: "★☆☆" },
        { time: "13:00 - 14:00", name: "肩こり改善ヨガ", instructor: "高瀬 凛", level: "★★☆" },
      ]
    }
  ],
  testimonials: [
    {
      text: "ずっと敷居が高いと感じていたヨガですが、呼吸庵さんは初心者でも気負わず通える温かい雰囲気があります。先生の優しい声かけに、いつも心が解かれています。",
      author: "Y.S様 (30代女性)"
    },
    {
      text: "仕事のストレスで浅くなっていた呼吸が、ここに通うようになってから深く穏やかになりました。スタジオに入った瞬間に感じる静けさが気に入っています。",
      author: "M.K様 (40代男性)"
    },
    {
      text: "産後のリカバリーで通い始めました。少人数制なので、その日の体調に合わせて細やかにサポートしていただけるのがありがたいです。",
      author: "A.H様 (30代女性)"
    }
  ],
  faqs: [
    {
      question: "ヨガは全くの初めてですが大丈夫ですか？",
      answer: "はい、全く問題ありません。「はじめてのヨガ」や「呼吸と瞑想」など、初心者の方でも安心してご参加いただけるクラスを多くご用意しております。"
    },
    {
      question: "身体が硬いのですが、参加できますか？",
      answer: "身体が硬い方にこそ、ヨガはおすすめです。ポーズの完成度を競うのではなく、ご自身の身体の感覚に意識を向けることを大切にしていますので、無理なくご自分のペースで進めていただけます。"
    },
    {
      question: "体験レッスンに必要な持ち物はありますか？",
      answer: "動きやすい服装、汗拭きタオル、お飲み物をご持参ください。ヨガマットは無料でレンタルしております。"
    },
    {
      question: "男性も参加できますか？",
      answer: "はい、すべてのクラスに男性もご参加いただけます。ご夫婦やカップルで通われている方もいらっしゃいます。"
    }
  ]
};
