import './Education.css'

const EDUCATION = [
  {
    period: '2025 — 2028',
    degree: "Diplôme d'Ingénieur d'État",
    detail: 'Management et Gouvernance des Systèmes d\'Information (1ère année)',
    school: 'ENSIASD — Taroudant',
  },
  {
    period: '2023 — 2025',
    degree: 'Diplôme Universitaire de Technologie',
    detail: 'Informatique Décisionnelle et Science des Données',
    school: 'EST — Essaouira',
  },
  {
    period: '2021 — 2022',
    degree: 'Baccalauréat',
    detail: 'Sciences Expérimentales — Physique-Chimie',
    school: 'Lycée Aourir',
  },
]

export default function Education() {
  return (
    <section id="education" className="container">
      <p className="eyebrow">ÉDUCATION</p>
      <h2 className="section-title">Formation</h2>

      <div className="edu-list">
        {EDUCATION.map((e) => (
          <div className="edu-item" key={e.degree}>
            <span className="edu-period">{e.period}</span>
            <div className="edu-body">
              <h3 className="edu-degree">{e.degree}</h3>
              <p className="edu-detail">{e.detail}</p>
              <span className="edu-school">{e.school}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
