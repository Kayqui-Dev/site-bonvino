import { ArrowUpRight } from "lucide-react"
import { avaliacoes, FIRM } from "../site"
import s from "./Avaliacoes.module.css"

export default function Avaliacoes() {
  return (
    <section className="section-shell" id="avaliacoes" aria-labelledby="titulo-avaliacoes">
      <div className={s.panel}>
        <div>
          <h2 className="section-title font-serif" id="titulo-avaliacoes">Avaliações</h2>
          <p>Leia o que clientes compartilham sobre o atendimento da Bonvino &amp; Pereira.</p>
        </div>
        <a href={FIRM.mapsUrl} target="_blank" rel="noopener noreferrer">
          Ver avaliações no Google <ArrowUpRight size={19}/>
        </a>
        {avaliacoes.length > 0 && (
          <div className={s.grid}>
            {avaliacoes.map(({ nome, texto, fonte, data }) => (
              <figure key={nome + texto}>
                <blockquote>{texto}</blockquote>
                <figcaption>{[nome, fonte, data].filter(Boolean).join(" · ")}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
