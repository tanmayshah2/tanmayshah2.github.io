import { motion, useReducedMotion } from 'framer-motion'

export type SiteVideo = {
  src: string
  poster: string
  title: string
  caption: string
  square?: boolean
}

type SiteVideosProps = {
  videos: SiteVideo[]
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export function SiteVideos({ videos }: SiteVideosProps) {
  const reduceMotion = useReducedMotion()

  const pauseOthers = (current: HTMLVideoElement) => {
    const players = current
      .closest('.videos__grid')
      ?.querySelectorAll('video')
    players?.forEach((player) => {
      if (player !== current) player.pause()
    })
  }

  return (
    <div className="videos__grid">
      {videos.map((video, index) => (
        <motion.figure
          className={`video-card${video.square ? ' video-card--square' : ''}`}
          key={video.src}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
            delay: reduceMotion ? 0 : 0.04 * index,
          }}
          variants={fadeUp}
        >
          <video
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            onPlay={(event) => pauseOthers(event.currentTarget)}
          >
            <source src={video.src} type="video/mp4" />
          </video>
          <figcaption>
            <span className="video-card__title">{video.title}</span>
            <span className="video-card__caption">{video.caption}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  )
}
