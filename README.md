<div align="center">

# VELTRA — Gestão Clínica

**Mais tempo para cuidar. Mais controle para gerir.**

![Direção visual Veltra](docs/visual/hero.svg)

![Versão](https://img.shields.io/badge/versão-2.0-087d6b) ![HTML](https://img.shields.io/badge/HTML5-estrutura-122b32) ![CSS](https://img.shields.io/badge/CSS3-design-087d6b) ![JavaScript](https://img.shields.io/badge/JavaScript-interatividade-122b32)

[Visão geral](#visão-geral) · [Experiência](#experiência) · [Design](#direção-visual) · [Arquitetura](#arquitetura) · [Publicação](#publicação)

</div>

## Visão geral

Site institucional e comercial independente do Veltra Gestão Clínica. Seu objetivo é apresentar a proposta do produto, permitir uma exploração demonstrativa da interface e apoiar o contato comercial com clínicas, consultórios e centros médicos.

> Este repositório não contém o backend clínico, não consulta prontuários e não utiliza dados reais de pacientes.

## Experiência

| Elemento | Comportamento |
|---|---|
| Hero | Apresentação SaaS com interface demonstrativa |
| Dashboard | Navegação entre visão geral, agenda, recepção e prontuário |
| Recepção | Simulação de chamadas com contador e reinício |
| Bento grid | Apresentação do escopo funcional |
| Jornada | Etapas selecionáveis e barra de progresso |
| Tema | Alternância claro/escuro |
| Movimento | Transições e animações de entrada |
| Proposta | Geração e cópia local de mensagem |
| FAQ | Respostas expansíveis |
| Responsividade | Layout adaptável e suporte a movimento reduzido |

![Jornada conceitual](docs/visual/journey.svg)

Os indicadores e registros exibidos são fictícios. A disponibilidade e maturidade dos módulos do produto devem ser confirmadas antes de promessas comerciais.

## Direção visual

![Paleta oficial proposta](docs/visual/palette.svg)

| Token | Cor | Aplicação |
|---|---|---|
| Abissal | `#081e29` | Hero e superfícies escuras |
| Petróleo | `#122b32` | Texto e contraste |
| Esmeralda | `#087d6b` | Ações e indicadores |
| Menta | `#67efd0` | Destaques |
| Neve | `#f4f8f7` | Fundo claro |

Tipografia: fontes nativas do sistema, títulos de alto contraste, espaçamento generoso e hierarquia clara. Componentes: superfícies arredondadas, bordas discretas, sombras e microinterações. Movimento: transições curtas e respeito a preferências de acessibilidade.

### Referências de inspiração fornecidas

[AffectUI](https://affectui.com) · [HorizonX](https://horizonx.so) · [One Design](https://one.design) · [Libraries.dev](https://libraries.dev) · [Board UI](https://boardui.com) · [Inspora](https://inspora.design) · [App Llama](https://appllama.io)

Esses links são referências para evolução estética, não dependências nem alegações de parceria. As ilustrações SVG deste README são originais e conceituais, não capturas do site em execução.

## Arquitetura

```text
-veltra-site-instuticional/
├── index.html
├── assets/
│   ├── site.css
│   └── site.js
├── docs/
│   └── visual/
│       ├── hero.svg
│       ├── palette.svg
│       └── journey.svg
└── README.md
```

HTML semântico, CSS responsivo e JavaScript nativo. Sem etapa de compilação, dependências npm ou conexão com o sistema clínico. O repositório do produto permanece separado.

## Desenvolvimento local

```bash
git clone https://github.com/SanStevens/-veltra-site-instuticional.git
cd -- -veltra-site-instuticional
python -m http.server 8000
```

Abra http://localhost:8000. Também é possível abrir index.html diretamente; a API de cópia pode depender de contexto seguro.

## Publicação

No GitHub, acesse Settings → Pages → Deploy from a branch → main → / (root) → Save. Aguarde a confirmação do deploy. O endereço efetivo deve ser consultado na configuração do Pages.

## Segurança e privacidade

- Não publicar segredos, credenciais, dados clínicos ou código privado do produto.
- Utilizar apenas capturas autorizadas e anonimizadas.
- O formulário atual não transmite informações.
- Não declarar certificações ou conformidade regulatória sem validação.

## Roadmap e qualidade

- [x] Landing page e identidade visual inicial
- [x] Dashboard demonstrativo e jornada interativa
- [x] Tema claro/escuro e estilos responsivos
- [x] Documentação e ilustrações de direção visual
- [ ] Testes reais em navegadores e dispositivos
- [ ] Auditoria de acessibilidade e desempenho
- [ ] Capturas oficiais autorizadas
- [ ] Canal comercial, preços e condições
- [ ] Confirmação de publicação e domínio

## Manutenção

Alterações de estilo em assets/site.css; interações em assets/site.js; conteúdo em index.html. Revise links, contraste, navegação por teclado, responsividade e comportamento dos controles antes de publicar. Não copie código ou informações privadas do sistema para este repositório público.

## Direitos e contato

Condições de licenciamento e canal comercial oficial a definir pelo responsável do projeto. A ausência de licença explícita não concede autorização geral de reutilização.

---

**VELTRA · Tecnologia para gestão clínica**
