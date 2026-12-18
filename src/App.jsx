import { useEffect, useState } from 'react'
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

function ReviewWritingScreen({ movie, onBack }) {
  const [rating, setRating] = useState(0)
  const [spoilerStatus, setSpoilerStatus] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [ticketFile, setTicketFile] = useState('')
  const [submitMessage, setSubmitMessage] = useState('')
  const review = content.reviewScreen

  return (
    <div className="review-screen">
      <header className="review-screen-header">
        <div className="wordmark">
          <span className="wordmark-mark" aria-hidden="true">
            r
          </span>
          <span>{content.brand}</span>
        </div>
        <button className="review-back-button" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          {review.back}
        </button>
      </header>

      <main className="review-composer section-shell">
        <div className="review-page-heading">
          <p className="eyebrow section-eyebrow">{review.eyebrow}</p>
          <h1>{review.title}</h1>
          <p className="section-description">{review.description}</p>
        </div>

        <div className="review-composer-grid">
          <aside className="review-movie-summary">
            <div className={`review-movie-poster movie-poster ${movie.posterClass}`}>
              <span className="poster-grain" />
              <span className="poster-title">{movie.title}</span>
            </div>
            <div className="review-movie-details">
              <span>{review.movieLabel}</span>
              <h2>{movie.title}</h2>
              <p>{movie.releaseDate}</p>
            </div>
          </aside>

          <form
            className="review-form"
            onSubmit={(event) => {
              event.preventDefault()
              setSubmitMessage(review.submitUnavailable)
            }}
          >
            <fieldset className="rating-field">
              <legend>{review.ratingLabel}</legend>
              <div
                className="rating-options"
                role="radiogroup"
                aria-label={review.ratingLabel}
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const fill = Math.max(0, Math.min(1, rating - star + 1))
                  const halfRating = star - 0.5

                  return (
                    <span className="rating-star-wrap" key={star}>
                      <svg
                        className="rating-star-icon"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <defs>
                          <clipPath id={`rating-star-fill-${star}`}>
                            <rect x="0" y="0" width={fill * 24} height="24" />
                          </clipPath>
                        </defs>
                        <path
                          className="rating-star-base"
                          d="M12 2.5 14.9 8.6 21.6 9.5 16.8 14.2 17.9 20.9 12 17.7 6.1 20.9 7.2 14.2 2.4 9.5 9.1 8.6Z"
                        />
                        <path
                          className="rating-star-fill"
                          d="M12 2.5 14.9 8.6 21.6 9.5 16.8 14.2 17.9 20.9 12 17.7 6.1 20.9 7.2 14.2 2.4 9.5 9.1 8.6Z"
                          clipPath={`url(#rating-star-fill-${star})`}
                        />
                      </svg>
                      <label className="rating-half-hitbox is-left">
                        <input
                          type="radio"
                          name="movie-rating"
                          value={halfRating}
                          checked={rating === halfRating}
                          onChange={() => setRating(halfRating)}
                          aria-label={`${review.ratingAriaPrefix} ${halfRating}${review.ratingUnit}`}
                        />
                      </label>
                      <label className="rating-half-hitbox is-right">
                        <input
                          type="radio"
                          name="movie-rating"
                          value={star}
                          checked={rating === star}
                          onChange={() => setRating(star)}
                          aria-label={`${review.ratingAriaPrefix} ${star}${review.ratingUnit}`}
                        />
                      </label>
                    </span>
                  )
                })}
              </div>
              <p className="field-help">{review.ratingHelp}</p>
            </fieldset>

            <fieldset className="spoiler-field">
              <legend>{review.spoilerLabel}</legend>
              <p className="field-help">{review.spoilerHelp}</p>
              <div className="spoiler-options">
                {review.spoilerOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`spoiler-option${spoilerStatus === option.value ? ' is-selected' : ''}`}
                    type="button"
                    aria-pressed={spoilerStatus === option.value}
                    onClick={() => setSpoilerStatus(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="review-text-field">
              <span>{review.reviewLabel}</span>
              <textarea
                value={reviewText}
                onChange={(event) => setReviewText(event.target.value)}
                placeholder={review.reviewPlaceholder}
                rows={7}
              />
            </label>

            <div className="ticket-field">
              <div>
                <h2>{review.ticketTitle}</h2>
                <p>{review.ticketDescription}</p>
              </div>
              <label className="ticket-file-picker">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    setTicketFile(event.target.files?.[0]?.name ?? '')
                  }
                  aria-label={review.ticketUploadLabel}
                />
                <span>{ticketFile || review.ticketUploadLabel}</span>
                <ArrowIcon diagonal />
              </label>
            </div>
            <div className="review-submit-row">
              <p className="review-submit-note">{review.submitNote}</p>
              <button className="review-submit-button" type="submit">
                {review.submitButton}
                <ArrowIcon />
              </button>
            </div>
            {submitMessage && (
              <p className="review-submit-message" role="status">
                {submitMessage}
              </p>
            )}
          </form>
        </div>
      </main>
    </div>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [releasedOnly, setReleasedOnly] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [isWritingReview, setIsWritingReview] = useState(false)

  useEffect(() => {
    function handlePopState(event) {
      setIsWritingReview(event.state?.screen === 'write-review')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const movies = content.movies.filter((movie) => {
    const matchesQuery = movie.title
      .toLocaleLowerCase('ko')
      .includes(query.trim().toLocaleLowerCase('ko'))

    return matchesQuery && (!releasedOnly || movie.released)
  })

  function chooseMovie(movie) {
    setSelectedMovie(movie)
    window.history.pushState({ screen: 'write-review' }, '', '#write-review')
    setIsWritingReview(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (isWritingReview && selectedMovie) {
    return (
      <ReviewWritingScreen
        movie={selectedMovie}
        onBack={() => window.history.back()}
      />
    )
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
