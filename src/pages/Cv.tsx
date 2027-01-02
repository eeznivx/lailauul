import { CvViewer } from '../components/CvViewer'
import { siteConfig } from '../data/siteConfig'

export function Cv() {
  return (
    <section className="cv-page">
      <div className="wrap cv-inner">
        <div className="kicker">
          <i /> Curriculum Vitae
        </div>
        <h2 className="section-title cv-title">
          <span className="soft">CV</span> Aulia Laela
        </h2>
        <p className="cv-lead">
          Host live stream dan beauty content creator. Ketuk CV untuk memperbesar, lalu cubit, gulir, atau geser untuk melihat detail.
        </p>
        <CvViewer
          src={siteConfig.cv.image}
          alt={siteConfig.cv.alt}
          pdf={siteConfig.cv.pdf}
          downloadName={siteConfig.cv.downloadName}
        />
        <div className="cv-actions">
          <a className="btn-outline" href={siteConfig.cv.pdf} download={siteConfig.cv.downloadName}>
            Unduh CV
          </a>
        </div>
      </div>
    </section>
  )
}
