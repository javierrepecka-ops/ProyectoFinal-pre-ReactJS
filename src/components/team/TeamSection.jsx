const teamMembers = [
  {
    id: 1,
    name: 'Martín Acosta',
    role: 'Director comercial',
    description:
      'Lidera la estrategia de productos y asegura que cada cliente encuentre el equipamiento ideal para su nivel de juego.',
    initials: 'MA',
  },
  {
    id: 2,
    name: 'Lucía Fernández',
    role: 'Especialista en raquetas',
    description:
      'Asesora en encordado, balance y tecnología de las líneas Blade, Clash y Ultra para mejorar tu rendimiento en cancha.',
    initials: 'LF',
  },
  {
    id: 3,
    name: 'Tomás Ríos',
    role: 'Experto colección RF',
    description:
      'Conoce cada detalle de la línea Roger Federer y ayuda a elegir piezas premium con acabados de élite.',
    initials: 'TR',
  },
  {
    id: 4,
    name: 'Camila Duarte',
    role: 'Atención al cliente',
    description:
      'Coordina envíos, consultas y postventa para que tu experiencia con Wilson sea simple y confiable.',
    initials: 'CD',
  },
]

function TeamSection() {
  return (
    <section className="page-section team-section">
      <div className="section-heading">
        <span>Wilson Tenis Argentina</span>
        <h1>Nuestro equipo</h1>
        <p>
          Profesionales apasionados por el tenis que te acompañan en cada
          compra con asesoramiento personalizado y conocimiento técnico.
        </p>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <article className="team-card" key={member.id}>
            <div className="team-avatar" aria-hidden="true">
              {member.initials}
            </div>
            <h2>{member.name}</h2>
            <p className="team-role">{member.role}</p>
            <p>{member.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TeamSection
