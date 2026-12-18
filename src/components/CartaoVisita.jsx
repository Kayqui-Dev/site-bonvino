import { ArrowLeft, ArrowUpRight, ContactRound, Instagram, MapPin, MessageCircle, Phone, Share2 } from "lucide-react"
import { useState } from "react"
import { FIRM, whatsappUrl } from "../site"
import s from "./CartaoVisita.module.css"

const numero = "+" + FIRM.phoneNumber
function salvar() {
  const linhas = [
    "BEGIN:VCARD", "VERSION:3.0", "N:" + FIRM.contactName + ";;;;",
    "FN:" + FIRM.contactName, "ORG:" + FIRM.name, "URL:" + FIRM.mapsUrl,
    "TEL;TYPE=WORK,VOICE:" + numero, "EMAIL;TYPE=WORK:" + FIRM.email,
    "END:VCARD", ""
  ]
  const blob = new Blob([linhas.join("\r\n")], { type: "text/vcard;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = FIRM.contactName.replaceAll(" ", "-") + ".vcf"
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}

async function compartilhar(url, aviso) {
  aviso("")
  if (navigator.share) {
    try {
      await navigator.share({ title: FIRM.name, url })
      return
    } catch (erro) {
      if (erro instanceof Error && erro.name === "AbortError") return
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    aviso("Link copiado.")
  } catch {
    window.prompt("Copie o link do cartão", url)
  }
}

export default function CartaoVisita() {
  const [mensagem, aviso] = useState("")
  return (
    <main className={s.card}>
      <div className={s.sheet}>
        <header className={s.hero}>
          <a className={s.home} href="/"><ArrowLeft size={16}/> Voltar ao site</a>
          <img src="/brand/logo-bp-320.webp" width="160" height="160" alt={FIRM.name}/>
          <p className={s.motto}>Ética. Técnica. Proximidade.</p>
          <h1>Cada história merece um olhar atento</h1>
          <p>O primeiro passo é uma boa conversa</p>
          <a className={s.primary} href={whatsappUrl}><MessageCircle/> WhatsApp · +55 {FIRM.phone.replace(/[()]/g, "")}</a>
          <div className={s.actions}>
            <button onClick={salvar}><ContactRound/>Salvar contato</button>
            <button onClick={() => compartilhar(window.location.origin + "/cartao", aviso)}><Share2/>Compartilhar cartão</button>
            <a href={"tel:" + numero}><Phone/>Ligar</a>
            <a href={FIRM.instagramUrl}><Instagram/>Instagram</a>
          </div>
          <div role="status">{mensagem}</div>
          <p className={s.signature}>Advocacia técnica e estratégica<br/>São Paulo, SP</p>
        </header>
        <div className={s.details}>
          <section>
            <p>O escritório</p>
            <h2>Técnica no Direito.<br/>Proximidade no diálogo.</h2>
            <div className={s.partners}>
              {["Leandro Bonvino", "Denilson Pereira"].map(nome => (
                <figure key={nome}>
                  <img src={"/brand/socio-" + nome.toLowerCase().replace(" ", "-") + "-320.webp"} alt="" width="160" height="180"/>
                  <figcaption>{nome}</figcaption>
                </figure>
              ))}
            </div>
          </section>
          <section>
            <h2>Áreas de atuação</h2>
            <ul>{["Direito Penal", "Direito Tributário", "Direito Societário"].map(area => <li key={area}>{area}</li>)}</ul>
          </section>
          <section>
            <p>Localização</p>
            <h2>Um encontro em São Paulo</h2>
            <a className={s.map} href={FIRM.mapsUrl}><MapPin/>Abrir no Google Maps<ArrowUpRight/></a>
            <a href={"mailto:" + FIRM.email}>{FIRM.email}</a>
          </section>
        </div>
      </div>
    </main>
  )
}
