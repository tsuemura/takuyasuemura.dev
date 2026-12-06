export type Lang = "en" | "ja"

/** A string in both languages. `ja` falls back to `en` when omitted. */
export type L = { en: string; ja?: string }

export const t = (value: L, lang: Lang) => (lang === "ja" ? value.ja ?? value.en : value.en)

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** Formats "YYYY-MM" as "Jul 2024" or "2024年7月". */
export const formatMonth = (date: string, lang: Lang) => {
  const [year, month] = date.split("-").map(Number)
  return lang === "ja" ? `${year}年${month}月` : `${MONTHS[month - 1]} ${year}`
}

export const text = {
  pageTitle: {
    en: "Takuya Suemura - Software Engineer / Test Automation Specialist",
    ja: "末村 拓也 - Software Engineer / Test Automation Specialist",
  },
  pageDescription: {
    en: "Software engineer specializing in test automation, quality assurance, DevOps, and Scrum. Author of 「テスト自動化実践ガイド」 (A Practical Guide to Test Automation).",
    ja: "テスト自動化、品質保証、DevOps、スクラムを専門とするソフトウェアエンジニア。「テスト自動化実践ガイド」著者。",
  },
  name: { en: "Takuya Suemura", ja: "末村 拓也" },
  tagline: { en: "Software Engineer / Test Automation Specialist" },
  workExperience: { en: "Work Experience", ja: "職歴" },
  publications: { en: "Publications & Talks", ja: "執筆・登壇" },
  combinedHeading: { en: "Work Experience, Publications & Talks", ja: "職歴・執筆・登壇" },
  contact: { en: "Contact", ja: "連絡先" },
  present: { en: "Present", ja: "現在" },
  work: { en: "Work", ja: "職歴" },
} satisfies Record<string, L>

export type Kind = "Book" | "Talk" | "Invited Talk" | "Moderator" | "Article"

export const kindLabel: Record<Kind, L> = {
  Book: { en: "Book", ja: "書籍" },
  Talk: { en: "Talk", ja: "登壇" },
  "Invited Talk": { en: "Invited Talk", ja: "招待講演" },
  Moderator: { en: "Moderator", ja: "モデレーター" },
  Article: { en: "Article", ja: "記事" },
}

export type Experience = {
  year: number
  title: string
  company: string
  /** "YYYY-MM" */
  start: string
  /** "YYYY-MM"; omitted for the current role */
  end?: string
  description: L
}

export type Publication = {
  year: number
  /** "YYYY-MM" */
  date: string
  /** Replaces the formatted `date`, e.g. for a date range */
  dateLabel?: L
  kind: Kind
  /** Books and featured items render as cards; the rest as a compact list. */
  featured?: boolean
  /** `ja` is the original title; `en` is a translation unless the original is English. */
  title: L
  /** Event, site, or publisher */
  venue: L
  /** Authors and translators of a book */
  credit?: L
  description?: L
  href?: string
  image?: string
  /** Speaker Deck stars and views, event registrants, co-speakers, and article likes */
  stats?: { stars?: number; views?: string; attendees?: string; with?: L; likes?: number }
}

/** Newest first. */
export const experiences: Experience[] = [
  {
    year: 2026,
    title: "Software Engineer in Test",
    company: "Ubie",
    start: "2026-02",
    description: {
      en: "Responsible for verification across the Software Factory.",
      ja: "Software Factoryにおける検証部分全般",
    },
  },
  {
    year: 2024,
    title: "Quality Evangelist",
    company: "Autify",
    start: "2024-08",
    end: "2026-01",
    description: {
      en: "Advocating for software quality and driving the adoption of test automation.",
      ja: "品質保証の啓蒙活動とテスト自動化の推進",
    },
  },
  {
    year: 2021,
    title: "Senior Technical Support Engineer",
    company: "Autify",
    start: "2021-08",
    end: "2024-08",
    description: {
      en: "Launched and ran the technical support team.",
      ja: "テクニカルサポートチームの立ち上げと運営",
    },
  },
  {
    year: 2019,
    title: "Test Automation Engineer",
    company: "Autify",
    start: "2019-08",
    end: "2021-08",
    description: {
      en: "Implemented and improved test automation.",
      ja: "テスト自動化の実装と改善",
    },
  },
  {
    year: 2017,
    title: "QA Engineer / Logistics Engineer",
    company: "OPENLOGI",
    start: "2017-10",
    end: "2019-08",
    description: {
      en: "Built the QA process and the automated testing infrastructure.",
      ja: "品質保証プロセスの構築と自動テストインフラの整備",
    },
  },
]

const SD = "https://speakerdeck.com/tsuemura/"
const QIITA = "https://qiita.com/tsuemura/items/"
const QIITA_VENUE = { en: "Qiita" }
const ZENN_VENUE = { en: "Zenn" }
const FINDY_VENUE = { en: "Findy" }

/** Books, talks and articles share one list, newest first within each year. */
export const publications: Publication[] = [
  {
    year: 2026,
    date: "2026-12",
    kind: "Article",
    featured: true,
    title: {
      en: '"e2e": An E2E Test Automation Framework for the Age of AI Agents',
      ja: 'AIエージェント時代のE2E自動テストフレームワーク "e2e" について',
    },
    venue: ZENN_VENUE,
    stats: { likes: 181 },
    href: "https://zenn.dev/ubie_dev/articles/81194bee65de6a",
  },
  {
    year: 2026,
    date: "2026-12",
    kind: "Article",
    title: {
      en: "Running e2e on a Claude Code Subscription",
      ja: "Claude Code のサブスクリプションで e2e を動かす",
    },
    venue: ZENN_VENUE,
    stats: { likes: 42 },
    href: "https://zenn.dev/ubie_dev/articles/ec5badae9082af",
  },
  {
    year: 2026,
    date: "2026-11",
    kind: "Talk",
    title: {
      en: "Keeping Browsers Compatible: What You Can Do Besides Cross-Browser Testing",
      ja: "ブラウザ互換性を保つために クロスブラウザテスト以外にできること",
    },
    venue: { en: "QA Test Talk Vol.9" },
    href: SD + "gokansei-o-tamotsu-tame-ni-igai-ni-dekiru-koto",
  },
  {
    year: 2026,
    date: "2026-04",
    kind: "Talk",
    title: {
      en: "Ask Ubie's May and Suemura: How QA Engineers Can Accelerate AI",
      ja: "UbieのMayさんと末村さんに聞く！ AIを加速させるQAエンジニアの在り方とは",
    },
    venue: FINDY_VENUE,
    href: "https://findy.connpass.com/event/387330/",
  },
  {
    year: 2026,
    date: "2026-03",
    kind: "Talk",
    title: { en: "Breaking Your System", ja: "あなたのシステムの壊し方" },
    venue: { en: "JaSST'26 Tokyo" },
    href: SD + "breaking-your-system",
  },
  {
    year: 2026,
    date: "2026-03",
    kind: "Talk",
    title: {
      en: "Does Problem-Based Learning Work for QA Engineers? Reflections on Two Rounds of the QA Seminar",
      ja: "QA エンジニアに対しての課題解決型教育は効果があるのか？ 〜 QA ゼミ全 2 回を通した考察 〜",
    },
    venue: { en: "JaSST'26 Tokyo" },
    href: "https://jasst.jp/tokyo/26-about/",
  },
  {
    year: 2025,
    date: "2025-07",
    kind: "Book",
    title: {
      en: "Full Stack Testing (Japanese edition)",
      ja: "フルスタックテスティング 10のテスト手法で実践する高品質ソフトウェア開発",
    },
    credit: {
      en: "By Gayathri Mohan · Translated by Takuya Suemura, 堀明子, and 松浦隼人",
      ja: "原著：Gayathri Mohan · 翻訳：末村拓也、堀明子、松浦隼人",
    },
    venue: { en: "Shoeisha", ja: "翔泳社" },
    description: {
      en: "Japanese translation of a comprehensive guide to ten testing practices for building high-quality software, from exploratory and automated testing to performance, security, accessibility, and mobile testing.",
      ja: "高品質なソフトウェア開発のための10の包括的なテスト手法を網羅。手動探索テスト、自動テスト、継続的テスト、データテスト、ビジュアルテスト、パフォーマンステスト、セキュリティテスト、アクセシビリティテスト、横断機能要件テスト、モバイルテストなど、現代のソフトウェア開発に必要なテスト知識を体系的に習得できる456ページの専門書。",
    },
    href: "https://www.shoeisha.co.jp/book/detail/9784798190471",
    image: "https://www.seshop.com/static/images/product/26980/L.png",
  },
  {
    year: 2025,
    date: "2025-03",
    kind: "Talk",
    featured: true,
    title: {
      en: "Readable Test Code: How to Write Test Code That Is Easy to Maintain",
      ja: "リーダブルテストコード 〜メンテナンスしやすいテストコードを作成する方法を考える〜",
    },
    venue: { en: "JaSST'25 Tokyo" },
    stats: { with: { en: "Takuto Wada (t-wada), Yuya Kazama", ja: "和田 卓人 (t-wada)、風間 裕也" } },
    href: "https://jasst.jp/tokyo/25-about/",
  },
  {
    year: 2025,
    date: "2025-02",
    kind: "Talk",
    featured: true,
    title: {
      en: "What Happened in the World of Automated Testing over the Past Five Years",
      ja: "自動テストの世界に、この5年間で起きたこと",
    },
    venue: { en: "Developer Summit 2025" },
    href: "https://speakerdeck.com/autifyhq/things-happened-in-5-years-in-the-testing-automation-world",
  },
  {
    year: 2025,
    date: "2025-10",
    kind: "Talk",
    title: {
      en: "How Can We Create a Future Where AI Does Quality Assurance?",
      ja: "AIが品質保証をする未来はどうすれば創れる？",
    },
    venue: { en: "JaSST Online Gerbera" },
    href: "https://jasst.jp/online/gerbera-about/",
  },
  {
    year: 2025,
    date: "2025-07",
    kind: "Talk",
    title: {
      en: "Hints for Multi-Layered Test Design from Full Stack Testing",
      ja: "”フルスタックテスティング”で掴む 現場で活かす多層テスト設計のヒント",
    },
    venue: FINDY_VENUE,
    href: "https://findy.connpass.com/event/359624/",
  },
  {
    year: 2025,
    date: "2025-06",
    kind: "Talk",
    title: {
      en: "Automated Testing as a Guardrail for Fast Development in the AI Era",
      ja: "AI時代の高速な開発を支えるガードレールとしての自動テスト",
    },
    venue: { en: "JaSST'25 Kansai" },
    href: "https://jasst.jp/kansai/25-about/",
  },
  {
    year: 2025,
    date: "2025-04",
    kind: "Talk",
    title: { en: "Find Your Pivot Foot", ja: "自分の軸足を見つけろ" },
    venue: FINDY_VENUE,
    href: SD + "find-your-pivot-foot-75333950-e1f5-48ef-9d7e-6c5f708db2e9",
  },
  {
    year: 2025,
    date: "2025-03",
    kind: "Talk",
    title: {
      en: 'Does QA Need "Quality Criteria for Assurance"?',
      ja: "「保証するための品質基準」がQAには必要か？",
    },
    venue: { en: "JaSST'25 Tokyo" },
    href: "https://jasst.jp/tokyo/25-about/",
  },
  {
    year: 2025,
    date: "2025-03",
    kind: "Talk",
    title: {
      en: "AI for Software Quality Assurance: Where We Are and What Comes Next",
      ja: "AIによるソフトウェア品質保証の現在地点とこれから",
    },
    venue: { en: "JaSST'25 Tokyo" },
    href: "https://jasst.jp/tokyo/25-about/",
  },
  {
    year: 2025,
    date: "2025-02",
    kind: "Talk",
    title: {
      en: "How to Think About Automated Testing That Supports Business Continuity",
      ja: "事業継続を支える自動テストの考え方",
    },
    venue: { en: "8th Nagasaki QDG", ja: "8th長崎QDG" },
    href: SD + "supporting-business-continuity-with-automated-testing",
  },
  {
    year: 2024,
    date: "2024-07",
    kind: "Book",
    title: {
      en: "A Practical Guide to Test Automation",
      ja: "テスト自動化実践ガイド 継続的にWebアプリケーションを改善するための知識と技法",
    },
    credit: { en: "By Takuya Suemura", ja: "著者：末村拓也" },
    venue: { en: "Shoeisha", ja: "翔泳社" },
    description: {
      en: "A hands-on guide to effective test automation for web applications, covering why to automate, how to implement E2E tests with CodeceptJS and Playwright, how to improve the development process, and how to troubleshoot.",
      ja: "Webアプリケーションの効果的なテスト自動化を実装するための実践的なガイド。テスト自動化の目的理解から、E2Eテストの実装、開発プロセスの改善、トラブルシューティング技法まで、CodeceptJSとPlaywrightを使用したハンズオン形式で学べる352ページの実践書。",
    },
    href: "https://www.shoeisha.co.jp/book/detail/9784798172354",
    image: "https://www.seshop.com/static/images/product/25037/L.png",
  },
  {
    year: 2024,
    date: "2024-09",
    kind: "Talk",
    title: {
      en: "Scenarios and the Granularity of Abstraction in E2E Tests",
      ja: "E2Eテストのシナリオと抽象化の粒度の話",
    },
    venue: { en: "Tokyo Software QA Meetup", ja: "東京ソフトウェア QA ミートアップ" },
    href: SD + "e2etesutonosinariotochou-xiang-hua-noli-du-nohua",
  },
  {
    year: 2024,
    date: "2024-08",
    kind: "Talk",
    title: {
      en: "Three Cs for Readable E2E Test Code",
      ja: "リーダブルなE2Eテストコードのための3つのC",
    },
    venue: { en: "Node Gakuen #43", ja: "Node学園 43時限目" },
    href: SD + "ridaburunae2etesutokodonotameno3tunoc",
  },
  {
    year: 2024,
    date: "2024-07",
    kind: "Article",
    title: {
      en: "How I Came to Write A Practical Guide to Test Automation",
      ja: "「テスト自動化実践ガイド」執筆に至るまで",
    },
    venue: QIITA_VENUE,
    stats: { likes: 138 },
    href: QIITA + "3275cbd92fb77127b65f",
  },
  {
    year: 2024,
    date: "2024-03",
    kind: "Talk",
    title: { en: "From Testing Automation to Continuous Testing" },
    venue: { en: "Tokyo Software Testing Meetup" },
    href: "https://speakerdeck.com/japantestcommunity/from-testing-automation-to-continuous-testing",
  },
  {
    year: 2024,
    date: "2024-03",
    kind: "Talk",
    title: {
      en: "Quality Assurance for AI-Powered Products: Where We Are and What Comes Next",
      ja: "AI搭載プロダクトの品質保証の現在地点とこれから",
    },
    venue: { en: "JaSST'24 Tokyo" },
    href: "https://www.jasst.jp/symposium/jasst24tokyo/details.html",
  },
  {
    year: 2023,
    date: "2023-11",
    kind: "Invited Talk",
    featured: true,
    title: {
      en: "From Test Automation to Continuous Testing That Supports Development and Quality",
      ja: "テスト自動化から、開発と品質を支える継続的テストへ",
    },
    venue: { en: "JaSST'23 Kyushu" },
    href: "https://www.jasst.jp/symposium/jasst23kyushu/outline.html",
  },
  {
    year: 2022,
    date: "2022-07",
    kind: "Talk",
    featured: true,
    title: {
      en: "Writing Readable E2E Test Code with Context and Semantics in Mind",
      ja: "コンテキストとセマンティクスを意識してリーダブルなE2Eテストコードを書こう",
    },
    venue: { en: "VeriServe Test Automation Talk No.3" },
    stats: {
      attendees: "1,041",
      stars: 12,
      views: "30K",
      with: { en: "Junichi Ito", ja: "伊藤 淳一" },
    },
    href: SD + "kontekisutotosemanteikusuwoyi-shi-siteridaburunae2etesutokodowoshu-kou",
  },
  {
    year: 2022,
    date: "2022-05",
    dateLabel: { en: "May–Jun 2022", ja: "2022年5月〜6月" },
    kind: "Moderator",
    featured: true,
    title: {
      en: "TEST Study",
      ja: "TEST Study #1「品質とスピード」 / #2「ソフトウェアテストにおける自動化」",
    },
    venue: { en: "Forkwell × Autify" },
    stats: {
      attendees: "1,012",
      with: { en: "Takuto Wada (t-wada)", ja: "和田 卓人 (t-wada)" },
    },
    href: "https://forkwell.connpass.com/event/245505/",
  },
  {
    year: 2022,
    date: "2022-03",
    kind: "Talk",
    title: { en: "Practical E2E Testing in 60 Minutes", ja: "60分で学ぶ実践E2Eテスト" },
    venue: { en: "JaSST'22 Tokyo" },
    href: SD + "60fen-dexue-bue2etesuto-shi-zhuang-bian",
  },
  {
    year: 2021,
    date: "2021-03",
    kind: "Talk",
    title: {
      en: "From Last Resort to Everyday Practice: Autify's Take on Agile E2E Testing",
      ja: "最後の手段から、いつもの手段へ。Autifyが考えるアジャイルE2Eテストのあり方",
    },
    venue: { en: "JaSST'21 Tokyo" },
    href: "https://www.jasst.jp/symposium/jasst21tokyo/details.html",
  },
  {
    year: 2020,
    date: "2020-07",
    kind: "Talk",
    featured: true,
    title: {
      en: "Stop Automating Tests, Start Building Automated Tests",
      ja: "テストを自動化するのをやめ、自動テストを作ろう",
    },
    venue: { en: "July Tech Festa 2020" },
    stats: { stars: 70, views: "40K" },
    href: SD + "tesutowozi-dong-hua-surufalsewoyame-zi-dong-tesutowozuo-rou",
  },
  {
    year: 2020,
    date: "2020-12",
    kind: "Talk",
    title: {
      en: "Make E2E Testing Easier with CodeceptJS, the All-in-One Framework",
      ja: "全部乗せフレームワーク CodeceptJS でE2Eテストを楽にしよう",
    },
    venue: {
      en: "Software Test Automation Conference 2020",
      ja: "ソフトウェアテスト自動化カンファレンス2020",
    },
    href: SD + "quan-bu-cheng-sehuremuwaku-codeceptjs-dee2etesutowole-nisiyou",
  },
  {
    year: 2020,
    date: "2020-05",
    kind: "Talk",
    title: { en: "How Can We Improve the Testability of Applications?" },
    venue: { en: "OnlineTestConf 2020 Spring" },
    href: SD + "how-can-we-improve-the-testability-of-applications",
  },
  {
    year: 2020,
    date: "2020-05",
    kind: "Talk",
    title: {
      en: "Which Framework Should We Use, After All?",
      ja: "結局おれたちはどのフレームワークを使えばいいのか",
    },
    venue: {
      en: "Japan Selenium User Community Meetup #5",
      ja: "第5回 日本Seleniumユーザーコミュニティ勉強会",
    },
    href: SD + "jie-ju-oretatihadofalsehuremuwakuwoshi-ebaiifalseka",
  },
  {
    year: 2020,
    date: "2020-02",
    kind: "Talk",
    title: {
      en: "Three Walls of E2E Test Automation for Web Applications",
      ja: "WebアプリケーションE2Eテスト自動化3つの壁",
    },
    venue: { en: "JaSST'20 Tokyo RejectCon" },
    href: SD + "webapurikesiyone2etesutozi-dong-hua-3tufalsebi",
  },
  {
    year: 2019,
    date: "2019-11",
    kind: "Article",
    title: {
      en: "7 Tools I Often Use for Testing",
      ja: "テストで個人的によく使うツール7選",
    },
    venue: QIITA_VENUE,
    stats: { likes: 458 },
    href: QIITA + "c16090a060bf504039cb",
  },
  {
    year: 2019,
    date: "2019-11",
    kind: "Talk",
    title: {
      en: "Tired of Selenium? Take a Break with TestCafe",
      ja: "Seleniumに疲れたらTestCafeで休んでいきませんか",
    },
    venue: {
      en: "System Test Automation Conference 2019 (LT)",
      ja: "システムテスト自動化カンファレンス2019 (LT)",
    },
    href: SD + "seleniumnipi-retaratestcafedexiu-ndeikimasenka",
  },
  {
    year: 2019,
    date: "2019-10",
    kind: "Talk",
    featured: true,
    title: {
      en: "The Dark, Dark, Dark Side of Cross-Browser Testing",
      ja: "クロスブラウザテストの闇と闇と闇",
    },
    venue: { en: "D3QA (BizReach)", ja: "D3QA（ビズリーチ）" },
    stats: { stars: 35, views: "26K" },
    href: SD + "kurosuburauzatesutofalsean-toan-toan",
  },
  {
    year: 2019,
    date: "2019-09",
    kind: "Article",
    title: {
      en: "Qase May Be a Good Fit for Test Case Management in Startups and Small Teams",
      ja: "スタートアップや小規模チームのテストケース管理には「Qase」がいいかもしれない",
    },
    venue: QIITA_VENUE,
    stats: { likes: 158 },
    href: QIITA + "aa0d5412d53d95c02af0",
  },
  {
    year: 2019,
    date: "2019-08",
    kind: "Article",
    title: {
      en: "What to Watch Out for When Moving into Engineering from Another Field",
      ja: "異業種・異職種からエンジニアに転身するときに気をつけたいこと",
    },
    venue: QIITA_VENUE,
    stats: { likes: 120 },
    href: QIITA + "0ba72b6a6af32b358b27",
  },
  {
    year: 2019,
    date: "2019-04",
    kind: "Talk",
    title: {
      en: "Why I Stopped Using the Page Object Pattern",
      ja: "PageObjectPattern使うのやめた話",
    },
    venue: { en: "SeleniumConf Tokyo 2019 (LT)" },
    href: SD + "pageobjectpatternshi-ufalseyametahua",
  },
  {
    year: 2019,
    date: "2019-03",
    kind: "Article",
    title: {
      en: "Tackling the Maintainability of E2E Test Code",
      ja: "E2Eテストコードのメンテナンス性に立ち向かう",
    },
    venue: QIITA_VENUE,
    stats: { likes: 136 },
    href: QIITA + "c6703efc107314b66d7b",
  },
  {
    year: 2019,
    date: "2019-03",
    kind: "Article",
    title: {
      en: "Writing Test Code That Non-Engineers Can Read with CodeceptJS",
      ja: "CodeceptJSで、非エンジニアでも読みやすいテストコードを書く",
    },
    venue: QIITA_VENUE,
    stats: { likes: 251 },
    href: QIITA + "70b156baecfbcffb03fb",
  },
  {
    year: 2019,
    date: "2019-02",
    kind: "Article",
    featured: true,
    title: {
      en: "I Am Shenron... I Shall Automate Any One Test for You",
      ja: "我が名は神龍……どんなテストもひとつだけ自動化してやろう",
    },
    venue: QIITA_VENUE,
    stats: { likes: 1528 },
    href: QIITA + "56ba9942565963858d8f",
  },
]

export const isCard = (p: Publication) => p.kind === "Book" || p.featured === true

const years = Array.from(
  new Set([...experiences, ...publications].map((entry) => entry.year))
).sort((a, b) => b - a)

/**
 * Each role owns the years from its start until the next role begins, so the
 * role can stay pinned beside those years.
 */
export const eras = experiences.map((experience, index) => {
  const next = experiences[index - 1]
  return {
    experience,
    years: years.filter((y) => y >= experience.year && (!next || y < next.year)),
  }
})
