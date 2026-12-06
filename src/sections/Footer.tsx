import Container from '../components/Container'
import { useLanguage } from '../i18n/LanguageContext'

const COPY = {
  ko: { tagline: 'NotMe — 개인 사이드 프로젝트입니다.' },
  en: { tagline: 'NotMe — a personal side project.' },
}

export default function Footer() {
  const { lang } = useLanguage()
  const t = COPY[lang]

  return (
    <footer className="border-t border-neutral-200 py-12 dark:border-neutral-800">
      <Container className="flex flex-col items-center gap-4 text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs">
          <a href="https://www.linkedin.com/in/elodie-sujung" target="_blank" rel="noreferrer" className="hover:text-primary-dark">
            LinkedIn
          </a>
          <a href="https://github.com/elodiekim/not-me" target="_blank" rel="noreferrer" className="hover:text-primary-dark">
            notme-app
          </a>
          <a href="https://github.com/elodiekim/not-me-admin" target="_blank" rel="noreferrer" className="hover:text-primary-dark">
            notme-admin
          </a>
          <a href="mailto:elodiekim93@gmail.com" className="hover:text-primary-dark">
            elodiekim93@gmail.com
          </a>
        </div>
        <p className="text-xs text-neutral-400">{t.tagline}</p>
        {/* App's own version (package.json/app.json in notme-app) — bump by
            hand alongside that repo's version, same as the screenshots. */}
        <span className="font-mono text-[11px] text-neutral-300 dark:text-neutral-700">NotMe v1.0.0</span>
      </Container>
    </footer>
  )
}
