export const siteContent = {
  meta: {
    title: '鉄砲屋 - 狩猟・射撃の専門店',
    description: '鉄砲屋は法令に準拠した確かな品揃えと専門知識で、30年以上にわたり狩猟者・射撃競技者の皆様に信頼されてきました。',
    lang: 'ja',
  },
  
  hero: {
    badge: '狩猟・射撃の専門店',
    headline: '信頼と実績で支える、<br />狩猟者のパートナー',
    subtext: '鉄砲屋は法令に準拠した確かな品揃えと専門知識で、30年以上にわたり狩猟者・射撃競技者の皆様に信頼されてきました。',
    cta: {
      text: '在庫確認・ご相談はこちら',
      link: 'https://wa.me/1234567890',
    },
    trustIndicator: '許可証確認済み販売 | 法令遵守',
  },
  
  categories: {
    overline: '取扱商品',
    heading: '専門性の高い品揃え',
    items: [
      {
        icon: 'Target',
        heading: '狩猟用・競技用銃器',
        description: '散弾銃、ライフル銃、空気銃など各種メーカーの銃器を取り揃え。狩猟免許・所持許可証をお持ちの方へ適法に販売いたします。',
        link: '詳しく見る',
      },
      {
        icon: 'Package',
        heading: '弾薬・装弾各種',
        description: '散弾実包、ライフル弾、スラッグ弾、空気銃弾など豊富な在庫。用途に応じた最適な弾薬をご提案いたします。',
        link: '詳しく見る',
      },
      {
        icon: 'Wrench',
        heading: 'メンテナンス・アクセサリー',
        description: 'クリーニングキット、ガンケース、スコープ、照準器など銃器関連用品を幅広く取り扱い。長く安全にご使用いただくためのサポート。',
        link: '詳しく見る',
      },
    ],
  },
  
  trust: {
    overline: '安心と信頼',
    heading: '法令遵守と安全な取引',
    items: [
      {
        icon: 'Shield',
        heading: '所持許可証の確認',
        description: '銃砲刀剣類所持許可証をお持ちのお客様のみへの販売を徹底。法令に基づいた適正な手続きを行います。',
      },
      {
        icon: 'FileCheck',
        heading: '公安委員会許可店',
        description: '都道府県公安委員会の許可を受けた正規販売店として、30年以上の実績と信頼があります。',
      },
      {
        icon: 'Lock',
        heading: '安全管理の徹底',
        description: '保管から販売まで厳格な管理体制を維持。お客様の安全な狩猟・射撃活動をサポートします。',
      },
      {
        icon: 'Users',
        heading: '専門スタッフ対応',
        description: '経験豊富なスタッフが、銃器選びからメンテナンスまで丁寧にアドバイスいたします。',
      },
    ],
  },
  
  process: {
    overline: 'ご購入の流れ',
    heading: '初めての方も安心',
    steps: [
      {
        number: '01',
        heading: 'お問い合わせ',
        description: 'WhatsAppまたはお電話でご希望の商品についてお問い合わせください。在庫状況や価格をご案内いたします。',
      },
      {
        number: '02',
        heading: '許可証の確認',
        description: 'ご来店時に銃砲刀剣類所持許可証を確認させていただきます。有効期限内の許可証が必要です。',
      },
      {
        number: '03',
        heading: '商品のご案内',
        description: '専門スタッフが実物をご覧いただきながら、使用目的に合わせた最適な商品をご提案いたします。',
      },
      {
        number: '04',
        heading: 'お手続き・お渡し',
        description: '必要書類をご記入いただき、お支払い後に商品をお渡しします。アフターサービスについてもご説明いたします。',
      },
    ],
  },
  
  contact: {
    overline: 'お問い合わせ',
    heading: 'ご相談・ご来店予約',
    description: '在庫確認や商品のご相談はWhatsAppが便利です。ご来店の際は事前にご連絡いただけるとスムーズにご案内できます。',
    cta: {
      primary: {
        text: 'WhatsAppで相談する',
        link: 'https://wa.me/1234567890',
      },
      secondary: {
        text: '電話で問い合わせる',
        link: 'tel:+1234567890',
      },
    },
    info: {
      address: '〒XXX-XXXX 都道府県市区町村XX-XX-XX',
      hours: '営業時間：10:00〜18:00（定休日：水曜日）',
      license: '古物商許可証：第XXXXXXXXX号',
    },
  },
  
  footer: {
    companyName: '鉄砲屋',
    tagline: '狩猟・射撃の専門店',
    description: '法令に準拠した確かな品揃えと専門知識で、30年以上にわたり狩猟者・射撃競技者の皆様に信頼されてきました。',
    quickLinks: [
      { text: '取扱商品', href: '#categories' },
      { text: '安心と信頼', href: '#trust' },
      { text: 'ご購入の流れ', href: '#process' },
      { text: 'お問い合わせ', href: '#contact' },
    ],
    contactInfo: {
      whatsapp: 'https://wa.me/1234567890',
      phone: '+1234567890',
      address: '〒XXX-XXXX 都道府県市区町村XX-XX-XX',
      hours: '10:00〜18:00（水曜定休）',
    },
    legal: [
      { text: '特定商取引法に基づく表記', href: '#' },
      { text: 'プライバシーポリシー', href: '#' },
    ],
    copyright: '© 2024 鉄砲屋. All rights reserved.',
  },
} as const;
