/**
 * Dados de contato e links públicos da Água Mineral Xuá.
 * Fonte única para o site institucional (/) e para a página de links (/links):
 * trocar um número ou incluir um link novo é só editar este arquivo.
 */

export const CONTACT = {
  /** WhatsApp do comercial (distribuidores e revendedores), só dígitos com DDI. */
  whatsappDistribuidor: "5532984164334",
  whatsappDistribuidorLabel: "(32) 98416-4334",
  /**
   * Telefone fixo da fonte: só para o SAC (suporte, dúvidas e reclamações).
   * Não usar em chamadas de venda — pedidos vão pelo aplicativo.
   */
  phoneFonte: "+553231421031",
  phoneFonteLabel: "(32) 3142-1031",
  instagramHandle: "@aguamineralxua",
  instagramUrl: "https://www.instagram.com/aguamineralxua/",
  /**
   * Destino de todos os botões "Baixe o app". Hoje é o cadastro do app web (PWA);
   * quando houver link de loja, troque só aqui.
   */
  appUrl: "/register",
  /** Rotas do app de pedidos (este mesmo projeto). */
  appRegister: "/register",
  appLogin: "/login",
} as const;

export const FONTE_NAME = "Fonte Estância São Luiz II";

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappDistribuidor}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DISTRIBUIDOR_MSG = "Olá! Tenho interesse em ser distribuidor da Água Mineral Xuá.";

export type LinkIcon = "site" | "app" | "whatsapp" | "phone" | "instagram" | "truck";

export interface PublicLink {
  label: string;
  sub?: string;
  href: string;
  icon: LinkIcon;
  /** Destaque visual (primeiro botão, chamada principal). */
  featured?: boolean;
  external?: boolean;
}

/** Botões da página /links, na ordem em que aparecem. */
export const PUBLIC_LINKS: PublicLink[] = [
  {
    label: "Baixe o app Água Mineral Xuá",
    sub: "Receba em sua casa ou empresa",
    href: CONTACT.appUrl,
    icon: "app",
    featured: true,
  },
  {
    label: "Conheça a Água Mineral Xuá",
    sub: "Nosso site",
    href: "/institucional",
    icon: "site",
  },
  {
    label: "Seja um distribuidor",
    sub: `WhatsApp ${CONTACT.whatsappDistribuidorLabel}`,
    href: whatsappUrl(DISTRIBUIDOR_MSG),
    icon: "truck",
    external: true,
  },
  {
    label: "Instagram",
    sub: CONTACT.instagramHandle,
    href: CONTACT.instagramUrl,
    icon: "instagram",
    external: true,
  },
  {
    label: "SAC · Atendimento ao consumidor",
    sub: `${CONTACT.phoneFonteLabel} · suporte, dúvidas ou reclamações`,
    href: `tel:${CONTACT.phoneFonte}`,
    icon: "phone",
  },
];

/**
 * Rotas do app (outro layout raiz): a navegação até elas recarrega a página inteira,
 * então o prefetch do Next só baixaria CSS e fontes do app à toa.
 */
export function isAppRoute(href: string): boolean {
  return ["/register", "/login", "/app"].some((p) => href === p || href.startsWith(`${p}/`) || href.startsWith(`${p}?`));
}
