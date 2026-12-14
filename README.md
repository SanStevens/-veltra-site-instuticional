# Veltra — Product Experience 4.0

![Apresentação Veltra 4.0 e workspace demonstrativo](docs/visual/hero.svg)

![Versão 4.0](https://img.shields.io/badge/Veltra-4.0-5A636E) ![React](https://img.shields.io/badge/React-TypeScript-343d47)

Site institucional independente. Toda a sua clínica. Uma única experiência.

**[Acessar demonstração online — GitHub Pages](https://sanstevens.github.io/-veltra-site-instuticional/)** · [Build e publicação](https://github.com/SanStevens/-veltra-site-instuticional/actions)

![Publicação](https://github.com/SanStevens/-veltra-site-instuticional/actions/workflows/pages.yml/badge.svg)

## Identidade visual
Base original Gelo e Cinza: #5A636E, #9AA7B4, #EEF1F4. Temas adicionais: Verde Vital, Azul Clínico e Violeta Cuidado. Superfícies claras e escuras com texto explícito e controles de contraste. Meta WCAG AA, ainda não auditada.

![Quatro temas originais do Veltra](docs/visual/palette.svg)

As ilustrações são vetoriais e conceituais, com dados fictícios; não são capturas oficiais do produto. As capturas reais da landing são geradas pelos testes e disponibilizadas no artefato visual-test-results de cada execução.

## Ecossistema de módulos

![Mapa das 18 áreas do Veltra](docs/visual/ecosystem.svg)

## Jornada clínica

![Fluxo da recepção à gestão](docs/visual/journey.svg)

## Experiência
- Workspace interativo com fila, agenda, recepção, triagem, prontuário, exames e indicadores operacionais.
- Workspace desktop com menu lateral de 230 px e 18 áreas navegáveis, agrupadas por setores.
- Simulador mobile de 390 px (limitado à largura disponível), com menu lateral recolhível e container queries.
- Quatro temas e modo escuro.
- Catálogo de 18 áreas com busca e filtros.
- Jornada interativa, animações Motion, navegação responsiva e formulário local.
- Nenhum valor financeiro em painéis públicos; módulo financeiro descrito sem valores.
- Dados fictícios, sem conexão ao backend clínico.

## Sandbox interativo 4.0

Cada área apresenta registros fictícios pesquisáveis, contadores, inclusão de exemplos e ações locais de revisão. Fila e indicadores possuem interfaces próprias. Os cards permitem testar uma ação e abrir a área correspondente. Não são operações clínicas reais; os estados são locais e podem reiniciar ao trocar de módulo.

## Acabamento visual 4.0

Glassmorphism, spotlight por cursor, entrada progressiva por scroll, indicador pulsante, troca animada de senhas e microinterações. Implementações próprias inspiradas nas referências, não réplicas licenciadas. Movimento reduzido respeitado.

## Estrutura
```
src/
  main.tsx
  data.ts
  style.css
  experience.css
  workspace.css
  product.css
  live.tsx
 tests/experience.spec.ts
 playwright.config.ts
index.html
package.json
tsconfig.json
vite.config.ts
.github/workflows/pages.yml
docs/visual/
```
React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lucide e CSS próprio. Assets da versão 2 permanecem como histórico e não são carregados.

## Executar
```bash
npm install
npm run dev
npm run build
npm run preview
```
Node 22 recomendado. Na execução 28, o build 4.0 passou e dois de três testes passaram; o terceiro encontrou dois botões com o mesmo nome. O seletor foi restringido ao workspace, e um teste adicional cobre filtros, revisão, inclusão e miniaturas. Consulte Actions para o resultado da revisão.

## Publicar
Settings → Pages → Source: GitHub Actions. O workflow configura Pages, compila, executa testes Chromium, guarda capturas como artefatos e publica dist a cada push na main. A execução 18 publicou a versão 3.2; a publicação 4.0 depende da aprovação dos testes atualizados.

## Referências
[AffectUI](https://affectui.com), [HorizonX](https://horizonx.so), [One Design](https://one.design), [Libraries.dev](https://libraries.dev), [Board UI](https://boardui.com), [Inspora](https://inspora.design), [App Llama](https://appllama.io). Inspiração, sem dependência de componentes proprietários.

## Validação pendente
- Acompanhar teste adicional de responsividade e auditoria de contraste e acessibilidade.
- Capturas oficiais autorizadas, domínio e contato comercial.
- Confirmação da maturidade de cada módulo e condições comerciais.

Não publicar dados clínicos, credenciais ou código privado. Não declarar conformidade regulatória sem validação.
