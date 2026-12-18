import { experience, profile, research } from './profile.js'

function WorkList({ works }) {
  return (
    <ul className="entry-list" role="list">
      {works.map(({ title, shortTitle, description, venue, url }) => (
        <li key={url}>
          <a href={url} aria-label={shortTitle ? title : undefined}>
            {shortTitle ?? title}
          </a>
          {description && <p>{description}</p>}
          {venue && <span className="metadata">{venue}</span>}
        </li>
      ))}
    </ul>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="masthead">
        <div className="intro">
          <p className="affiliation">{profile.position} · {profile.university}</p>
          <h1>{profile.name}</h1>
          <p className="bio">{profile.about}</p>
        </div>
        <nav className="profile-links" aria-label="Profile links">
          <a className="primary-link" href="#publications">Research &amp; papers</a>
          <a href={profile.scholarUrl}>Google Scholar</a>
          <a href={profile.linkedinUrl}>LinkedIn</a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="research">
          <h2 id="research">Research</h2>
          <div className="thrust-grid" id="publications">
            {research.map(({ id, title, description, papers }) => (
              <details className="thrust" key={id}>
                <summary aria-labelledby={id}>
                  <span className="thrust-title" id={id}>{title}</span>
                  <span className="thrust-description">{description}</span>
                  <span className="thrust-count">{papers.length} related papers</span>
                  <span className="thrust-toggle" aria-hidden="true" />
                </summary>
                <WorkList works={papers} />
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="experience">
          <h2 id="experience">Selected experience</h2>
          <ul className="experience-list" role="list">
            {experience.map(({ organization, role, period }) => (
              <li key={organization}>
                <div>
                  <h3>{organization}</h3>
                  <p>{role}</p>
                </div>
                <span className="metadata">{period}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
