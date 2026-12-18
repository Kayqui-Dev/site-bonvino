import { useState } from "react"
import { FIRM, whatsappUrl } from "../site"
import s from "./CartaoVisita.module.css"

const numero = "+" + FIRM.phoneNumber
const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(FIRM.address)
const cargo = "Sócio fundador"
const socios = [
  { nome: "Leandro Bonvino", area: "Advocacia Criminal Estratégica" },
  { nome: "Denilson Pereira", area: "Direito Tributário e Assessoria Empresarial" }
]

function salvar(nome) {
  const [primeiro, sobrenome] = nome.split(" ")
  const linhas = [
    "BEGIN:VCARD", "VERSION:3.0", "N:" + sobrenome + ";" + primeiro + ";;;",
    "FN:" + nome, "ORG:" + FIRM.name, "TITLE:" + cargo,
    "TEL;TYPE=WORK,VOICE:" + numero, "EMAIL;TYPE=WORK:" + FIRM.email,
    "END:VCARD", ""
  ]
  const blob = new Blob([linhas.join("\r\n")], { type: "text/vcard;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = nome.replace(" ", "-") + ".vcf"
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
        <a className={s.home} href="/">← Voltar ao site</a>
        <h1>{FIRM.name}</h1>
        <p>Atendimento presencial e online · <strong>Plantão criminal 24h</strong></p>
        <div className={s.people}>
          {socios.map(({ nome, area }) => (
            <article key={nome}>
              <h2>{nome}</h2>
              <small>{cargo} · OAB/SP</small>
              <p>{area}</p>
              <button type="button" aria-label={"Salvar contato de " + nome} onClick={() => salvar(nome)}>Salvar contato ↓</button>
            </article>
          ))}
        </div>
        <h2>Contato do escritório</h2>
        <address>
          <a href={"tel:" + numero}>Ligar <span>{FIRM.phone}</span></a>
          <a href={whatsappUrl}>WhatsApp <span>{FIRM.phone}</span></a>
          <a href={"mailto:" + FIRM.email}>E-mail <span>{FIRM.email}</span></a>
          <a href={FIRM.instagramUrl}>Instagram <span>{FIRM.instagram}</span></a>
          <a href={maps}>Como chegar <span>{FIRM.address}</span></a>
        </address>
        <button className={s.share} type="button" onClick={() => compartilhar(window.location.origin + window.location.pathname, aviso)}>Compartilhar cartão</button>
        <div role="status">{mensagem}</div>
      </div>
    </main>
  )
}
