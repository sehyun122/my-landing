import { useState } from 'react'
import content from './content.js'
import './App.css'

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [releasedOnly, setReleasedOnly] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState(null)

  const movies = content.movies.filter((movie) => {
    const matchesQuery = movie.title
      .toLocaleLowerCase('ko')
      .includes(query.trim().toLocaleLowerCase('ko'))

    return matchesQuery && (!releasedOnly || movie.released)
  })

  function chooseMovie(movie) {
    setSelectedMovie(movie)
    document.getElementById('review-info')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={content.brand}>
          <span className="wordmark-mark" aria-hidden="true">
            r
          </span>
          <span>{content.brand}</span>
        </a>
        <nav className="main-nav" aria-label={content.navigation.label}>
          {content.navigation.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#movies">
          {content.navigation.cta}
          <ArrowIcon diagonal />
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              {content.hero.eyebrow}
            </p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="primary-button" href="#movies">
              {content.hero.cta}
              <ArrowIcon />
            </a>
            <div className="hero-note">
              <span className="note-line" />
              <span>{content.hero.note}</span>
            </div>
          </div>

          <div className="hero-art" aria-label={content.hero.artLabel} role="img">
            <div className="art-glow" />
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="hero-poster">
              <div className="poster-sun" />
              <div className="poster-ridge poster-ridge-back" />
              <div className="poster-ridge poster-ridge-front" />
              <span className="hero-poster-kicker">{content.hero.posterKicker}</span>
              <span className="hero-poster-title">{content.hero.posterTitle}</span>
            </div>
            <div className="art-caption">
              <span className="art-caption-line" />
              <span>{content.hero.artCaption}</span>
            </div>
            <div className="floating-review">
              <span className="review-stars" aria-label={content.hero.ratingLabel}>
                ★★★★★
              </span>
              <span>{content.hero.reviewQuote}</span>
              <span className="review-byline">{content.hero.reviewByline}</span>
            </div>
            <span className="art-index">{content.hero.artIndex}</span>
          </div>
        </section>

        <section className="movies-section section-shell" id="movies">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">{content.moviesSection.eyebrow}</p>
              <h2>{content.moviesSection.title}</h2>
              <p className="section-description">{content.moviesSection.description}</p>
            </div>
            <span className="film-count">
              <span>{String(movies.length).padStart(2, '0')}</span>
              {content.moviesSection.countLabel}
            </span>
          </div>

          <div className="movie-tools">
            <label className="search-box">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <circle cx="8.8" cy="8.8" r="5.8" />
                <path d="m13.2 13.2 4 4" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={content.moviesSection.searchPlaceholder}
                aria-label={content.moviesSection.searchLabel}
              />
            </label>
            <button
              type="button"
              className={`filter-button${releasedOnly ? ' is-active' : ''}`}
              aria-pressed={releasedOnly}
              onClick={() => setReleasedOnly((current) => !current)}
            >
              <span className="filter-dot" />
              {content.moviesSection.releasedFilter}
            </button>
          </div>

          {movies.length > 0 ? (
            <div className="movie-grid">
              {movies.map((movie, index) => (
                <article className="movie-card" key={movie.title}>
                  <button
                    className="movie-poster-button"
                    type="button"
                    onClick={() => chooseMovie(movie)}
                    aria-label={`${content.moviesSection.reviewAction}: ${movie.title}`}
                  >
                    <div className={`movie-poster ${movie.posterClass}`}>
                      <span className="poster-grain" />
                      <span className="poster-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="poster-title">{movie.title}</span>
                    </div>
                    <span className="poster-hover">
                      {content.moviesSection.reviewAction}
                      <ArrowIcon diagonal />
                    </span>
                  </button>
                  <div className="movie-meta">
                    <div>
                      <h3>{movie.title}</h3>
                      <p>{movie.releaseDate}</p>
                    </div>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => chooseMovie(movie)}
                    >
                      {content.moviesSection.reviewAction}
                      <ArrowIcon diagonal />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-state">{content.moviesSection.emptyMessage}</p>
          )}
        </section>

        <section className="guide-section" id="review-info">
          <div className="guide-inner section-shell">
            <div className="guide-copy">
              <p className="eyebrow section-eyebrow">{content.guide.eyebrow}</p>
              <h2>{content.guide.title}</h2>
              <p className="section-description">{content.guide.description}</p>
              {selectedMovie && (
                <div className="selected-movie">
                  <span>{content.guide.selectedLabel}</span>
                  <strong>{selectedMovie.title}</strong>
                  <a href="#movies">
                    {content.guide.changeMovie}
                    <ArrowIcon diagonal />
                  </a>
                </div>
              )}
            </div>
            <ol className="steps-list">
              {content.guide.steps.map((step, index) => (
                <li className="step-item" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <div className="step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <span className="step-symbol" aria-hidden="true">
                    {step.symbol}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="faq-section section-shell" id="faq">
          <div className="faq-heading">
            <p className="eyebrow section-eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
            <p className="section-description">{content.faq.description}</p>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span className="faq-index">0{index + 1}</span>
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark" aria-hidden="true">
            r
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer.tagline}</p>
        <span className="footer-copyright">{content.footer.copyright}</span>
      </footer>
    </>
  )
}

export default App
