# Veltra — site institucional e experiência SaaS

![Veltra Workspace demonstrativo](docs/visual/saas-workspace.svg)

![Veltra](https://img.shields.io/badge/Veltra-Gest%C3%A3o%20Cl%C3%ADnica-102238?style=for-the-badge) ![React](https://img.shields.io/badge/React-19-1769D6?style=for-the-badge&logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-Vite-35C48D?style=for-the-badge&logo=typescript&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-publicado-2FB3E8?style=for-the-badge&logo=github)

O Veltra é apresentado neste repositório como um site institucional interativo para demonstração de uma plataforma de gestão clínica. A experiência combina narrativa de produto, mapa da operação, simulador de workspace, painel de chamadas em TV e formulários locais que reproduzem regras de negócio do sistema principal.

**[Ver demonstração online](https://sanstevens.github.io/-veltra-site-instuticional/index.html)** · **[Ver o workflow de publicação](https://github.com/SanStevens/-veltra-site-instuticional/actions)**

> O site usa somente dados fictícios. Ele não se conecta ao backend clínico, não armazena prontuários e não deve ser usado para atendimento real.

## O que esta experiência demonstra

A landing page mostra como o Veltra organiza uma clínica em uma única experiência operacional. O visitante pode explorar a navegação por setores, trocar temas, alternar entre desktop, mobile e TV, testar a fila de chamadas, abrir módulos, preencher operações e observar validações de negócio.

Os formulários da demonstração são locais. Registros criados pelo visitante ficam no `localStorage` do navegador para que a operação continue disponível ao trocar de módulo ou recarregar a página.

![Arquitetura visual do produto SaaS](docs/visual/saas-architecture.svg)

## Módulos apresentados

| Camada | Módulos | O que a demonstração evidencia |
|---|---|---|
| Operação | Filas e chamadas, Agenda, Recepção e cadastro | Tokens por tipo e prioridade, conflito de horário, cadastro com CPF e prevenção de duplicidade |
| Atendimento | Triagem, Prontuário, Documentos médicos | Sinais vitais, IMC, risco, evolução, CID, CRM e documentos por tipo |
| Exames | Laboratório e imagem, Resultados | Pedido, rastreabilidade, coleta, liberação responsável e acesso protegido |
| Gestão | Equipe e profissionais, Farmácia e estoque, Administração | Conselho e validade, lote, estoque mínimo, vencimento, aparelhos e manutenção |
| Financeiro | Financeiro, Convênios e autorizações, Fiscal | Lançamentos, formas de pagamento, autorização antes do procedimento e recibos |
| Inteligência | Relatórios e BI | Visões operacionais agregadas, filas, atendimentos, caixa e exportação conceitual |
| Relacionamento e controle | Comunicação, Configuração e controle, Segurança e integrações | Consentimento para mensagens, configurações auditáveis, integrações e status operacionais |

A apresentação contém 18 módulos no catálogo. O workspace também oferece a visão operacional **Indicadores**, usada para acompanhar a fila e os atendimentos. A disponibilidade comercial, o escopo de implantação e as integrações do produto principal devem ser confirmados em uma demonstração comercial.

## Fluxo clínico representado

![Jornada clínica demonstrada pelo Veltra](docs/visual/saas-journey.svg)

A jornada visual passa por cinco momentos: cadastro, triagem, consulta, exames e gestão. Cada módulo tem uma responsabilidade própria, mas os dados demonstrativos seguem uma sequência compreensível para mostrar a continuidade da operação.

## Sandbox interativo

### Workspace

O workspace possui menu lateral, cabeçalho de status, indicadores, busca de registros e estados de revisão. Os módulos de Agenda, Recepção e cadastro, Triagem, Prontuário, Documentos médicos, Exames, Estoque, Financeiro, Convênios, Comunicação e Controle têm formulários próprios.

### Regras reproduzidas na apresentação

- **Filas:** tipos de senha, prioridade, histórico de chamadas e separação entre console operacional e tela pública.
- **Agenda:** campos de paciente, profissional, data, hora e duração; horário ocupado é sinalizado antes da confirmação.
- **Cadastro:** nome, CPF, nascimento, contato e alergias; CPF curto é recusado para evitar duplicidade.
- **Triagem:** cálculo de IMC e classificação em risco normal, prioridade ou urgente a partir dos sinais informados.
- **Prontuário:** campos separados para queixa, exame, CID e conduta, com indicação de área restrita.
- **Documentos:** tipo, paciente, profissional e conteúdo; a emissão pede identificação de CRM.
- **Exames:** pedido, exame, profissional, coleta e resultado com responsável pela liberação.
- **Estoque:** lote, validade, quantidade e mínimo; lote vencido é bloqueado.
- **Convênios:** solicitação registrada como pendente até autorização.
- **Comunicação:** mensagem preparada sem envio automático; o consentimento precisa estar registrado.
- **Relatórios e BI:** visualizações agregadas, sem exposição de dados clínicos sensíveis.

### TV de chamadas

A simulação de TV mostra a senha atual, o consultório, as últimas chamadas e a orientação ao paciente. O botão de chamada fica no console da recepção, e não sobre a tela pública. O modo TV é acessível pelo seletor `Desktop · Mobile · TV` do showcase.

### Temas e responsividade

A experiência inclui Gelo e Cinza, Verde Vital, Azul Clínico, Violeta Cuidado e modo escuro. O workspace também pode ser visto em uma largura móvel de 390 px, com menu lateral recolhível e controles adaptados para toque.

## Direção visual

Os visuais deste README são SVGs autorais do projeto. Eles usam a linguagem visual do Veltra: fundo cinza-azulado muito claro, sidebar branca arredondada, violeta Veltra para navegação ativa, verde para estados confirmados, coral para prioridades, bordas suaves, cartões brancos e hierarquia operacional inspirada nas telas reais do Veltra Gestão Clínica.

Os arquivos visuais ficam em [`docs/visual/`](docs/visual/):

- [`saas-workspace.svg`](docs/visual/saas-workspace.svg) — visão do workspace, fila e atividade operacional.
- [`saas-architecture.svg`](docs/visual/saas-architecture.svg) — camadas da plataforma e mapa dos módulos.
- [`saas-journey.svg`](docs/visual/saas-journey.svg) — jornada do cadastro à visão de gestão.
- [`hero.svg`](docs/visual/hero.svg), [`ecosystem.svg`](docs/visual/ecosystem.svg), [`journey.svg`](docs/visual/journey.svg) e [`palette.svg`](docs/visual/palette.svg) — referências visuais anteriores mantidas no histórico do projeto.

As ilustrações não são capturas do sistema principal. Elas representam a experiência institucional e usam apenas dados fictícios.

## Stack e estrutura

O projeto é uma aplicação React 19 com TypeScript, Vite, Motion, Lucide e CSS próprio. A publicação é estática e ocorre pelo GitHub Pages.

```text
.
├── src/
│   ├── main.tsx              # landing page, showcase, TV, filas, BI e navegação
│   ├── live.tsx              # formulários, validações e painéis dos módulos
│   ├── data.ts               # catálogo de módulos, grupos e jornada
│   ├── style.css             # tokens, layout base e responsividade
│   ├── experience.css        # experiência institucional e temas
│   ├── workspace.css         # workspace, TV, console e histórico
│   └── product.css           # seções de filas, BI e formulários demonstrativos
├── docs/visual/              # imagens SVG usadas na documentação
├── tests/experience.spec.ts  # testes Playwright da experiência pública
├── .github/workflows/        # build, testes Chromium e publicação Pages
├── index.html
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── vite.config.ts
```

## Executar localmente

Requisitos: Node.js 22 ou versão compatível com o workflow do projeto.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre o endereço informado pelo Vite. Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

O build executa `tsc --noEmit` e `vite build`. A pasta `dist/` é gerada apenas para validação ou publicação e não deve ser commitada.

## Testes de experiência

A suíte usa Playwright e cobre workspace, temas, responsividade, navegação lateral, miniaturas, filas e cadastro persistente.

```bash
npm install
npm run build
npm install --no-save @playwright/test
npx playwright install chromium
npx playwright test
```

O workflow do GitHub instala Chromium com dependências do sistema, executa os testes, salva capturas em `visual-test-results` e só então publica o conteúdo de `dist/`. A validação local mais recente executou cinco cenários com sucesso.

### Endereço público

O endereço oficial da demonstração é `https://sanstevens.github.io/-veltra-site-instuticional/index.html`. O hífen no início do nome faz parte do repositório `-veltra-site-instuticional`. Se o navegador exibir uma versão antiga, atualize a página sem usar o cache ou abra o endereço em uma nova aba.

## Publicação

Cada push na branch `main` aciona [`.github/workflows/pages.yml`](.github/workflows/pages.yml). O pipeline:

1. baixa o repositório;
2. configura Node.js 22;
3. instala as dependências;
4. executa o build TypeScript/Vite;
5. instala o runner Chromium;
6. executa os testes Playwright;
7. salva resultados visuais;
8. publica `dist/` no GitHub Pages.

Para habilitar ou conferir o endereço público, abra **Settings → Pages → Source: GitHub Actions** no repositório.

## Relação com o sistema principal

O sistema principal do Veltra fica em outro repositório e serve somente como referência de arquitetura e regras para este site institucional. Este repositório não altera o backend clínico, não replica sua base e não expõe seus módulos internos.

As regras apresentadas foram alinhadas aos fluxos documentados do sistema principal, incluindo filas autorizadas, conflito de agenda, prevenção de duplicidade, triagem com risco, permissões de prontuário, emissão de documentos, rastreabilidade de exames, validade de estoque, autorizações de convênio, auditoria e BI agregado.

## Escopo e segurança da demonstração

A experiência institucional é uma apresentação comercial. Ela não oferece autenticação de produção, persistência em servidor, assinatura digital real, integração com WhatsApp, emissão fiscal real, prescrição eletrônica ou acesso a prontuário. Nenhum CPF, nome ou dado clínico informado na demonstração deve ser real.

Não publique credenciais, dados de pacientes, chaves de integração ou arquivos privados neste repositório. Não declare conformidade regulatória sem uma validação específica do produto e do ambiente de implantação.

## Licença e contato

O repositório pertence ao projeto Veltra Site Institucional. Componentes, textos, estilos e ilustrações autorais devem ser tratados de acordo com as regras de uso definidas pelo proprietário do projeto. Para apresentação comercial, use o formulário local da landing page ou o canal oficial definido pela equipe Veltra.
