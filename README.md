# Ariane Brugnerotto · Personal Trainer

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Responsivo](https://img.shields.io/badge/Layout-responsivo-F4C84B?style=flat-square&labelColor=24211A)

Site  desenvolvido para apresentar os serviços de treinamento personalizado de Ariane Brugnerotto, em Florianópolis (SC), e facilitar o contato de potenciais alunos pelo WhatsApp, feito para ela adicionar na bio do instagram e ter uma conversa facilitada com os clientes.

## Prévia

![Capa do site em desktop](docs/desktop.png)

<details>
<summary>Visualização em celular</summary>

<img src="docs/mobile.png" alt="Capa do site no celular" width="390">

</details>

## Sobre o projeto

A proposta combina uma identidade esportiva e acolhedora, com tons solares, tipografia editorial e elementos gráficos inspirados em pistas de corrida. O site é estático, sem frameworks, dependências de instalação ou etapa de compilação.

### Funcionalidades

- Layout adaptável a celulares, tablets e computadores.
- Menu responsivo com navegação por seções e indicação da seção ativa.
- Apresentação profissional e especialidades: treinamento funcional, terceira idade, perimenopausa e menopausa.
- Agendamento pelo WhatsApp com mensagens personalizadas.
- Etapas de atendimento, perguntas frequentes e integração por links com Instagram.
- Animações de entrada com respeito à preferência por movimento reduzido.

## Estrutura de arquivos

```text
ariane-personal-trainer/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       ├── ariane-corrida.webp
│       └── ariane-apresentacao.webp
├── docs/
│   ├── desktop.png
│   └── mobile.png
├── .gitignore
└── README.md
```

## Executar localmente

1. Extraia o ZIP e abra a pasta `ariane-personal-trainer` no VS Code.
2. Abra `index.html` no navegador ou utilize uma extensão de servidor local, como Live Server.
3. Se tiver Python instalado, também pode executar no terminal da pasta:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`. Não é necessário executar `npm install`.

## Publicação

O projeto pode ser hospedado em um serviço de sites estáticos que permita seu uso comercial. Publique o conteúdo da pasta do projeto, usando `index.html` como entrada, sem comando de build. Antes da publicação, confira os links em aparelhos reais e a autorização de uso das imagens.

## Manutenção

- Conteúdo e links: `index.html`.
- Identidade visual, responsividade e animações CSS: `css/style.css`.
- Interações e navegação: `js/main.js`.
- Fotografias principais: `assets/images/`.

O CSS mantém a ordem das regras da versão 39 para preservar a aparência aprovada. As três imagens de fundo das especialidades ainda são carregadas por URLs do Pexels; é necessário acesso à internet para exibi-las. As imagens principais já estão incluídas localmente.

## Autoria e direitos

**Design e desenvolvimento:** Kauane Rabuske.

**Cliente:** Ariane Brugnerotto — Personal Trainer.

As imagens principais incluem material tratado ou gerado com auxílio de IA. As imagens externas são referenciadas a partir do Pexels. Confirme a autorização da cliente e as condições de uso das imagens antes de publicar o repositório publicamente. Nenhuma licença aberta foi atribuída ao projeto.

---

Desenvolvido com HTML, CSS e JavaScript
