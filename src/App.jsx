import {
  additionalPublications,
  experience,
  featuredPublications,
  preprints,
  profile,
  research,
} from './profile.js'

function WorkList({ works, featured = false }) {
  return (
    <ul className={featured ? 'featured-papers' : 'entry-list'} role="list">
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
          <a className="primary-link" href="#publications">Selected papers</a>
          <a href={profile.scholarUrl}>Google Scholar</a>
          <a href={profile.linkedinUrl}>LinkedIn</a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="research">
          <h2 id="research">Research</h2>
          <ul className="research-list" role="list">
            {research.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="publications">
          <h2 id="publications">Selected publications</h2>
          <WorkList works={featuredPublications} featured />
          <details className="more-publications">
            <summary>More publications and preprints</summary>
            <h3>Additional publications</h3>
            <WorkList works={additionalPublications} />
            <h3>Preprints</h3>
            <WorkList works={preprints} />
          </details>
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
