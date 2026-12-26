import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="page-intro">
      <div className="wrap">
        <h2 className="section-title">Page not found</h2>
        <p>
          <Link to="/">Return home</Link>
        </p>
      </div>
    </section>
  )
}
