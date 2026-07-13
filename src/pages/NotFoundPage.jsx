import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="page-section">
      <p className="eyebrow">404</p>
      <h1>Page introuvable</h1>
      <p className="page-lead">
        La route demandee n'existe pas encore dans cette premiere structure.
      </p>
      <Link className="nav-link active" to="/">
        Revenir a l'accueil
      </Link>
    </section>
  )
}
