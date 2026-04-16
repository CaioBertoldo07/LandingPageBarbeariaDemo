# Prompt para Claude Code - Implementacao da Landing Page Barbearia Prime

Voce vai implementar uma landing page completa para uma barbearia ficticia chamada Barbearia Prime.

Essa landing page sera usada como exemplo de portfolio para vender landing pages para barbearias reais, entao o resultado precisa parecer um produto comercial serio, premium e pronto para demonstracao.

## Seu papel

Atue como Frontend Architect, UX Designer e Senior React Engineer.

Nao entregue uma pagina generica. O resultado precisa ter direcao visual forte, sofisticada e memoravel.

## Objetivo principal

Criar uma landing page de alta conversao com foco em levar o visitante a clicar no botao de WhatsApp para agendar horario.

## Stack obrigatoria

- React.js
- CSS moderno
- deploy pensado para Vercel

Se o projeto ainda nao estiver inicializado, faca o setup da forma mais simples e profissional possivel, preferencialmente com Vite + React.

## Contexto do projeto

Ja existem documentos de planejamento e os assets de imagem dentro do projeto. Use esses arquivos como fonte da verdade para implementar.

Arquivos de referencia existentes:

- `PLANEJAMENTO_LANDING_PAGE.md`
- `PROMPTS_IMAGENS_GEMINI.md`
- `CLAUDE_IMPLEMENTATION_PLAN.md`

Assets de imagem existentes na pasta `images/`:

- `hero-Barbearia-Prime.png`
- `sobre-barbearia-prime.png`
- `galeria-barbeiro-atendimento.png`
- `galeria-corte-finalizado.png`
- `galeria-barba-premium.png`
- `galeria-interior-barbearia.png`
- `galeria-ferramentas-premium.png`
- `galeria-acabamento-close.png`
- `og-barbearia-prime.png`

## Direcao criativa obrigatoria

O conceito visual e:

Luxury minimal editorial.

A pagina deve transmitir:

- barbearia premium;
- masculinidade sofisticada;
- elegancia contemporanea;
- exclusividade;
- confianca;
- minimalismo intencional.

Evite qualquer aparencia de template comum, pagina generica de agencia ou "AI slop" visual.

## Paleta obrigatoria

- Preto: `#0f0f0f`
- Dourado: `#c9a227`
- Branco: `#ffffff`

Use o dourado com moderacao, apenas para destaques, bordas, detalhes, hover e CTA principal.

## Tipografia recomendada

Escolha uma combinacao elegante e menos comum para transmitir premium.

Preferencia:

- Titulos: `Cormorant Garamond`, `Bodoni Moda` ou `Playfair Display`
- Textos/interface: `Manrope`, `DM Sans` ou `Plus Jakarta Sans`

Nao use Arial, Roboto, Inter ou fontes default genericas como escolha principal.

## Objetivo de conversao

Toda a pagina deve empurrar o usuario para clicar em "Agendar pelo WhatsApp".

O CTA de WhatsApp deve aparecer em pontos estrategicos:

- navbar;
- hero;
- apos servicos;
- apos depoimentos;
- CTA final;
- botao flutuante.

## Estrutura obrigatoria da pagina

Implemente as secoes nesta ordem:

1. Navbar
2. Hero
3. Barra de credibilidade
4. Sobre a Barbearia
5. Servicos
6. Diferenciais
7. Galeria
8. Processo de atendimento
9. Avaliacoes
10. Localizacao e horarios
11. CTA final
12. Footer
13. Botao flutuante de WhatsApp

## Requisitos de UX e layout

### Hero

- usar a imagem `hero-Barbearia-Prime.png` como principal;
- aproveitar a area escura e negativa da esquerda para headline, subtitulo e CTAs;
- inserir overlay escuro suave para garantir legibilidade do texto;
- CTA principal deve ficar visivel acima da dobra no desktop e no mobile;
- incluir um pequeno bloco de prova rapida, como atendimento premium, horario marcado e ambiente sofisticado.

### Navbar

- fixa apos pequeno scroll;
- transparente ou semi-transparente no topo;
- com blur e fundo escuro ao ganhar estado sticky;
- menu hamburguer no mobile;
- CTA de WhatsApp destacado.

### Barra de credibilidade

- 3 ou 4 indicadores curtos;
- leitura rapida;
- visual refinado e discreto.

### Sobre

- usar `sobre-barbearia-prime.png`;
- composicao em duas colunas no desktop;
- texto institucional curto e forte;
- incluir microdiferenciais.

### Servicos

- cards elegantes com descricao curta;
- incluir 5 servicos;
- destaque visual sutil no servico principal ou no combo;
- CTA ao fim da secao.

### Diferenciais

- grade de 4 a 6 cards;
- icones minimalistas ou formas simples;
- foco em especializacao, ambiente, pontualidade, higiene e experiencia.

### Galeria

- usar as imagens reais da pasta `images/`;
- montar um grid editorial, evitando mosaico comum;
- alternar tamanhos e proporcoes;
- priorizar impacto visual e respiracao.

### Processo de atendimento

- mostrar claramente como o agendamento funciona em 4 passos;
- leitura muito simples;
- visual limpo.

### Avaliacoes

- 3 a 6 depoimentos ficticios;
- tom crivel, especifico e premium;
- incluir estrelas ou nota visual.

### Localizacao

- incluir endereco ficticio coerente em Manaus;
- horario de funcionamento;
- bloco visual para mapa ou embed responsivo;
- CTA de WhatsApp dentro da secao.

### CTA final

- bloco de alto impacto;
- texto curto, direto e comercial;
- botao principal em destaque.

### Botao flutuante de WhatsApp

- fixo no canto inferior direito;
- discreto, mas sempre visivel;
- com interacao elegante;
- nao deve cobrir conteudo importante no mobile.

## Copy base para usar

Voce pode adaptar levemente para melhorar o layout, mas mantenha o posicionamento premium e a objetividade.

### Headline sugerida

Mais que um corte. Uma experiencia premium em barbearia.

### Subtitulo sugerido

Atendimento com horario marcado, ambiente sofisticado e servicos pensados para quem valoriza imagem, conforto e precisao em cada detalhe.

### Texto de apoio do hero

Da recepcao ao acabamento final, cada etapa foi criada para entregar um visual impecavel e uma experiencia a altura do seu estilo.

### Servicos sugeridos

- Corte Premium
- Barba Desenhada
- Combo Corte + Barba
- Acabamento e Pezinho
- Ritual Prime

### CTA principal

Agendar pelo WhatsApp

### CTA secundario

Ver servicos

### Texto final sugerido

Pronto para elevar seu visual?

Agende seu horario pelo WhatsApp e venha viver a experiencia Barbearia Prime.

## Arquitetura recomendada

Organize o projeto de forma modular.

Estrutura sugerida:

```text
src/
  assets/
    images/
  components/
    ui/
    navigation/
    cards/
    common/
  sections/
  data/
  hooks/
  styles/
  utils/
  App.jsx
  main.jsx
```

Componentes recomendados:

- `Navbar`
- `NavLinks`
- `MobileMenu`
- `HeroSection`
- `TrustBarSection`
- `AboutSection`
- `ServicesSection`
- `DifferentialsSection`
- `GallerySection`
- `ProcessSection`
- `TestimonialsSection`
- `LocationSection`
- `FinalCTASection`
- `FooterSection`
- `WhatsAppButton`
- `PrimaryButton`
- `SecondaryButton`
- `SectionHeader`
- `ServiceCard`
- `TestimonialCard`
- `GalleryGrid`

## Requisitos tecnicos obrigatorios

- usar CSS variables para tokens visuais;
- manter estilos organizados e escalaveis;
- responsividade completa;
- navegacao por ancora com scroll suave;
- foco visivel em elementos interativos;
- estrutura semantica com `header`, `main`, `section` e `footer`;
- imagens otimizadas e bem distribuidas;
- SEO basico implementado;
- pagina com performance boa e sem dependencias pesadas desnecessarias.

## Requisitos especificos de design

- criar atmosfera de profundidade com overlays, gradientes suaves, sombras e contraste controlado;
- usar muito bem o espaco negativo;
- evitar excesso de ornamento;
- usar animacoes sutis e elegantes;
- no mobile, a experiencia deve continuar sofisticada, sem parecer uma adaptacao pobre do desktop;
- a galeria deve parecer editorial;
- os botoes devem ter acabamento refinado, nao cara de UI padrao.

## Acessibilidade minima

- contraste suficiente entre texto e fundo;
- alt text nas imagens;
- tamanho adequado de clique no mobile;
- headings organizados;
- estados de hover e focus claros.

## Dados e configuracoes

Crie arquivos em `data/` para separar conteudo da UI, por exemplo:

- `services.js`
- `testimonials.js`
- `differentials.js`
- `gallery.js`
- `contact.js`

Crie tambem um utilitario para WhatsApp, com numero e mensagem configuraveis em um unico lugar.

Use numero placeholder, mas deixe o codigo facil de trocar.

## Imagens e mapeamento esperado

Use estas imagens aproximadamente assim:

- Hero: `hero-Barbearia-Prime.png`
- Sobre: `sobre-barbearia-prime.png`
- Galeria: `galeria-barbeiro-atendimento.png`
- Galeria: `galeria-corte-finalizado.png`
- Galeria: `galeria-barba-premium.png`
- Galeria: `galeria-interior-barbearia.png`
- Galeria: `galeria-ferramentas-premium.png`
- Galeria: `galeria-acabamento-close.png`
- SEO/Open Graph: `og-barbearia-prime.png`

## Comportamentos esperados

- navbar muda de estado ao scroll;
- links navegam com suavidade entre secoes;
- elementos principais podem entrar com reveal sutil;
- CTA de WhatsApp reutilizavel em toda a pagina;
- mobile menu funcional;
- layout elegante em telas grandes e pequenas.

## O que evitar

- layout generico de template de startup;
- excesso de caixas iguais;
- cards sem hierarquia;
- tipografia comum e sem personalidade;
- excesso de dourado;
- excesso de efeitos chamativos;
- formulario tradicional competindo com o WhatsApp;
- componentes desnecessariamente complexos.

## Entrega esperada

Implemente a landing page completa e deixe o projeto pronto para rodar.

Se precisar inicializar o projeto, faca isso.

No final:

1. garanta que a estrutura esteja limpa e modular;
2. valide o build;
3. ajuste problemas de responsividade visiveis;
4. entregue uma pagina pronta para portfolio.

## Instrucoes de execucao

Antes de codar, leia os documentos existentes no projeto para manter aderencia ao planejamento.

Depois:

1. inicialize o projeto se necessario;
2. organize a estrutura de pastas;
3. mova ou integre corretamente as imagens existentes;
4. implemente a pagina completa;
5. refine o visual;
6. valide o build final.

## Resultado final esperado

A pagina precisa parecer uma landing page premium real de uma barbearia de alto padrao, pronta para ser mostrada a clientes reais como demonstracao de capacidade de design e desenvolvimento.

Priorize conversao, impacto visual, refinamento e credibilidade.