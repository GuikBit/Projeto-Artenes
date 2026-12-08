# Design System — Artenes / Omnia Platform

> Referencia de identidade visual para manter consistencia em todas as telas e rotas do projeto.

---

## 1. Paleta de Cores

### Cores Primarias (Accent)

| Token               | Valor                                   | Uso                                      |
|----------------------|-----------------------------------------|------------------------------------------|
| `--accent`           | `oklch(51.526% 0.1871 266.521)` / `#365bd1` | Botoes, gradientes, destaques, glows     |
| `--accent-secondary` | `#C74BF2`                               | Gradientes secundarios, acentos alternativos |

### Gradiente Principal
```css
background: linear-gradient(to right, var(--accent), var(--accent-secondary));
/* Tailwind: bg-gradient-to-r from-accent to-accent-secondary */
```

### Superficies (Dark Theme)

| Token                | Valor                      | Uso                                    |
|----------------------|----------------------------|----------------------------------------|
| `--background`       | `oklch(0.08 0 0)` ~`#13141B` | Fundo geral da pagina                  |
| `--surface-dark`     | `#060010`                  | Hero, secoes imersivas                 |
| `--surface-card`     | `#000000`                  | Cards, containers                      |
| `--card`             | `oklch(0.12 0 0)`         | Fundo de cards                         |
| `bg-[#061028]`       | `#061028`                  | Pricing section (dark blue)            |

### Texto

| Token                  | Valor               | Uso                              |
|------------------------|----------------------|----------------------------------|
| `--foreground`         | `oklch(0.98 0 0)`   | Texto principal (quase branco)   |
| `--card-foreground`    | `oklch(0.98 0 0)`   | Texto em cards                   |
| `--muted-foreground`   | `oklch(0.65 0 0)`   | Texto secundario, descricoes     |
| `white/55`             | `rgba(255,255,255,0.55)` | Links de navegacao           |
| `white/95`             | `rgba(255,255,255,0.95)` | Links hover                  |

### Bordas

| Token       | Valor               | Uso                          |
|-------------|----------------------|------------------------------|
| `--border`  | `oklch(0.22 0 0)`   | Bordas padrao                |
| `white/0.06`| `rgba(255,255,255,0.06)` | Bordas sutis (dropdown)  |
| `accent/30` | `rgba(54,91,209,0.3)` | Bordas com destaque        |

### Cores de Integracao

| Plataforma | Cor       |
|------------|-----------|
| WhatsApp   | `#25D366` |
| Telegram   | `#26A5E4` |
| Instagram  | `#E4405F` |
| Facebook   | `#1877F2` |
| Telefone   | `#8B5CF6` |
| Email      | `#F59E0B` |

### Cores de Metricas

| Tipo     | Cor principal | Glow                          |
|----------|---------------|-------------------------------|
| Positivo | `#22c55e`     | `rgba(34, 197, 94, 0.15)`    |
| Negativo | `#ef4444`     | `rgba(239, 68, 68, 0.15)`    |
| Neutro   | `#365bd1`     | `rgba(54, 91, 209, 0.15)`    |

---

## 2. Tipografia

### Fonte

| Tipo     | Familia           |
|----------|-------------------|
| Sans     | `Geist`           |
| Mono     | `Geist Mono`      |

### Escala Tipografica

| Classe        | Tamanho | Uso                                |
|---------------|---------|-------------------------------------|
| `text-6xl`    | 60px    | Hero headline (desktop)             |
| `text-5xl`    | 48px    | Hero headline (tablet), precos free |
| `text-4xl`    | 36px    | Hero headline (mobile), precos      |
| `text-3xl`    | 30px    | Titulos de secao (mobile)           |
| `text-2xl`    | 24px    | Subtitulos, nomes de plano          |
| `text-xl`     | 20px    | Subtitulos menores                  |
| `text-lg`     | 18px    | Paragrafos de destaque              |
| `text-base`   | 16px    | Corpo de texto                      |
| `text-sm`     | 14px    | Corpo secundario, descricoes        |
| `text-xs`     | 12px    | Labels, badges, metadata            |
| `text-[13.5px]` | 13.5px | Links de navegacao (header)      |

### Pesos

| Peso       | Classe         | Uso                              |
|------------|----------------|----------------------------------|
| 400        | `font-normal`  | Corpo de texto                   |
| 500        | `font-medium`  | Labels, links, badges            |
| 600        | `font-semibold`| Titulos de secao, cards          |
| 700        | `font-bold`    | Headlines, CTAs, precos          |

### Espacamento de Letras

| Classe            | Valor       | Uso                         |
|-------------------|-------------|-----------------------------|
| `tracking-tight`  | `-0.025em`  | Headlines                   |
| `tracking-wider`  | `0.05em`    | Labels uppercase            |

---

## 3. Espacamento

### Secoes

| Elemento            | Mobile     | Desktop      |
|---------------------|------------|--------------|
| Padding vertical    | `py-20` (80px) | `sm:py-32` (128px) |
| Padding horizontal  | `px-4` (16px)  | `sm:px-6` (24px) → `lg:px-8` (32px) |
| Container max-width | `max-w-7xl` (1280px) | — |

### Gaps Comuns

| Contexto         | Classe     | Valor  |
|------------------|------------|--------|
| Items de lista   | `gap-2`    | 8px    |
| Cards em grid    | `gap-6`    | 24px   |
| Secao header→content | `mt-16` | 64px |
| Titulo→subtitulo | `mt-4`     | 16px   |
| Subtitulo→badge  | `mt-6`     | 24px   |

---

## 4. Border Radius

| Token / Classe  | Valor  | Uso                              |
|-----------------|--------|----------------------------------|
| `rounded-sm`    | 8px    | Elementos pequenos               |
| `rounded-md`    | 10px   | Inputs, botoes                   |
| `rounded-lg`    | 12px   | Cards padrao, containers         |
| `rounded-xl`    | 16px   | Cards maiores, icone containers  |
| `rounded-2xl`   | 16px   | Feature cards                    |
| `rounded-3xl`   | 24px   | Pricing cards, secoes grandes    |
| `rounded-full`  | 999px  | Badges, pills, toggles, botoes CTA |

---

## 5. Sombras e Efeitos de Glow

### Box Shadows

```css
/* Glow accent (hover em CTAs) */
box-shadow: 0 0 24px rgba(54, 91, 209, 0.35);

/* Glow accent brilhante (dot indicators) */
box-shadow: 0 0 8px rgba(107, 140, 255, 0.5);

/* Glow inset (botoes mobile) */
box-shadow: inset 0 0 30px rgba(107, 140, 255, 0.2);

/* Shadow dropdown */
box-shadow: 0 20px 60px -12px rgba(54, 91, 209, 0.15), 0 0 0 1px rgba(54, 91, 209, 0.06);
```

### Backdrop Blur

| Contexto         | Valor                            |
|------------------|----------------------------------|
| Header default   | `blur(8px)`                      |
| Header scrolled  | `blur(20px) saturate(1.4)`       |
| Mobile overlay   | `blur(32px)`                     |
| Dropdown         | `blur(24px) saturate(1.5)`       |
| Cards            | `backdrop-blur-sm`               |

### Glows Decorativos (Background)

```html
<!-- Glow grande (hero, decorativo) -->
<div class="absolute h-[600px] w-[600px] rounded-full bg-accent/20 blur-[120px]" />

<!-- Glow medio -->
<div class="absolute h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]" />

<!-- Glow sutil (bottom de overlays) -->
<div class="h-[300px] w-[500px] rounded-full bg-[#365bd1]/[0.06] blur-[100px]" />
```

---

## 6. Animacoes e Motion

### Biblioteca: `motion/react`

### Easing Padrao

```js
ease: [0.22, 1, 0.36, 1]  // Custom cubic-bezier — fast start, smooth deceleration
```

### Duracoes

| Contexto              | Duracao |
|-----------------------|---------|
| Feedback rapido       | 200ms   |
| Hover states          | 300ms   |
| Slide/fade            | 400ms   |
| Transicoes destaque   | 500ms   |
| Content transitions   | 600ms   |
| Glow/shadow           | 700ms   |
| Crossfade             | 800ms   |
| Slide de imagens      | 900ms   |

### Padroes de Animacao

**Fade + Slide (entrada de elementos):**
```jsx
initial={{ opacity: 0, y: -20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
```

**Staggered (itens de lista/menu):**
```jsx
transition={{ duration: 0.4, delay: 0.05 + index * 0.06 }}
```

**Spring (toggles, precos):**
```jsx
transition={{ type: "spring", stiffness: 300-400, damping: 28-30 }}
```

**Scale (dropdown):**
```jsx
initial={{ opacity: 0, y: 8, scale: 0.96 }}
animate={{ opacity: 1, y: 0, scale: 1 }}
```

### CSS Transitions Padrao

```css
transition-all duration-300 ease-out     /* Geral */
transition-colors duration-300           /* Mudanca de cor */
transition-opacity duration-500          /* Fade */
transition-transform duration-300        /* Movimento */
```

---

## 7. Padroes de Componentes

### Botao Primario (CTA com glow)

```jsx
<Link className="group relative overflow-hidden rounded-lg px-5 py-2 text-[13.5px] font-semibold text-white">
  {/* Borda gradiente */}
  <span style={{
    padding: "1px",
    background: "linear-gradient(135deg, #365bd1, #6b8cff, #365bd1)",
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
  }} />
  {/* Background */}
  <span className="bg-[#365bd1]/20 group-hover:bg-[#365bd1]/35" />
  {/* Glow no hover */}
  <span style={{ boxShadow: "0 0 24px rgba(54, 91, 209, 0.35)" }} />
  <span className="relative flex items-center gap-1.5">
    Texto <ArrowRight />
  </span>
</Link>
```

### Botao Sizes (shadcn/ui)

| Variante  | Altura | Padding    | Radius     |
|-----------|--------|------------|------------|
| `sm`      | 32px   | `px-3`     | `rounded-md` |
| `default` | 36px   | `px-4`     | `rounded-lg`  |
| `lg`      | 40px   | `px-6`     | `rounded-md`  |

### Gradient Text

```html
<span class="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
  Texto com gradiente
</span>
```

### Badge / Pill

```html
<div class="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5">
  <!-- Dot pulsante -->
  <span class="relative flex h-2 w-2">
    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
    <span class="relative inline-flex h-2 w-2 rounded-full bg-accent" />
  </span>
  <span class="text-sm font-medium text-muted-foreground">Label</span>
</div>
```

### Card Padrao

```html
<div class="rounded-2xl border border-border bg-surface-card p-6">
  <!-- Conteudo -->
</div>
```

### Link com Underline Animado

```html
<a class="group relative text-white/55 hover:text-white/95">
  Label
  <span class="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#365bd1] to-[#6b8cff]/60 transition-transform duration-300 group-hover:scale-x-100" />
</a>
```

---

## 8. Estrutura de Secao

```html
<section id="section-id" class="py-20 sm:py-32 [bg-variant]">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <!-- Header da secao -->
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Titulo com <span class="gradient">destaque</span>
      </h2>
      <p class="mt-4 text-lg text-muted-foreground">Subtitulo</p>
    </div>

    <!-- Conteudo -->
    <div class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <!-- Cards -->
    </div>
  </div>
</section>
```

### Backgrounds de Secao

| Tipo         | Classe / Valor                |
|--------------|-------------------------------|
| Padrao       | `bg-background`               |
| Alternado    | `bg-secondary/30`             |
| Imersivo     | `bg-surface-dark` (`#060010`) |
| Pricing      | `bg-[#061028]`                |

---

## 9. Icones

### Biblioteca: `lucide-react`

### Tamanhos

| Classe     | Tamanho | Uso                          |
|------------|---------|-------------------------------|
| `h-4 w-4`  | 16px    | Inline com texto, botoes      |
| `h-5 w-5`  | 20px    | Padrao geral                  |
| `h-6 w-6`  | 24px    | Cards, destaque               |
| `h-7 w-7`  | 28px    | Secao header icons            |

### Container de Icone

```html
<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-[cor]/10 border border-[cor]/30">
  <Icon class="h-6 w-6 text-[cor]" />
</div>
```

---

## 10. Responsividade

### Breakpoints

| Prefixo | Min-width | Uso                          |
|---------|-----------|-------------------------------|
| (none)  | 0px       | Mobile first (default)        |
| `sm`    | 640px     | Tablets pequenos              |
| `md`    | 768px     | Tablets                       |
| `lg`    | 1024px    | Desktop                       |

### Padroes Responsivos

```
Grid: grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-3
Texto: text-3xl → sm:text-4xl (titulos)
Padding: px-4 → sm:px-6 → lg:px-8
Visibilidade: hidden md:flex (nav desktop) / md:hidden (mobile only)
```

---

## 11. Header (Nebula Glass)

### Comportamento de Scroll

| Estado    | Background                    | Blur                     |
|-----------|-------------------------------|--------------------------|
| Default   | `rgba(6, 0, 16, 0.15)`       | `blur(8px)`              |
| Scrolled  | `rgba(6, 0, 16, 0.82)`       | `blur(20px) saturate(1.4)` |

### Glow Line (borda inferior)

```css
background: linear-gradient(90deg, transparent 0%, #365bd1 30%, #6b8cff 50%, #365bd1 70%, transparent 100%);
```

### Dropdown

```css
background: rgba(10, 6, 24, 0.92);
backdrop-filter: blur(24px) saturate(1.5);
border: 1px solid rgba(255, 255, 255, 0.06);
box-shadow: 0 20px 60px -12px rgba(54, 91, 209, 0.15);
```

---

## 12. Componentes Custom

| Componente       | Descricao                                         |
|------------------|---------------------------------------------------|
| `ShinyText`      | Texto com brilho animado (gradient position loop)  |
| `LaserFlow`      | Background WebGL com grid de laser (Three.js)      |
| `AnimatedPrice`  | Preco com slide vertical spring (motion/react)     |
| `Counter`        | Digitos individuais com rolagem spring              |
| `CountUp`        | Contagem animada de 0 ate valor alvo               |
| `SpotlightCard`  | Card com spotlight radial que segue o mouse         |
| `GlareHover`     | Efeito de reflexo/glare no hover                   |
| `Radar`          | Visualizacao WebGL tipo radar (integracoes)         |

---

## 13. Principios de Design

1. **Dark-first premium SaaS** — fundo escuro com acentos vibrantes
2. **Gradiente accent→accent-secondary** como identidade principal (azul→roxo)
3. **Profundidade com camadas** — glows, blur, shadows criam dimensionalidade
4. **Motion com proposito** — spring physics para interacoes, ease suave para transicoes
5. **Espacamento generoso** — respiro visual entre secoes e elementos
6. **Feedback em toda interacao** — hover states, glows, animacoes em todos elementos interativos
7. **Mobile-first responsivo** — design comeca no mobile, escala para desktop
8. **Performance consciente** — LaserFlow com DPR adaptativo, IntersectionObserver

---

## 14. Estudo de cor (landing Artenes)

### Contexto
- **Produto:** contact center omnichannel com telefonia, discador, URA, agente de voz com IA e chat.
- **Quem compra:** gestores de operação em consórcio, bancos, investimentos, clínicas e cobrança.
- **O que a cor precisa transmitir:** confiança e segurança (financeiro e saúde), tecnologia e "sinal" (telecom/IA) e o lado humano da conversa.
- **Concorrência:** muitos concorrentes usam roxo e violeta, e o gradiente azul + magenta virou o clichê visual de "produto de IA". A paleta original (`#365bd1` → `#C74BF2`) está nesse grupo.

### Regras aplicadas
- **60-30-10:** 60% base escura, 30% superfícies e texto, 10% acento (CTAs, estados ao vivo, destaques).
- **Gradiente análogo:** o gradiente de marca usa matizes vizinhos (≤ 40°), para não "sujar" no meio.
- **Contraste vem da luminância e da temperatura**, não de mais cores: base fria e escura com acento claro.
- **CTA com tokens próprios** (`--cta-from`, `--cta-to`, `--cta-foreground`), escolhidos para passar no WCAG AA (≥ 4,5:1).
- **Cores de canal ficam fixas** em qualquer tema (WhatsApp, Instagram etc.), porque são reconhecimento, não marca.

### Proposta A: Cobalto Confiança (`.theme-cobalto`)
Harmonia **análoga fria**: azul 220° → azul-céu 199°, sobre base navy.

| Papel | Cor |
|---|---|
| Base | `#060C1C` / `#040815` |
| Superfície | `#0A1530` |
| Acento | `#3B82F6` |
| Acento claro | `#93C5FD` |
| Secundária | `#38BDF8` |
| CTA | `#2563EB` → `#0369A1`, texto branco |

- **Por quê:** azul é a associação de confiança mais forte para bancos, investimentos e consórcio. Tirar o magenta afasta a marca do clichê de IA e passa sobriedade B2B.
- **Contraste:** CTA 5,2–5,9:1, texto secundário 7,0:1.
- **Risco:** é uma escolha segura, mas menos distintiva. Muitas fintechs também são azuis.

### Proposta B: Âmbar Sinal (`.theme-ambar`)
**Contraste complementar quente × frio** (Itten): acentos âmbar 38° → coral 14°, análogos entre si, sobre base azul-petróleo (~210°).

| Papel | Cor |
|---|---|
| Base | `#06121C` / `#040C14` |
| Superfície | `#0B1C2A` |
| Acento | `#FFA62B` |
| Acento claro | `#FFCF7A` |
| Secundária | `#FF6B4A` |
| CTA | `#FFB547` → `#FF7A45`, texto `#1A0E05` |

- **Por quê:** o âmbar é a cor que o olho encontra primeiro num fundo escuro, então CTAs, "ao vivo" e números saltam. O calor traduz o lado humano da voz e da conversa, e a base azul mantém a confiança. Isso diferencia a marca de quase todos os concorrentes.
- **Contraste:** CTA 7,3–10,8:1, texto secundário 7,3:1.
- **Risco:** é mais ousada. Exige texto escuro nos botões (já tratado pelo `--cta-foreground`).

### Decisão
Em 03/12/2026 o tema **Cobalto Confiança** (`.theme-cobalto`) foi adotado como o único tema da landing, aplicado no `<html>` em `app/layout.tsx`. O seletor de temas e os demais temas foram removidos.
