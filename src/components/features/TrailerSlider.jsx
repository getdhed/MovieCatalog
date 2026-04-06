import { useState } from 'react'
import Button from '../ui/Button'
import styles from './TrailerSlider.module.css'

function TrailerSlider({ movies }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [loadedTrailerIds, setLoadedTrailerIds] = useState([])

  if (movies.length === 0) {
    return null
  }

  const activeMovie = movies[activeIndex]
  const isTrailerLoaded = loadedTrailerIds.includes(activeMovie.id)

  const handlePrevious = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? movies.length - 1 : currentIndex - 1,
    )
  }

  const handleNext = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === movies.length - 1 ? 0 : currentIndex + 1,
    )
  }

  const handleLoadTrailer = () => {
    setLoadedTrailerIds((currentIds) =>
      currentIds.includes(activeMovie.id)
        ? currentIds
        : [...currentIds, activeMovie.id],
    )
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Trailers</h2>
          <p className={styles.note}>
            Trailer iframe loads only after the button click, so it can be inspected in Network.
          </p>
        </div>
        <p className={styles.counter}>
          Slide {activeIndex + 1} of {movies.length}
        </p>
      </div>

      <div className={styles.slider}>
        <Button size="sm" variant="secondary" onClick={handlePrevious}>
          Prev
        </Button>

        <div className={styles.card}>
          <div className={styles.preview}>
            {isTrailerLoaded ? (
              <iframe
                className={styles.frame}
                src={activeMovie.trailerUrl}
                title={`Trailer for ${activeMovie.title}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              />
            ) : (
              <div className={styles.placeholder}>
                <span className={styles.poster}>{activeMovie.poster}</span>
                <span className={styles.movieName}>{activeMovie.title}</span>
              </div>
            )}
          </div>

          <div className={styles.info}>
            <h3 className={styles.movieTitle}>{activeMovie.title}</h3>
            <p className={styles.note}>
              Slide switching can be recorded in Performance to show slider interaction cost.
            </p>
            <Button size="sm" onClick={handleLoadTrailer}>
              Load trailer
            </Button>
          </div>
        </div>

        <Button size="sm" variant="secondary" onClick={handleNext}>
          Next
        </Button>
      </div>
    </section>
  )
}

export default TrailerSlider
