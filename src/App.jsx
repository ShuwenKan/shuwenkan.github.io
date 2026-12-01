import {
  additionalPublications,
  featuredPublications,
  preprints,
  profile,
  research,
} from './profile.js'

function WorkList({ works }) {
  return (
    <ul className="entry-list" role="list">
      {works.map(({ title, shortTitle, venue, url }) => (
        <li key={url}>
          <a href={url} aria-label={shortTitle ? title : undefined}>
            {shortTitle ?? title}
          </a>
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
        <h1>{profile.name}</h1>
        <p className="affiliation">
          <span>{profile.position}</span>
          <span>{profile.university}</span>
        </p>
        <nav className="profile-links" aria-label="Profile links">
          <a href={profile.scholarUrl}>Google Scholar</a>
          <a href={profile.linkedinUrl}>LinkedIn</a>
        </nav>
      </header>

      <main className="overview">
        <section aria-labelledby="about">
          <h2 id="about">About</h2>
          <p className="bio">{profile.about}</p>
        </section>

        <section aria-labelledby="research">
          <h2 id="research">Research</h2>
          <ul className="entry-list" role="list">
            {research.map(({ title, description }) => (
              <li key={title}>
                <span className="research-title">{title}</span>
                <span className="research-description">{description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="publications" aria-labelledby="publications">
          <h2 id="publications">Selected publications</h2>
          <WorkList works={featuredPublications} />
          <details className="more-publications">
            <summary>More publications and preprints</summary>
            <h3>Additional publications</h3>
            <WorkList works={additionalPublications} />
            <h3>Preprints</h3>
            <WorkList works={preprints} />
          </details>
        </section>

      </main>
    </div>
  )
}
