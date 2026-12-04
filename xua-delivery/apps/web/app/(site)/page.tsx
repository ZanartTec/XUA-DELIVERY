import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DistributorForm } from "./_components/distributor-form";
import { DripDrop } from "./_components/drip-drop";
import { FloatingActions } from "./_components/floating-actions";
import { HeroDrops } from "./_components/hero-drops";
import { HydrationCalc } from "./_components/hydration-calc";
import {
  ArrowIcon,
  CheckIcon,
  DropIcon,
  PhoneIcon,
  SmartphoneIcon,
  TruckIcon,
  WhatsAppIcon,
} from "./_components/icons";
import { ScrollEffects } from "./_components/scroll-effects";
import { SiteHeader } from "./_components/site-header";
import { CONTACT, DISTRIBUIDOR_MSG, FONTE_NAME, whatsappUrl } from "./_lib/site-config";
import { SITE_URL } from "./_lib/site-url";

const DESCRIPTION =
  "Água Mineral Xuá, da Fonte Estância São Luiz II em Juiz de Fora/MG. Hidratação consciente com cálcio, magnésio e potássio naturais, no galão retornável de 20 L. Baixe o app ou seja um distribuidor.";

// A imagem de compartilhamento vem de ./opengraph-image.tsx (arquivo tem prioridade).
export const metadata: Metadata = {
  title: "Água Mineral Xuá · A pureza que te move em cada gota",
  description: DESCRIPTION,
  // "/institucional" reaproveita esta página: os dois endereços apontam para "/" como oficial.
  alternates: { canonical: "/" },
  openGraph: {
    title: "Água Mineral Xuá",
    description: "A pureza que te move em cada gota. Galão retornável de 20 L direto da Fonte Estância São Luiz II.",
    url: "/",
    siteName: "Água Mineral Xuá",
    locale: "pt_BR",
    type: "website",
  },
};

/** Dados estruturados (schema.org) para o Google entender quem é a empresa. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Água Mineral Xuá",
      legalName: "São Luiz Empresa de Mineração e Águas Imp. Exp. Ltda.",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/site/logo.svg`,
      slogan: "A pureza que te move em cada gota",
      description: DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Juiz de Fora",
        addressRegion: "MG",
        addressCountry: "BR",
      },
      areaServed: { "@type": "City", name: "Juiz de Fora" },
      sameAs: [CONTACT.instagramUrl],
      contactPoint: [
        {
          // SAC: o fixo da fonte é só para suporte, dúvidas e reclamações.
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: CONTACT.phoneFonte,
          areaServed: "BR",
          availableLanguage: "Portuguese",
        },
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: `+${CONTACT.whatsappDistribuidor}`,
          areaServed: "BR",
          availableLanguage: "Portuguese",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: "Água Mineral Xuá",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

const d = (i: number) => ({ "--d": i }) as React.CSSProperties;

// Onda periódica (período = metade da largura): deslizar -50% fecha o loop sem emenda.
const WAVE_LOOP = "M0 60C240 20 480 20 720 60S1200 100 1440 60S1920 20 2160 60S2640 100 2880 60V120H0z";

/** Três camadas de onda deslizando em velocidades e sentidos diferentes (só translateX). */
function WaveLayers({ className }: { className: string }) {
  return (
    <div className={`xs-waves ${className}`} aria-hidden>
      {["c", "b", "a"].map((k) => (
        <svg key={k} className={`is-${k}`} viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE_LOOP} />
        </svg>
      ))}
    </div>
  );
}

const MARQUEE = [
  "Água Mineral Xuá",
  "Hidratação consciente",
  "Cálcio · Magnésio · Potássio",
  "Galão retornável de 20 L",
  FONTE_NAME,
  "Juiz de Fora · MG",
  "Menos plástico no mundo",
];

const GALLERY = [
  { src: "/site/fonte.jpg", alt: `Casa de proteção da ${FONTE_NAME}, cercada de mata`, cap: FONTE_NAME, cls: "g1" },
  { src: "/site/envase-galoes.jpg", alt: "Galões da Água Mineral Xuá na máquina de envase", cap: "Galões envasados", cls: "g2" },
  { src: "/site/reservatorios.jpg", alt: "Reservatórios de aço inox", cap: "Reservatórios inox", cls: "g3" },
  { src: "/site/laboratorio.jpg", alt: "Técnico analisando amostras no laboratório interno", cap: "Laboratório interno", cls: "g4" },
  { src: "/site/envase-linha.jpg", alt: "Linha de envase de garrafas com operador", cap: "Linha de envase", cls: "g5" },
  { src: "/site/fabrica.jpg", alt: "Vista do complexo industrial entre áreas verdes", cap: "Complexo industrial", cls: "g6" },
  { src: "/site/expedicao.jpg", alt: "Equipe carregando galões da Água Mineral Xuá no caminhão", cap: "Expedição", cls: "g7" },
];

export default function InstitutionalPage() {
  return (
    <div className="xs-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <noscript>
        <style>{"html .xs [data-play]:not(.is-in) *{animation-play-state:running!important}"}</style>
      </noscript>
      <ScrollEffects />
      <SiteHeader />

      <main>
        {/* HERO */}
        <section className="xs-hero" id="inicio" aria-labelledby="h-hero" data-live>
          <div className="xs-blob xs-blob-a" aria-hidden />
          <div className="xs-blob xs-blob-b" aria-hidden />
          <div className="xs-wrap xs-hero-in">
            <div className="xs-hero-copy">
              <Link className="xs-app-pill xs-anim" style={d(0)} href={CONTACT.appUrl} prefetch={false}>
                <span className="xs-app-pill-tag">Novo</span>
                <SmartphoneIcon />
                Aplicativo Água Mineral Xuá: peça em poucos toques
                <ArrowIcon />
              </Link>
              <h1 id="h-hero" className="xs-hero-title">
                <span className="xs-line"><span style={d(1)}>A pureza que</span></span>{" "}
                <span className="xs-line"><span style={d(2)}>te move em</span></span>{" "}
                <span className="xs-line"><span style={d(3)}><em>cada gota.</em></span></span>
              </h1>
              <p className="xs-lede xs-anim" style={d(4)}>
                Hidratação consciente começa pela água que você escolhe. A Água Mineral Xuá nasce na {FONTE_NAME}, em
                Juiz de Fora, e traz cálcio, magnésio e potássio naturais que ajudam a repor os sais minerais do seu dia.
              </p>
              <div className="xs-hero-ctas xs-anim" style={d(5)}>
                <Link className="xs-btn xs-btn-primary xs-btn-lg" href={CONTACT.appUrl} prefetch={false}>
                  <DripDrop />
                  Baixe o app
                </Link>
                <a className="xs-btn xs-btn-ghost xs-btn-lg" href="#distribuidor">
                  Seja um distribuidor
                  <ArrowIcon />
                </a>
              </div>
              <div className="xs-hero-facts xs-anim" style={d(6)}>
                <div>
                  <b>Ca · Mg · K</b>
                  sais minerais naturais
                </div>
                <div>
                  <b>
                    <span data-count="100">100</span>%
                  </b>
                  natural, sem tratamento químico
                </div>
                <div>
                  <b>
                    <span data-count="20">20</span> L
                  </b>
                  galão retornável e higienizado
                </div>
              </div>
            </div>

            {/* Palco do galão: as animações esperam o bloco aparecer (data-play). */}
            <div className="xs-hero-visual" data-play>
              <HeroDrops />
              <div className="xs-pool" aria-hidden>
                <span className="xs-pool-wave" />
                <span className="xs-pool-wave is-b" />
              </div>
              <div className="xs-galao">
                <div className="xs-galao-px" data-parallax style={{ "--pl": 26 } as React.CSSProperties}>
                  <Image
                    src="/site/galao.png"
                    alt="Galão de 20 litros da Água Mineral Xuá, sem gás"
                    width={750}
                    height={1000}
                    priority
                    sizes="(max-width: 900px) 80vw, 420px"
                  />
                </div>
              </div>
              <span className="xs-splash" aria-hidden />
              <span className="xs-splash is-b" aria-hidden />
              <div className="xs-tag xs-tag-a">
                <b data-count="40">40</b>garrafinhas de 500 ml cabem em um galão de Água Mineral Xuá
              </div>
              <div className="xs-tag xs-tag-b">
                <span className="xs-tag-dot" />
                <span className="xs-tag-txt">Sem tratamento químico</span>
              </div>
            </div>
          </div>
          <WaveLayers className="xs-hero-waves" />
        </section>

        {/* FAIXA */}
        <div className="xs-marquee" aria-hidden data-live>
          <div className="xs-marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="xs-marquee-group">
                {MARQUEE.map((m) => (
                  <span key={m}>
                    {m}
                    <DropIcon />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* PERFIS — o funil */}
        <section className="xs-paths" aria-labelledby="h-paths">
          <div className="xs-wrap">
            <div className="xs-paths-intro" data-reveal>
              <span className="xs-eyebrow is-lime">Comece por aqui</span>
              <h2 id="h-paths">Como podemos te atender?</h2>
              <p>Escolha o seu caminho e fale direto com quem resolve.</p>
            </div>
            <div className="xs-path-list is-two">
              <article className="xs-path" data-reveal data-tilt style={d(0)}>
                <span className="xs-path-ico"><SmartphoneIcon /></span>
                <span className="xs-who">Casa, escritório, loja</span>
                <h3>Receba em sua casa ou empresa</h3>
                <p>Peça a Água Mineral Xuá pelo aplicativo em poucos toques e receba do distribuidor mais próximo.</p>
                <Link className="xs-go" href={CONTACT.appUrl} prefetch={false}>
                  Baixe o app <ArrowIcon />
                </Link>
              </article>
              <article className="xs-path is-feature" data-reveal data-tilt style={d(1)}>
                <span className="xs-path-ico"><WhatsAppIcon /></span>
                <span className="xs-who">Negócios</span>
                <h3>Seja um distribuidor</h3>
                <p>Quer revender ou distribuir Água Mineral Xuá na sua região? Fale com o comercial pelo WhatsApp.</p>
                <a className="xs-go" href={whatsappUrl(DISTRIBUIDOR_MSG)} target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp <ArrowIcon />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* HIDRATAÇÃO CONSCIENTE */}
        <section className="xs-section xs-conscious" id="consciente" aria-labelledby="h-consc" data-live>
          <div className="xs-wrap xs-two">
            <div data-reveal="left">
              <span className="xs-eyebrow">Sustentabilidade e retornabilidade</span>
              <h2 id="h-consc">Um galão de água mineral de 20 L retornável = Menos plástico no mundo.</h2>
              <p className="xs-lede">
                Cada garrafinha descartável vira lixo depois de alguns goles. O galão de água mineral retornável Xuá volta
                para a fonte, é higienizado e envasado novamente.
              </p>
              <ol className="xs-steps">
                <li>
                  <b>Receba o galão de 20 L</b>
                  <span>Em casa, no escritório ou na loja, pelo app.</span>
                </li>
                <li>
                  <b>Abasteça a sua garrafa</b>
                  <span>Leve para o trabalho, a academia, a faculdade.</span>
                </li>
                <li>
                  <b>Devolva o vazio, receba o cheio</b>
                  <span>O galão volta para a fonte, é higienizado e envasado de novo.</span>
                </li>
              </ol>
            </div>
            <HydrationCalc />
          </div>
        </section>

        {/* COMPOSIÇÃO E SAÚDE */}
        <section className="xs-section xs-water" id="agua" aria-labelledby="h-water">
          <div className="xs-wrap">
            <div className="xs-water-head" data-reveal>
              <div>
                <span className="xs-eyebrow">Composição e saúde</span>
                <h2 id="h-water">Minerais naturais em cada gota.</h2>
              </div>
              <p className="xs-lede">
                A Água Mineral Xuá percorre camadas de rocha por anos até chegar à fonte e, no caminho, ganha os sais
                minerais que o seu corpo usa todos os dias. Sem tratamento químico.
              </p>
            </div>

            <div className="xs-minerals">
              {[
                ["Ca", "2+", "Cálcio", "Ajuda a formar e manter ossos e dentes fortes."],
                ["Mg", "2+", "Magnésio", "Apoia músculos e sistema nervoso, e ajuda contra a fadiga."],
                ["K", "+", "Potássio", "Equilibra os líquidos do corpo e repõe o que sai no suor."],
                ["HCO₃", "−", "Bicarbonato", "Participa do equilíbrio do pH e favorece a digestão."],
              ].map(([sym, ch, name, txt], i) => (
                <div className="xs-mineral" key={name} data-reveal="flip" style={d(i)}>
                  <div className="xs-sym">
                    {sym}
                    <sup>{ch}</sup>
                  </div>
                  <h3>{name}</h3>
                  <p>{txt}</p>
                </div>
              ))}
            </div>

            <div className="xs-benefit-list xs-benefit-list-wide">
              {[
                ["Mais disposição e foco", "Mesmo uma desidratação leve traz cansaço e falta de concentração.", <path key="a" d="M12 3a6 6 0 0 0-6 6c0 2.5 1.5 3.6 2 5.5h8c.5-1.9 2-3 2-5.5a6 6 0 0 0-6-6zM9 18h6M10 21h4" />],
                ["Reposição de sais minerais", "Depois do treino ou de um dia quente, a água mineral repõe o que se perdeu.", <path key="c" d="M13 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM7 21l3-6 3 2v4M10 15l1-5 4 3h3M6 11l3-3h3" />],
                ["Corpo em equilíbrio", "Regula a temperatura e ajuda rins e intestino a funcionarem bem.", <path key="b" d="M3 12h4l3-8 4 16 3-8h4" />],
                ["Hábito de todo dia", "Cerca de 2 litros por dia: com a garrafa cheia por perto, fica fácil.", <path key="d" d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />],
              ].map(([title, txt, icon], i) => (
                <div className="xs-benefit" key={title as string} data-reveal style={d(i)}>
                  <div className="xs-ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {icon}
                    </svg>
                  </div>
                  <h3>{title}</h3>
                  <p>{txt}</p>
                </div>
              ))}
            </div>
            <div className="xs-minerals-foot" data-reveal>
              <span>Água mineral natural, sem gás, envasada como sai da fonte.</span>
              <b>A composição completa da Água Mineral Xuá está no rótulo de cada galão.</b>
            </div>
          </div>
        </section>

        {/* DA FONTE ATÉ VOCÊ */}
        <section className="xs-section xs-source" id="qualidade" aria-labelledby="h-src" data-live data-glow>
          <WaveLayers className="xs-waves-light is-flip" />
          <span className="xs-glow" aria-hidden />
          <div className="xs-wrap">
            <div className="xs-source-top" data-reveal>
              <div>
                <span className="xs-eyebrow is-sky">Controle e garantia de qualidade</span>
                <h2 id="h-src">Da fonte até a sua garrafa.</h2>
              </div>
              <p className="xs-lede">
                Tecnologia de envase que preserva as características físico-químicas e microbiológicas da água, do jeito
                que ela sai da fonte.
              </p>
            </div>

            <ol className="xs-flow" data-reveal>
              {[
                ["Captação", `Água protegida na ${FONTE_NAME}.`],
                ["Reservatórios", "Tanques de aço inox guardam a água."],
                ["Higienização", "Cada galão retornável é higienizado."],
                ["Envase", "O galão é envasado e lacrado."],
                ["Distribuição", "Pelo app, a Água Mineral Xuá chega até você."],
              ].map(([t, p], i) => (
                <li key={t} style={d(i)}>
                  <div className="xs-dot">{i + 1}</div>
                  <div>
                    <h3>{t}</h3>
                    <p>{p}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="xs-gallery">
              {GALLERY.map((g, i) => (
                <figure className={g.cls} key={g.src} data-reveal="wipe" style={d(i)}>
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width: 860px) 50vw, 33vw" />
                  <figcaption>{g.cap}</figcaption>
                </figure>
              ))}
            </div>

            <div className="xs-quality is-two">
              {[
                ["Boas Práticas de Fabricação", "Procedimentos padronizados em todo o processo, da captação ao galão lacrado."],
                ["Normas ANM e Anvisa", "Envase conforme as especificações da Agência Nacional de Mineração e da Anvisa."],
              ].map(([t, p], i) => (
                <div key={t} data-reveal style={d(i)}>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <WaveLayers className="xs-waves-light" />
        </section>

        {/* HISTÓRIA */}
        <section className="xs-section xs-history" id="historia" aria-labelledby="h-hist">
          <div className="xs-wrap xs-history-in">
            <div className="xs-history-body" data-reveal="left">
              <span className="xs-eyebrow">Nossa história</span>
              <h2 id="h-hist">Tradição de Juiz de Fora desde os anos 90.</h2>
              <p className="xs-lede">
                Uma marca que cresceu junto com a cidade e está nas corridas, nas trilhas, nos campos e nos grandes eventos
                da região.
              </p>
            </div>
            <ol className="xs-timeline">
              <li data-reveal>
                <div className="xs-when">Anos 90</div>
                <p>A Água Mineral Xuá chega às casas e empresas de Juiz de Fora.</p>
                <div className="xs-tl-img is-truck">
                  <Image src="/site/caminhao.jpg" alt="Caminhão de entrega com a marca Água Mineral Xuá" fill sizes="(max-width: 900px) 90vw, 520px" />
                </div>
              </li>
              <li data-reveal>
                <div className="xs-when">No esporte</div>
                <p>Mountain bike, corridas, triatlo e futebol: a Água Mineral Xuá hidrata quem se move.</p>
                <div className="xs-tl-img">
                  <Image src="/site/evento-mtb.jpg" alt="Garrafa inflável da Água Mineral Xuá em evento de mountain bike" fill sizes="(max-width: 900px) 90vw, 520px" />
                </div>
              </li>
              <li className="is-now" data-reveal>
                <div className="xs-when">Hoje</div>
                <p>Nova identidade, Aplicativo Água Mineral Xuá e uma rede de distribuidores em expansão.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* APP */}
        <section className="xs-app" id="app" aria-labelledby="h-app" data-live>
          <div className="xs-wrap">
            <div className="xs-app-band" data-reveal="scale">
              <div className="xs-app-copy">
                <span className="xs-eyebrow is-lime">Aplicativo Água Mineral Xuá</span>
                <h2 id="h-app">Sua água mineral em poucos toques.</h2>
                <p className="xs-lede">
                  Baixe o app, peça o seu galão de 20 L e acompanhe a entrega do distribuidor mais próximo, em casa ou na
                  empresa.
                </p>
                <div className="xs-app-ctas">
                  <Link className="xs-btn xs-btn-lime xs-btn-lg" href={CONTACT.appUrl} prefetch={false}>
                    <SmartphoneIcon />
                    Baixe o app
                  </Link>
                </div>
                <p className="xs-app-login">
                  Já tem conta? <Link href={CONTACT.appLogin} prefetch={false}>Entrar no app</Link>
                </p>
              </div>
              <div className="xs-app-visual" aria-hidden data-play>
                <div className="xs-ring" />
                <div className="xs-ring is-b" />
                {/* o celular gira em 3D preso à rolagem; as telas se alternam: pedir → confirmado → a caminho */}
                <div className="xs-phone-3d">
                  <div className="xs-phone">
                    <div className="xs-phone-screen">
                      <div className="xs-ph-scr is-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="xs-ph-logo" src="/site/logo.svg" alt="" />
                        <div className="xs-ph-t">Olá! Vamos pedir a sua água?</div>
                        <div className="xs-ph-item">
                          <Image src="/site/galao.png" alt="" width={34} height={45} />
                          <div>
                            Galão 20 L<small>Água Mineral Xuá</small>
                          </div>
                        </div>
                        <div className="xs-ph-item is-dim">
                          <span className="xs-ph-re">⟳</span>
                          <div>
                            Pedir de novo<small>Seu último pedido</small>
                          </div>
                        </div>
                        <div className="xs-ph-btn">Pedir agora</div>
                      </div>
                      <div className="xs-ph-scr is-2">
                        <span className="xs-ph-ok">
                          <CheckIcon />
                        </span>
                        <div className="xs-ph-t">Pedido confirmado!</div>
                        <p className="xs-ph-sub">O distribuidor do seu bairro já recebeu o seu pedido.</p>
                        <div className="xs-ph-item">
                          <Image src="/site/galao.png" alt="" width={34} height={45} />
                          <div>
                            1 × Galão 20 L<small>Troca do galão vazio</small>
                          </div>
                        </div>
                      </div>
                      <div className="xs-ph-scr is-3">
                        <div className="xs-ph-t">A caminho</div>
                        <p className="xs-ph-sub">O seu galão já saiu para entrega.</p>
                        <div className="xs-ph-route">
                          <span className="xs-ph-pin is-a" />
                          <span className="xs-ph-truck">
                            <TruckIcon />
                          </span>
                          <span className="xs-ph-pin is-b">
                            <DropIcon />
                          </span>
                        </div>
                        <div className="xs-ph-btn is-ghost">Acompanhar pedido</div>
                      </div>
                    </div>
                  </div>
                  <div className="xs-ph-toast">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/site/logo.svg" alt="" />
                    <div>
                      <b>Água Mineral Xuá</b>Seu pedido saiu para entrega
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DISTRIBUIDOR */}
        <section className="xs-section xs-dist" id="distribuidor" aria-labelledby="h-dist">
          <div className="xs-wrap xs-two">
            <div data-reveal="left">
              <span className="xs-eyebrow">Distribuição e revenda</span>
              <h2 id="h-dist">Seja um distribuidor da Água Mineral Xuá.</h2>
              <p className="xs-lede">
                Leve uma marca tradicional de Juiz de Fora para a sua região. O comercial atende pelo WhatsApp e apresenta
                as condições para distribuidores e revendedores.
              </p>
              <div className="xs-perks">
                {[
                  ["Excelência", "Água mineral natural com controle de qualidade da fonte ao galão.", <path key="a" pathLength={1} d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.3l7-.8z" />],
                  ["Frescor", "Produção própria em Juiz de Fora e logística de distribuição estruturada.", <path key="b" pathLength={1} d="M12 2.5c3 4.3 7 7.5 7 11.5a7 7 0 0 1-14 0c0-4 4-7.2 7-11.5z" />],
                  ["Bons negócios", "Produto de giro constante para casas, escritórios, lojas e empresas.", <path key="c" pathLength={1} d="M3 17l6-6 4 4 8-8M15 7h6v6" />],
                  ["Pedidos pelo app", "Os pedidos dos consumidores da sua região chegam organizados no painel do distribuidor.", <path key="d" pathLength={1} d="M6 2h12a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM8 8h8M8 12h8M8 16h5" />],
                ].map(([t, p, icon], i) => (
                  <div className="xs-perk" key={t as string} style={{ "--p": i } as React.CSSProperties}>
                    <div className="xs-ico is-green">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        {icon}
                      </svg>
                    </div>
                    <div>
                      <b>{t}</b>
                      <span>{p}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <DistributorForm />
          </div>
        </section>

      </main>

      <footer className="xs-footer">
        <WaveLayers className="xs-waves-mist is-flip" />
        <div className="xs-wrap xs-footer-in">
          <div className="xs-footer-brand" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/site/logo.svg" alt="Água Mineral Xuá" width={92} height={92} />
            <div className="xs-slogan">
              A pureza que te
              <br />
              move em cada gota.
            </div>
          </div>
          <div>
            <h4>Navegue</h4>
            <ul>
              <li><a href="#agua">Composição e saúde</a></li>
              <li><a href="#consciente">Retornável</a></li>
              <li><a href="#qualidade">Qualidade</a></li>
              <li><a href="#historia">Nossa história</a></li>
            </ul>
          </div>
          <div>
            <h4>Pedidos e negócios</h4>
            <ul>
              <li><Link href={CONTACT.appUrl} prefetch={false}>Baixe o app</Link></li>
              <li><Link href={CONTACT.appLogin} prefetch={false}>Entrar no app</Link></li>
              <li><a href={whatsappUrl(DISTRIBUIDOR_MSG)} target="_blank" rel="noopener noreferrer">Distribuidores: <span className="xs-nowrap">{CONTACT.whatsappDistribuidorLabel}</span></a></li>
              <li><a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram {CONTACT.instagramHandle}</a></li>
              <li><Link href="/links">Todos os links</Link></li>
            </ul>
          </div>
          <div className="xs-sac" id="sac">
            <h4>SAC</h4>
            <p>Serviço de Atendimento ao Consumidor: suporte, dúvidas ou reclamações.</p>
            <a className="xs-sac-num" href={`tel:${CONTACT.phoneFonte}`}>
              <PhoneIcon /> {CONTACT.phoneFonteLabel}
            </a>
          </div>
          <div className="xs-legal">
            <span>© {new Date().getFullYear()} São Luiz Empresa de Mineração e Águas Imp. Exp. Ltda. · Água Mineral Xuá</span>
            <span>{FONTE_NAME} · Juiz de Fora, MG · Água mineral natural sem gás</span>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}
