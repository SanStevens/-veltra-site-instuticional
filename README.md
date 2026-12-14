# Veltra — Product Experience 3.1

![Apresentação Veltra 3.1 e workspace demonstrativo](docs/visual/hero.svg)

![Versão 3.1](https://img.shields.io/badge/Veltra-3.1-5A636E) ![React](https://img.shields.io/badge/React-TypeScript-343d47)

Site institucional independente. Toda a sua clínica. Uma única experiência.

## Identidade visual
Base original Gelo e Cinza: #5A636E, #9AA7B4, #EEF1F4. Temas adicionais: Verde Vital, Azul Clínico e Violeta Cuidado. Superfícies claras e escuras com texto explícito e controles de contraste. Meta WCAG AA, ainda não auditada.

![Quatro temas originais do Veltra](docs/visual/palette.svg)

As ilustrações são vetoriais e conceituais, com dados fictícios; não são capturas oficiais do produto.

## Ecossistema de módulos

![Mapa das 18 áreas do Veltra](docs/visual/ecosystem.svg)

## Jornada clínica

![Fluxo da recepção à gestão](docs/visual/journey.svg)

## Experiência
- Workspace interativo com fila, agenda, recepção, triagem, prontuário, exames e indicadores operacionais.
- Simulação desktop/mobile, quatro temas e modo escuro.
- Catálogo de 18 áreas com busca e filtros.
- Jornada interativa, animações Motion, navegação responsiva e formulário local.
- Nenhum valor financeiro em painéis públicos; módulo financeiro descrito sem valores.
- Dados fictícios, sem conexão ao backend clínico.

## Acabamento visual 3.1

Glassmorphism, spotlight por cursor, entrada progressiva por scroll, perspectiva do workspace, indicador pulsante, troca animada de senhas e microinterações. Implementações próprias inspiradas nas referências, não réplicas licenciadas. Movimento reduzido respeitado.

## Estrutura
```
src/
  main.tsx
  data.ts
  style.css
  experience.css
index.html
package.json
tsconfig.json
vite.config.ts
.github/workflows/pages.yml
docs/visual/
```
React, TypeScript, Vite, Motion, Lucide e CSS próprio. Assets da versão 2 permanecem como histórico e não são carregados.

## Executar
```bash
npm install
npm run dev
npm run build
npm run preview
```
Node 22 recomendado. A compilação da versão 3.1 foi confirmada na execução 12. Testes automatizados Chromium adicionados para desktop, mobile, temas, filtros e fila; resultados da nova execução ainda pendentes.

## Publicar
Settings → Pages → Source: GitHub Actions. O workflow configura Pages, compila, executa testes Chromium e publica dist. A execução 12 falhou na publicação com HTTP 404; a configuração de Pages foi adicionada para tentar corrigir. Confirmar execução e URL no GitHub; publicação não presumida.

## Referências
[AffectUI](https://affectui.com), [HorizonX](https://horizonx.so), [One Design](https://one.design), [Libraries.dev](https://libraries.dev), [Board UI](https://boardui.com), [Inspora](https://inspora.design), [App Llama](https://appllama.io). Inspiração, sem dependência de componentes proprietários.

## Validação pendente
- Confirmar execução dos novos testes, publicação e auditoria de contraste e acessibilidade.
- Capturas oficiais autorizadas, domínio e contato comercial.
- Confirmação da maturidade de cada módulo e condições comerciais.

Não publicar dados clínicos, credenciais ou código privado. Não declarar conformidade regulatória sem validação.
