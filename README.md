# Veltra — Product Experience 3.0

Site institucional independente. Toda a sua clínica. Uma única experiência.

## Identidade visual
Base original Gelo e Cinza: #5A636E, #9AA7B4, #EEF1F4. Temas adicionais: Verde Vital, Azul Clínico e Violeta Cuidado. Superfícies claras e escuras com texto explícito e controles de contraste. Meta WCAG AA, ainda não auditada.

![Jornada conceitual](docs/visual/journey.svg)

A ilustração acima é conceitual, da versão anterior, não captura do produto. Os arquivos hero.svg e palette.svg anteriores permanecem como histórico.

## Experiência
- Workspace interativo com fila, agenda, recepção, triagem, prontuário, exames e indicadores operacionais.
- Simulação desktop/mobile, quatro temas e modo escuro.
- Catálogo de 18 áreas com busca e filtros.
- Jornada interativa, animações Motion, navegação responsiva e formulário local.
- Nenhum valor financeiro em painéis públicos; módulo financeiro descrito sem valores.
- Dados fictícios, sem conexão ao backend clínico.

## Estrutura
```
src/
  main.tsx
  data.ts
  style.css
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
Node 22 recomendado. Build e testes visuais ainda não verificados.

## Publicar
Settings → Pages → Source: GitHub Actions. O workflow incluído compila e publica dist. Confirmar execução e URL no GitHub; publicação não presumida.

## Referências
[AffectUI](https://affectui.com), [HorizonX](https://horizonx.so), [One Design](https://one.design), [Libraries.dev](https://libraries.dev), [Board UI](https://boardui.com), [Inspora](https://inspora.design), [App Llama](https://appllama.io). Inspiração, sem dependência de componentes proprietários.

## Validação pendente
- Build, testes em navegadores, auditoria de contraste e acessibilidade.
- Capturas oficiais autorizadas, domínio e contato comercial.
- Confirmação da maturidade de cada módulo e condições comerciais.

Não publicar dados clínicos, credenciais ou código privado. Não declarar conformidade regulatória sem validação.
