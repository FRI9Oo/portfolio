import './Extras.css'

const LANGUAGES = [
  { name: 'Arabe', level: 'Langue maternelle', value: 100 },
  { name: 'Amazigh', level: 'Langue maternelle', value: 100 },
  { name: 'Anglais', level: 'Avancé', value: 80 },
  { name: 'Français', level: 'Intermédiaire', value: 55 },
]

const INTERESTS = ['Lecture', 'Sport', 'Jeux vidéo', 'Musique']

export default function Extras() {
  return (
    <section id="extras" className="container extras-grid">
      <div>
        <p className="eyebrow">LANGUES</p>
        <h2 className="section-title">Langues</h2>
        <div className="lang-list">
          {LANGUAGES.map((lang) => (
            <div className="lang-item" key={lang.name}>
              <div className="lang-head">
                <span className="lang-name">{lang.name}</span>
                <span className="lang-level">{lang.level}</span>
              </div>
              <div className="lang-bar">
                <div className="lang-bar-fill" style={{ width: `${lang.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow">CENTRES D'INTÉRÊT</p>
        <h2 className="section-title">Loisirs</h2>
        <ul className="interest-list">
          {INTERESTS.map((interest) => (
            <li className="interest-item" key={interest}>
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
