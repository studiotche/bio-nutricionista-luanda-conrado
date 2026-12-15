# Nutricionista Luanda Conrado — Página de Bio

Página de links (bio do Instagram) estática, pensada para o celular, da **Luanda Conrado**, nutricionista (CRN2 17653) e mestre pela UFRGS, com foco em nutrição esportiva e saúde intestinal. Atende no Bom Fim, em Porto Alegre/RS, presencialmente em Brasília e online. A página tem foto, nome e botões (WhatsApp, consulta online, rota, Instagram e avaliações do Google), seguidos de áreas de atuação, Sobre, depoimentos, endereço com mapa e dúvidas frequentes. Tem dados estruturados (Schema.org) e prévia de link própria.

Base: a bio da Sandra Fagundes ([studiotche/bio-nutricionista-sandra-fagundes](https://github.com/studiotche/bio-nutricionista-sandra-fagundes)), com a mesma estrutura de código, tokens e fontes Newsreader + DM Sans. Coluna única de até 480px; em telas largas, a bio aparece como um cartão centralizado.

Novidades em relação à base: carrossel de depoimentos (cartão central em destaque, setas, bolinhas e troca automática a cada 6 s, que pausa ao tocar e some com "reduzir movimento"), botão de consulta online, quadro com as outras formas de atendimento (online e Brasília), horários por dia e tom de botão `mint`.

Decoração: no lugar do ramo e das formas da base, as seções Sobre, Depoimentos e a chamada final usam o fundo de folhas do site da Luana Dias (`folhas-esquerda/direita-luanda-conrado.webp`), aplicado como máscara CSS — a cor vem de `color` em `.section-leaves`. A forma salmão do topo leva uma folha do mesmo desenho (`folha-luanda-conrado.webp`).

## Identidade visual

Cores tiradas dos destaques do Instagram dela (salmão e verde-água):

| Uso | Token | Cor |
| --- | --- | --- |
| Botão principal, destaques e forma do topo | `--terracotta` / `--terracotta-deep` | `#B5563F` / `#A04A35` |
| Segundo botão, selos e textos verdes | `--sage-dark` | `#3F6A63` |
| Demais botões e quadros de atendimento | `--mint` | `#DCE9E5` |
| Bloco "Sobre" | `--block` | `#365C56` |
| Cartões, ícones e chamada final | `--sand-deep` | `#F2D9CC` |
| Fundo | `--sand` | `#F8EFE9` |
| Texto | `--ink` | `#2E2420` |

Todos os textos passam no contraste AA (4,5:1).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`: dados da profissional (`site`), botões do topo (`links`), áreas de atuação (`specialties`), depoimentos (`testimonials`), endereço (`locations`), outras formas de atendimento (`otherServices`) e dúvidas (`faqs`). Botões com `href` vazio ficam de fora da página.

Fontes usadas:

- Perfil no Google ("Nutricionista Luanda Conrado"): endereço (R. Antão de Farias, 35, Bom Fim), telefone, horários (segunda a sexta 8h–20h, sábado 8h–15h), nota 5,0 com 26 avaliações, acessibilidade, estacionamento, formas de pagamento e as fotos. Os depoimentos são trechos copiados das avaliações, sem mudar o texto.
- Instagram [@nutriluandaconrado](https://www.instagram.com/nutriluandaconrado/): especialidades (nutrição esportiva e saúde intestinal), "Nutricionista e Mestre - UFRGS - CRN2 17653", "Transformo o seu corpo de dentro para fora" e "Atendimento Presencial POA/BSB e Online".
- Linktree (linktr.ee/nutriluandaconrado): o botão "Marque sua Consulta" leva ao WhatsApp (51) 99871-9949.

## Imagens que mudam por cliente

Ficam em `public/assets/images/`:

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Foto do topo | `hero-luanda-conrado.webp` | 960×845 |
| Prévia de link (Open Graph) | `og-luanda-conrado.webp` | 1200×630 |
| Favicon (monograma "LC") | `favicon-luanda-conrado.webp` | 192×192 |
| Folhas do fundo (máscara, branco com transparência) | `folhas-esquerda-luanda-conrado.webp`, `folhas-direita-luanda-conrado.webp`, `folha-luanda-conrado.webp` | 268×752, 268×752, 375×315 |

A foto do topo é a foto de perfil do Google, que só existe em 450×450. Ela foi ampliada para 960×845, então fica um pouco suave em telas de alta densidade: vale trocar por uma foto maior da Luanda quando houver (mesmo arquivo e tamanho, e ajustar `alts.hero`). Se o campo `assets.hero` ficar vazio, a página mostra o monograma "LC" no lugar.

A cor de cada botão do topo é o campo `tone` da lista `links` (`terracotta`, `olive`, `mint` ou `sand`).

## Pendências

- **Brasília:** o Instagram diz que ela atende presencialmente em Brasília, mas não há endereço público. A página só diz para consultar datas e local pelo WhatsApp.
- **Consulta online:** o botão abre o WhatsApp com uma mensagem sobre a consulta online. Trocar se houver um link próprio de agendamento.
- **E-mail:** campo `email` vazio; confirmar se ela quer um e-mail na página.
- **Foto:** pedir uma foto em alta resolução para o topo.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main` (em Settings → Pages, a fonte precisa estar em "GitHub Actions").
