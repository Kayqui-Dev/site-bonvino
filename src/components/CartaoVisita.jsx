import { useState, useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { FIRM, whatsappUrl } from "../site";
import s from "./CartaoVisita.module.css";

const numero = "+" + FIRM.phoneNumber;
function salvar() {
  const linhas = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:" + FIRM.contactName + ";;;;",
    "FN:" + FIRM.contactName,
    "ORG:" + FIRM.name,
    "URL:" + FIRM.mapsUrl,
    "TEL;TYPE=WORK,VOICE:" + numero,
    "EMAIL;TYPE=WORK:" + FIRM.email,
    "END:VCARD",
    "",
  ];
  const blob = new Blob([linhas.join("\r\n")], {
    type: "text/vcard;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = FIRM.contactName.replaceAll(" ", "-") + ".vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

const copied = "Link copiado. Pronto para compartilhar.";

export default function CartaoVisita() {
  const [mensagem, aviso] = useState("");
  const [busy, setBusy] = useState(false);

  async function compartilhar() {
    if (busy) return;
    setBusy(true);
    aviso("");
    const url = window.location.origin + "/cartao";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Bonvino & Pereira | Advocacia",
          text: "Advocacia técnica e estratégica.",
          url,
        });
        aviso("Página compartilhada.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        aviso(copied);
      } else {
        aviso("Compartilhe o endereço pelo menu do seu navegador.");
      }
    } catch (erro) {
      if (!(erro instanceof DOMException && erro.name === "AbortError")) {
        aviso("Use o menu do navegador para compartilhar esta página.");
      }
    } finally {
      setBusy(false);
    }
  }

  const card = useRef(/** @type {HTMLDivElement|null} */ (null));
  useEffect(() => {
    if (!mensagem) return;
    const timer = setTimeout(() => aviso(""), 4500);
    return () => clearTimeout(timer);
  }, [mensagem]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add(s.visible);
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.15 },
    );
    card.current
      ?.querySelectorAll("section[id] [data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className={s.card} ref={card}>
      <a href="#conteudo" className="card-skip">
        Pular para o conteúdo
      </a>
      <div id="inicio">
        <header className="card-header">
          <div className="site-container">
            <div className="flex min-h-20 items-center justify-between">
              <a
                href="#inicio"
                className="header-brand"
                aria-label="Bonvino &amp; Pereira | Advocacia — início"
              >
                <span className="font-serif">Bonvino &amp; Pereira</span>
                <span className="header-brand-descriptor">Advocacia</span>
              </a>
              <div className="flex items-center gap-8">
                <nav
                  aria-label="Navegação principal"
                  className="hidden lg:block"
                >
                  <ul className="flex items-center gap-8">
                    <li>
                      <a className="header-nav-link" href="#escritorio">
                        O escritório
                      </a>
                    </li>
                    <li>
                      <a className="header-nav-link" href="#atuacao">
                        Atuação
                      </a>
                    </li>
                    <li>
                      <a className="header-nav-link" href="#localizacao">
                        Localização
                      </a>
                    </li>
                  </ul>
                </nav>
                <div className="share-control">
                  <button
                    className="share"
                    aria-label={
                      mensagem === copied
                        ? "Link copiado"
                        : "Compartilhar cartão"
                    }
                    onClick={compartilhar}
                    aria-busy={busy}
                    disabled={busy}
                  >
                    {mensagem === copied ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-share2 lucide-share-2"
                        data-icon="inline-start"
                        aria-hidden="true"
                      >
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line>
                        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line>
                      </svg>
                    )}
                  </button>
                  <p
                    role="status"
                    aria-live="polite"
                    className={mensagem === copied ? "share-status" : "sr-only"}
                  >
                    {mensagem}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main id="conteudo" tabIndex={-1}>
          <section
            aria-label="Apresentação e canais oficiais"
            className="hero-section"
          >
            <div className="site-container">
              <div className="hero-grid">
                <div className="hero-visual-wrap" data-reveal="true">
                  <figure className="hero-visual">
                    <img
                      alt="Colunas de arquitetura clássica em um estudo visual ilustrativo, sem retratar a sede do escritório"
                      decoding="async"
                      className="hero-image object-cover"
                      sizes="(max-width: 1023px) calc(100vw - 40px), (max-width: 1279px) 46vw, 568px"
                      srcSet="/cartao/architecture-384.avif 384w, /cartao/architecture-640.avif 640w, /cartao/architecture-750.avif 750w, /cartao/architecture-828.avif 828w, /cartao/architecture-1080.avif 1080w, /cartao/architecture-1200.avif 1200w, /cartao/architecture-1920.avif 1920w"
                      src="/cartao/architecture-750.avif"
                    />
                    <div className="hero-image-shade" aria-hidden="true"></div>
                    <figcaption className="hero-caption">
                      <div className="flex flex-col gap-6">
                        <p className="eyebrow text-primary">
                          Ética. Técnica. Proximidade.
                        </p>
                        <div className="flex flex-col gap-4">
                          <p className="hero-quote font-serif text-balance">
                            Cada história merece
                            <br />
                            <em>um olhar atento.</em>
                          </p>
                          <p className="text-base leading-relaxed text-foreground/80">
                            O primeiro passo é uma boa conversa.
                          </p>
                        </div>
                        <span className="image-caption">
                          Imagem arquitetônica ilustrativa
                        </span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
                <div className="hero-contact-wrap">
                  <div className="hero-contact">
                    <div data-reveal="true">
                      <div className="brand-presentation">
                        <button
                          popoverTarget="contato-cartao"
                          aria-label="Salvar contato ou ligar"
                        >
                          <img
                            alt="Monograma oficial de Bonvino &amp; Pereira"
                            loading="eager"
                            width="150"
                            height="150"
                            decoding="async"
                            className="brand-logo"
                            sizes="80px"
                            srcSet="/cartao/brand-logo-96.avif 96w, /cartao/brand-logo-128.avif 128w, /cartao/brand-logo-256.avif 256w"
                            src="/cartao/brand-logo-96.avif"
                          />
                        </button>
                        <div
                          popover="auto"
                          id="contato-cartao"
                          className={s.contact}
                        >
                          <button onClick={salvar}>Salvar contato</button>
                          <a href={"tel:" + numero}>Ligar</a>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <h1 className="brand-heading font-serif text-balance">
                            Bonvino &amp; Pereira
                          </h1>
                          <p className="brand-descriptor">Advocacia</p>
                        </div>
                        <p className="brand-tagline text-pretty">
                          Advocacia técnica e estratégica.
                        </p>
                      </div>
                    </div>
                    <nav aria-label="Canais de contato e informações do escritório">
                      <ul className="flex flex-col gap-2.5">
                        <li data-reveal="true">
                          <a
                            href="https://wa.me/5511917376916?text=Ol%C3%A1%21+Gostaria+de+entrar+em+contato+com+o+escrit%C3%B3rio+Bonvino+%26+Pereira."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-link contact-link-primary"
                            data-contact="whatsapp"
                          >
                            <span className="contact-link-inner">
                              <span className="contact-link-icon">
                                <span
                                  aria-hidden="true"
                                  className="brand-icon whatsapp-icon size-5"
                                ></span>
                              </span>
                              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="contact-link-title">
                                  Fale com nossa equipe
                                </span>
                                <span className="contact-link-detail">
                                  Atendimento pelo WhatsApp
                                </span>
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-up-right contact-link-arrow size-4"
                                aria-hidden="true"
                              >
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                              </svg>
                            </span>
                            <span className="sr-only">
                              {" "}
                              (abre em uma nova aba)
                            </span>
                          </a>
                        </li>
                        <li data-reveal="true">
                          <a
                            href={FIRM.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-link"
                            data-contact="instagram"
                          >
                            <span className="contact-link-inner">
                              <span className="contact-link-icon">
                                <span
                                  aria-hidden="true"
                                  className="brand-icon instagram-icon size-5"
                                ></span>
                              </span>
                              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="contact-link-title">
                                  Nosso Instagram
                                </span>
                                <span className="contact-link-detail">
                                  @bonvinoepereira
                                </span>
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-up-right contact-link-arrow size-4"
                                aria-hidden="true"
                              >
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                              </svg>
                            </span>
                            <span className="sr-only">
                              {" "}
                              (abre em uma nova aba)
                            </span>
                          </a>
                        </li>
                        <li data-reveal="true">
                          <a
                            href={FIRM.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-link"
                            data-contact="maps"
                          >
                            <span className="contact-link-inner">
                              <span className="contact-link-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-map-pin size-5"
                                  aria-hidden="true"
                                >
                                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                                  <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                              </span>
                              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="contact-link-title">
                                  Como chegar
                                </span>
                                <span className="contact-link-detail">
                                  Encontre o escritório no Google
                                </span>
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-up-right contact-link-arrow size-4"
                                aria-hidden="true"
                              >
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                              </svg>
                            </span>
                            <span className="sr-only">
                              {" "}
                              (abre em uma nova aba)
                            </span>
                          </a>
                        </li>
                        <li data-reveal="true">
                          <a
                            href="#escritorio"
                            className="contact-link"
                            data-contact="about"
                          >
                            <span className="contact-link-inner">
                              <span className="contact-link-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-building2 lucide-building-2 size-5"
                                  aria-hidden="true"
                                >
                                  <path d="M10 12h4"></path>
                                  <path d="M10 8h4"></path>
                                  <path d="M14 21v-3a2 2 0 0 0-4 0v3"></path>
                                  <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path>
                                  <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path>
                                </svg>
                              </span>
                              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="contact-link-title">
                                  Conheça o escritório
                                </span>
                                <span className="contact-link-detail">
                                  O Direito começa com a escuta
                                </span>
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-down contact-link-arrow size-4"
                                aria-hidden="true"
                              >
                                <path d="M12 5v14"></path>
                                <path d="m19 12-7 7-7-7"></path>
                              </svg>
                            </span>
                          </a>
                        </li>
                        <li data-reveal="true">
                          <a
                            href="#atuacao"
                            className="contact-link"
                            data-contact="practice"
                          >
                            <span className="contact-link-inner">
                              <span className="contact-link-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-scale size-5"
                                  aria-hidden="true"
                                >
                                  <path d="M12 3v18"></path>
                                  <path d="m19 8 3 8a5 5 0 0 1-6 0zV7"></path>
                                  <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"></path>
                                  <path d="m5 8 3 8a5 5 0 0 1-6 0zV7"></path>
                                  <path d="M7 21h10"></path>
                                </svg>
                              </span>
                              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="contact-link-title">
                                  Áreas de atuação
                                </span>
                                <span className="contact-link-detail">
                                  Penal, Tributário e Societário
                                </span>
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-down contact-link-arrow size-4"
                                aria-hidden="true"
                              >
                                <path d="M12 5v14"></path>
                                <path d="m19 12-7 7-7-7"></path>
                              </svg>
                            </span>
                          </a>
                        </li>
                      </ul>
                    </nav>
                    <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-map-pin size-3.5"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      São Paulo, SP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section
            id="escritorio"
            aria-labelledby="about-heading"
            className="content-section"
          >
            <div className="site-container">
              <div data-reveal="true">
                <div className="about-grid">
                  <div className="flex flex-col gap-5">
                    <p className="eyebrow text-primary">O escritório</p>
                    <h2
                      id="about-heading"
                      className="section-heading whitespace-pre-line font-serif text-balance"
                    >
                      Técnica no {"Direito.\nProximidade no diálogo."}
                    </h2>
                  </div>
                  <div className="flex flex-col gap-7">
                    <div className="flex flex-col gap-4">
                      <p className="text-base leading-relaxed text-muted-foreground">
                        Bonvino &amp; Pereira é um escritório de advocacia com
                        atuação em Direito Penal, Tributário e Societário,
                        sediado em São Paulo.
                      </p>
                      <p className="text-base leading-relaxed text-muted-foreground">
                        Este é o nosso ponto de encontro. Um espaço para
                        conhecer o escritório, acessar nossos canais oficiais e
                        conversar com a equipe sobre a sua demanda jurídica.
                      </p>
                    </div>
                    <div className="founders-block">
                      <div className="flex flex-col gap-3">
                        <p className="text-sm text-muted-foreground">
                          Sócios-fundadores
                        </p>
                        <ul className="flex flex-wrap gap-x-7 gap-y-3">
                          <li className="flex flex-col gap-1">
                            <a
                              href="https://www.instagram.com/leandrobonvinoadv/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="founder-link"
                            >
                              Leandro Bonvino
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-up-right size-3.5"
                                aria-hidden="true"
                              >
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                              </svg>
                              <span className="sr-only">
                                {" "}
                                — Instagram (abre em uma nova aba)
                              </span>
                            </a>
                          </li>
                          <li className="flex flex-col gap-1">
                            <a
                              href="https://www.instagram.com/denilsonpereira.advogado/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="founder-link"
                            >
                              Denilson Pereira
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-up-right size-3.5"
                                aria-hidden="true"
                              >
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                              </svg>
                              <span className="sr-only">
                                {" "}
                                — Instagram (abre em uma nova aba)
                              </span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section
            id="atuacao"
            aria-labelledby="practice-heading"
            className="practice-section"
          >
            <div className="site-container">
              <div data-reveal="true">
                <div className="flex flex-col gap-9">
                  <div className="flex flex-col gap-4">
                    <p className="eyebrow text-primary">Áreas de atuação</p>
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                      <h2
                        id="practice-heading"
                        className="section-heading font-serif text-balance"
                      >
                        Conhecimento que orienta.
                      </h2>
                      <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
                        Conheça as frentes de atuação do escritório.
                      </p>
                    </div>
                  </div>
                  <ul className="grid gap-4 md:grid-cols-3">
                    <li className="practice-panel">
                      <div className="flex flex-col gap-5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-scale size-6 text-primary"
                          aria-hidden="true"
                        >
                          <path d="M12 3v18"></path>
                          <path d="m19 8 3 8a5 5 0 0 1-6 0zV7"></path>
                          <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"></path>
                          <path d="m5 8 3 8a5 5 0 0 1-6 0zV7"></path>
                          <path d="M7 21h10"></path>
                        </svg>
                        <div className="flex flex-col gap-2">
                          <h3 className="font-serif text-2xl text-foreground">
                            Direito Penal
                          </h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            Atuação em questões de natureza penal.
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="practice-panel">
                      <div className="flex flex-col gap-5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-receipt-text size-6 text-primary"
                          aria-hidden="true"
                        >
                          <path d="M13 16H8"></path>
                          <path d="M14 8H8"></path>
                          <path d="M16 12H8"></path>
                          <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"></path>
                        </svg>
                        <div className="flex flex-col gap-2">
                          <h3 className="font-serif text-2xl text-foreground">
                            Direito Tributário
                          </h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            Atuação em questões de natureza tributária.
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="practice-panel">
                      <div className="flex flex-col gap-5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-building2 lucide-building-2 size-6 text-primary"
                          aria-hidden="true"
                        >
                          <path d="M10 12h4"></path>
                          <path d="M10 8h4"></path>
                          <path d="M14 21v-3a2 2 0 0 0-4 0v3"></path>
                          <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path>
                          <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path>
                        </svg>
                        <div className="flex flex-col gap-2">
                          <h3 className="font-serif text-2xl text-foreground">
                            Direito Societário
                          </h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            Atuação em questões de natureza societária.
                          </p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
          <section
            id="localizacao"
            aria-labelledby="location-heading"
            className="location-section"
          >
            <div className="site-container">
              <div data-reveal="true">
                <div className="location-panel">
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col gap-5">
                      <p className="eyebrow text-primary">Localização</p>
                      <div className="flex items-start gap-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-map-pin mt-1 size-6 shrink-0 text-primary"
                          aria-hidden="true"
                        >
                          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <div className="flex flex-col gap-3">
                          <h2
                            id="location-heading"
                            className="location-heading font-serif text-balance"
                          >
                            Um encontro em São Paulo.
                          </h2>
                          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                            Consulte a localização oficial do escritório e trace
                            sua rota no Google Maps.
                          </p>
                        </div>
                      </div>
                    </div>
                    <a
                      href={FIRM.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="maps-link"
                    >
                      <span className="flex items-center justify-center gap-4">
                        Abrir no Google Maps
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-arrow-up-right size-4"
                          aria-hidden="true"
                        >
                          <path d="M7 7h10v10"></path>
                          <path d="M7 17 17 7"></path>
                        </svg>
                      </span>
                      <span className="sr-only"> (abre em uma nova aba)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="site-footer">
          <div className="site-container">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-2">
                  <p className="font-serif text-2xl">Bonvino &amp; Pereira</p>
                  <p className="text-sm text-muted-foreground">Advocacia</p>
                </div>
                <nav aria-label="Redes sociais e localização">
                  <ul className="flex items-center gap-2">
                    <li>
                      <a
                        href={FIRM.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social-link"
                        aria-label="Instagram (abre em uma nova aba)"
                      >
                        <span
                          aria-hidden="true"
                          className="brand-icon instagram-icon size-5"
                        ></span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social-link"
                        aria-label="WhatsApp (abre em uma nova aba)"
                      >
                        <span
                          aria-hidden="true"
                          className="brand-icon whatsapp-icon size-5"
                        ></span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={FIRM.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social-link"
                        aria-label="Localização no Google (abre em uma nova aba)"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-map-pin size-5"
                          aria-hidden="true"
                        >
                          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                      </a>
                    </li>
                    <li>
                      <a
                        href="#inicio"
                        className="footer-social-link"
                        aria-label="Voltar ao início"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-arrow-up size-5"
                          aria-hidden="true"
                        >
                          <path d="m5 12 7-7 7 7"></path>
                          <path d="M12 19V5"></path>
                        </svg>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
              <div className="footer-bottom">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    © {new Date().getFullYear()} Bonvino &amp; Pereira. Todos os
                    direitos reservados.
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Informação jurídica com ética e responsabilidade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
