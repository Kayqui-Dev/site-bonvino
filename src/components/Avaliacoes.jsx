import { avaliacoes, googleReviewUrl, whatsappUrl } from "../site"
import s from "./Avaliacoes.module.css"

export default function Avaliacoes() {
  return (
    <section className={s.reviews} id="avaliacoes" aria-labelledby="titulo-avaliacoes">
      <h2 id="titulo-avaliacoes">Avaliações</h2>
      {avaliacoes.length === 0 ? (
        <p>Ainda não há avaliações publicadas. Só publicamos avaliações com autorização de quem avaliou.</p>
      ) : (
        <div className={s.grid}>
          {avaliacoes.map(({ nome, texto, fonte, data }, i) => (
            <figure key={i}>
              <blockquote>{texto}</blockquote>
              <figcaption>{[nome, fonte, data].filter(Boolean).join(" · ")}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <a href={whatsappUrl}>Falar pelo WhatsApp</a>
      {googleReviewUrl && <a href={googleReviewUrl}>Avaliar no Google</a>}
    </section>
  )
}
