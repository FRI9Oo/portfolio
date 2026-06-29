import './About.css'

export default function About() {
  return (
    <section id="about" className="container">
      <p className="eyebrow">À PROPOS</p>
      <h2 className="section-title">Du modèle prédictif au site en production</h2>
      <div className="about-grid">
        <p className="about-text">
          Je suis actuellement en première année du diplôme d'Ingénieur d'État à l'ENSIASD
          Taroudant, en Management et Gouvernance des Systèmes d'Information — après un parcours
          en Informatique Décisionnelle et Science des Données à l'EST Essaouira.
        </p>
        <p className="about-text">
          J'aime travailler sur les deux bouts de la chaîne : entraîner un modèle qui prédit une
          tendance, et construire l'interface qui rend ce résultat utile à quelqu'un. Mes stages
          chez SOREMED et mon projet de fin d'études m'ont permis de faire les deux, du
          prétraitement de données à la mise en ligne.
        </p>
      </div>
      <div className="about-stats">
        <div className="stat">
          <span className="stat-value">3</span>
          <span className="stat-label">expériences pratiques</span>
        </div>
        <div className="stat">
          <span className="stat-value">4</span>
          <span className="stat-label">langues parlées</span>
        </div>
        <div className="stat">
          <span className="stat-value">5+</span>
          <span className="stat-label">langages de programmation</span>
        </div>
      </div>
    </section>
  )
}
