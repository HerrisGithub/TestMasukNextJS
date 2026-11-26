import styles from "./home.module.css";

export const HOME_TITLE = "Herris Suhendra";

// Contoh: nilai yang sama ditampilkan dengan tag HTML berbeda-beda,
// supaya terlihat role ARIA apa yang dipakai tiap tag.
export default function Home() {
  return (
    <div className={styles.page}>
      <header>
        <h1>{HOME_TITLE}</h1>
        <h2>{HOME_TITLE}</h2>
      </header>

      <main className={styles.main}>
        <section aria-label={HOME_TITLE}>
          <p>{HOME_TITLE}</p>
          <blockquote>{HOME_TITLE}</blockquote>
          <strong>{HOME_TITLE}</strong>
          <em>{HOME_TITLE}</em>
        </section>

        <article aria-label={`article ${HOME_TITLE}`}>
          <a href="/about">{HOME_TITLE}</a>
          <button type="button">{HOME_TITLE}</button>
        </article>

        <form aria-label={`form ${HOME_TITLE}`}>
          <label htmlFor="name">{HOME_TITLE}</label>
          <input id="name" type="text" defaultValue={HOME_TITLE} />
          <textarea aria-label="bio" defaultValue={HOME_TITLE} />
          <input type="checkbox" aria-label={HOME_TITLE} />
        </form>

        <ul>
          <li>{HOME_TITLE}</li>
        </ul>

        <table>
          <tbody>
            <tr>
              <th scope="row">{HOME_TITLE}</th>
              <td>{HOME_TITLE}</td>
            </tr>
          </tbody>
        </table>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/next.svg" alt={HOME_TITLE} width={40} height={40} />
      </main>

      <nav aria-label={`nav ${HOME_TITLE}`}>
        <a href="/contact">{HOME_TITLE}</a>
      </nav>

      <footer>{HOME_TITLE}</footer>
    </div>
  );
}
