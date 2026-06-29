import './Experience.css'

const EXPERIENCES = [
  {
    period: 'Juillet 2025 — Août 2025',
    org: 'SOREMED',
    role: 'Stage — Machine Learning',
    description:
      "Développement d'un modèle de machine learning (Facebook Prophet) pour prédire les tendances des ventes à partir de l'historique. Automatisation de la préparation des données et génération de rapports visuels complets, dans le but d'éliminer toute marge d'erreur humaine.",
    tags: ['Python', 'Facebook Prophet', 'Automatisation', 'Reporting'],
  },
  {
    period: 'Mars 2025 — Avril 2025',
    org: 'Projet de Fin d\'Études',
    role: 'Plateforme actualités tech + recommandation',
    description:
      "Création d'un site web conçu comme un hub dédié aux actualités technologiques (articles, publications, événements), spécialement destiné au public marocain (étudiants, chercheurs, enseignants). Conception d'un système de recommandation simple intégré au site pour proposer des actualités plus pertinentes grâce à l'apprentissage automatique.",
    tags: ['Développement web', 'Système de recommandation', 'Apprentissage automatique'],
  },
  {
    period: 'Juillet 2023 — Août 2023',
    org: 'SOREMED',
    role: 'Stage — Développement Web',
    description:
      "Conception d'un site web servant de marché en ligne pour les petits clients, offrant les produits de l'entreprise ainsi que ses services.",
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="container">
      <p className="eyebrow">EXPÉRIENCE PROFESSIONNELLE</p>
      <h2 className="section-title">Parcours</h2>

      <div className="timeline">
        {EXPERIENCES.map((exp, i) => (
          <article className="timeline-item" key={i}>
            <div className="timeline-marker">
              <span className="timeline-dot" />
              {i < EXPERIENCES.length - 1 && <span className="timeline-line" />}
            </div>
            <div className="timeline-content">
              <span className="timeline-period">{exp.period}</span>
              <h3 className="timeline-role">{exp.role}</h3>
              <span className="timeline-org">{exp.org}</span>
              <p className="timeline-desc">{exp.description}</p>
              <div className="timeline-tags">
                {exp.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
