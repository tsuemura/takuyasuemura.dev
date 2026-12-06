"use client"

import { useEffect, useState } from "react"
import { XIcon } from "@/components/icons"
import {
  type Experience,
  type Lang,
  type Publication,
  eras,
  formatMonth,
  isCard,
  kindLabel,
  publications,
  t,
  text,
} from "@/lib/profile"

const pathFor = (lang: Lang) => (lang === "ja" ? "/ja" : "/")
const langFor = (pathname: string): Lang => (pathname.replace(/\/$/, "") === "/ja" ? "ja" : "en")

function LanguageToggle({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  const options: { lang: Lang; label: string }[] = [
    { lang: "en", label: "English" },
    { lang: "ja", label: "日本語" },
  ]
  return (
    <nav aria-label="Language" className="inline-flex rounded-md border border-gray-200 text-sm overflow-hidden">
      {options.map((option) => (
        <a
          key={option.lang}
          href={pathFor(option.lang)}
          lang={option.lang}
          aria-current={option.lang === lang ? "true" : undefined}
          onClick={(event) => {
            // Let modified clicks (new tab etc.) behave like a normal link.
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            onChange(option.lang)
          }}
          className={
            option.lang === lang
              ? "px-3 py-1 bg-black text-white"
              : "px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
          }
        >
          {option.label}
        </a>
      ))}
    </nav>
  )
}

function KindLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">{children}</p>
  )
}

function ExperienceItem({ experience, lang }: { experience: Experience; lang: Lang }) {
  const end = experience.end ? formatMonth(experience.end, lang) : t(text.present, lang)
  return (
    <div>
      <div className="md:hidden">
        <KindLabel>{t(text.work, lang)}</KindLabel>
      </div>
      <h3 className="text-lg font-medium text-black">{experience.title}</h3>
      <p className="text-gray-600 mb-1">
        {experience.company} • {formatMonth(experience.start, lang)} – {end}
      </p>
      <p className="text-gray-700 text-sm leading-relaxed">{t(experience.description, lang)}</p>
    </div>
  )
}

const metaFor = (publication: Publication, lang: Lang) =>
  [
    publication.credit && t(publication.credit, lang),
    t(publication.venue, lang),
    publication.dateLabel ? t(publication.dateLabel, lang) : formatMonth(publication.date, lang),
  ]
    .filter(Boolean)
    .join(" · ")

function PublicationItem({ publication, lang }: { publication: Publication; lang: Lang }) {
  const { stats } = publication
  // In English, show the original Japanese title under the translated one.
  const original =
    lang === "en" && publication.title.ja && publication.title.ja !== publication.title.en
      ? publication.title.ja
      : undefined

  const body = (
    <div className="flex gap-4">
      {publication.image && (
        <img
          src={publication.image}
          alt=""
          className="w-20 h-auto self-start flex-shrink-0 rounded shadow-sm"
        />
      )}
      <div className="min-w-0">
        <KindLabel>{t(kindLabel[publication.kind], lang)}</KindLabel>
        <h3 className="text-lg font-medium text-black">{t(publication.title, lang)}</h3>
        {original && (
          <p lang="ja" className="text-gray-500 text-sm mb-1">
            {original}
          </p>
        )}
        <p className="text-gray-600 text-sm mb-2">{metaFor(publication, lang)}</p>
        {stats && (
          <p className="flex flex-wrap gap-x-2 text-gray-600 text-sm mb-2">
            {stats.stars !== undefined && (
              <span aria-label={`${stats.stars} stars`}>★{stats.stars}</span>
            )}
            {stats.views && <span aria-label={`${stats.views} views`}>👀{stats.views}</span>}
            {stats.attendees && (
              <span aria-label={`${stats.attendees} registrants`}>👥{stats.attendees}</span>
            )}
            {stats.likes !== undefined && (
              <span aria-label={`${stats.likes} likes`}>♥{stats.likes.toLocaleString("en-US")}</span>
            )}
            {stats.with && (
              <span aria-label={`with ${t(stats.with, lang)}`}>🤝{t(stats.with, lang)}</span>
            )}
          </p>
        )}
        {publication.description && (
          <p className="text-gray-700 text-sm leading-relaxed">{t(publication.description, lang)}</p>
        )}
      </div>
    </div>
  )

  const className = "block border border-gray-200 rounded-lg p-4"

  return publication.href ? (
    <a
      href={publication.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} hover:border-gray-400 transition-colors`}
    >
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  )
}

function CompactItem({ publication, lang }: { publication: Publication; lang: Lang }) {
  const likes = publication.stats?.likes
  return (
    <li className="text-sm leading-snug">
      {publication.href ? (
        <a
          href={publication.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-900 hover:underline"
        >
          {t(publication.title, lang)}
        </a>
      ) : (
        <span className="text-gray-900">{t(publication.title, lang)}</span>
      )}
      <span className="block text-xs text-gray-500 mt-0.5">
        {metaFor(publication, lang)}
        {likes !== undefined && (
          <span aria-label={`${likes} likes`}>
            {" · ♥"}
            {likes.toLocaleString("en-US")}
          </span>
        )}
      </span>
    </li>
  )
}

export function Profile({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  // The language lives in the URL ("/" or "/ja"). Switching swaps the content in
  // place and updates the URL, so there is no page load between the two.
  const changeLang = (next: Lang) => {
    if (next === lang) return
    window.history.pushState(null, "", pathFor(next))
    setLang(next)
  }

  useEffect(() => {
    const onPopState = () => setLang(langFor(window.location.pathname))
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = text.pageTitle[lang]
  }, [lang])

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex justify-end mb-6">
          <LanguageToggle lang={lang} onChange={changeLang} />
        </div>

        <header className="mb-16">
          <div className="flex items-center gap-6">
            <img src="/avatar.jpg" alt="" className="w-20 h-20 rounded-full shadow-lg object-cover" />
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-black mb-2">
                {t(text.name, lang)}{" "}
                <span role="img" aria-label="Japan">
                  🇯🇵
                </span>
              </h1>
              <p className="text-xl text-gray-600">{t(text.tagline, lang)}</p>
            </div>
          </div>
        </header>

        <section className="mb-16">
          <h2 className="md:hidden text-2xl font-semibold text-black mb-6">
            {t(text.combinedHeading, lang)}
          </h2>
          <div className="hidden md:grid md:grid-cols-[1fr_5rem_1fr] md:gap-x-6 mb-8">
            <h2 className="text-2xl font-semibold text-black text-right">
              {t(text.workExperience, lang)}
            </h2>
            <div />
            <h2 className="text-2xl font-semibold text-black">{t(text.publications, lang)}</h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[7px] md:left-1/2 w-px bg-gray-200"
            />
            <div className="space-y-10">
              {eras.map(({ experience, years: eraYears }) => (
                <div
                  key={experience.start}
                  className="md:grid md:grid-cols-[1fr_5rem_1fr] md:gap-x-6 md:items-start"
                >
                  {/* Desktop: the role stays in view while its years scroll past. */}
                  <div className="hidden md:block md:sticky md:top-6 md:text-right">
                    <ExperienceItem experience={experience} lang={lang} />
                  </div>

                  <div className="space-y-10 md:col-span-2">
                    {eraYears.map((year) => {
                      const yearPublications = publications.filter((p) => p.year === year)
                      return (
                        <div
                          key={year}
                          className="relative grid grid-cols-1 gap-4 pl-8 md:pl-0 md:grid-cols-[5rem_1fr] md:gap-x-6 md:items-start"
                        >
                          <div className="sticky top-0 z-10 py-2 bg-white md:top-6 md:py-0 md:bg-transparent md:justify-self-center">
                            <span
                              aria-hidden="true"
                              className="md:hidden absolute -left-8 top-1/2 -translate-y-1/2 w-[15px] h-[15px] rounded-full bg-black"
                            />
                            <span className="relative inline-block text-sm font-semibold text-gray-900 md:bg-black md:text-white md:rounded-full md:px-3 md:py-1">
                              {year}
                            </span>
                          </div>

                          {year === experience.year && (
                            <div className="md:hidden">
                              <ExperienceItem experience={experience} lang={lang} />
                            </div>
                          )}

                          <div
                            className={`space-y-4 md:col-start-2 ${
                              yearPublications.length === 0 ? "hidden md:block" : ""
                            }`}
                          >
                            {yearPublications.filter(isCard).map((publication) => (
                              <PublicationItem
                                key={publication.title.en}
                                publication={publication}
                                lang={lang}
                              />
                            ))}
                            {yearPublications.some((p) => !isCard(p)) && (
                              <ul className="space-y-3 px-1">
                                {yearPublications
                                  .filter((p) => !isCard(p))
                                  .map((publication) => (
                                    <CompactItem
                                      key={publication.title.en}
                                      publication={publication}
                                      lang={lang}
                                    />
                                  ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-black mb-4">{t(text.contact, lang)}</h2>
          <div className="flex flex-wrap gap-6">
            <a href="https://blog.takuyasuemura.dev" className="text-gray-600 hover:text-black transition-colors">
              Blog
            </a>
            <a href="https://qiita.com/tsuemura" className="text-gray-600 hover:text-black transition-colors">
              Qiita
            </a>
            <a href="https://zenn.dev/tsuemura" className="text-gray-600 hover:text-black transition-colors">
              Zenn
            </a>
            <a href="https://speakerdeck.com/tsuemura" className="text-gray-600 hover:text-black transition-colors">
              Speaker Deck
            </a>
            <a href="https://github.com/tsuemura" className="text-gray-600 hover:text-black transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/takuya-suemura-456343189/" className="text-gray-600 hover:text-black transition-colors">
              LinkedIn
            </a>
            <a href="https://x.com/tsueeemura" className="text-gray-600 hover:text-black transition-colors inline-flex items-center gap-2">
              <XIcon className="w-4 h-4" />
              <span>@tsueeemura</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
