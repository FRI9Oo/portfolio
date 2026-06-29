import './Skills.css'

const SKILL_GROUPS = [
  {
    label: 'Langages',
    items: ['C', 'Python', 'Java', 'JavaScript', 'PHP'],
  },
  {
    label: 'Développement web',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'Laravel'],
  },
  {
    label: 'Data Science & IA',
    items: ['Analyse de données', 'Apprentissage automatique', 'Deep Learning', 'Fouille de données'],
  },
  {
    label: 'Bases de données & Cloud',
    items: ['MongoDB', 'Oracle PDB', 'MySQL', 'PhpMyAdmin'],
  },
  {
    label: 'Gestion de version',
    items: ['Git', 'GitHub'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="container">
      <p className="eyebrow">COMPÉTENCES TECHNIQUES</p>
      <h2 className="section-title">Boîte à outils</h2>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <div className="skill-group" key={group.label}>
            <h3 className="skill-group-label">{group.label}</h3>
            <div className="skill-chips">
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
