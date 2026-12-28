# Demo — Psicologia e Psicanálise (Andrade Vixtor)

Demo fictícia de site para psicóloga/psicanalista, com o nome de exemplo
**Victor Andrade — Psicologia e Psicanálise** (regra da Andrade Vixtor:
demo sempre com nome fictício, nunca com a marca do prospect).

Identidade acolhedora: areia, terracota claro e verde sálvia, serifada
elegante nos títulos, muito respiro. Atendimento online e presencial,
agendamento pelo WhatsApp com formulário que monta a mensagem.

## Estrutura

```
psicologia-demo/
├── index.html                  ← página única (hero, sobre, áreas,
│                                 como funciona, FAQ, agendamento)
├── assets/
│   ├── css/style.css           ← visual (cores nas variáveis do topo)
│   ├── js/main.js              ← menu mobile, animação, formulário→WhatsApp
│   └── img/logo-simbolo.svg    ← monograma fictício (favicon + cabeçalho)
└── README.md
```

## Como adaptar para uma cliente real

1. **Nome:** buscar e substituir `Victor Andrade` pelo nome da profissional
   no `index.html` (título, cabeçalho, sobre, rodapé).
2. **WhatsApp:** buscar `PLACEHOLDER` — trocar `5500000000000` nos links do
   `index.html` e a constante `WHATSAPP_NUMERO` no `assets/js/main.js`.
3. **Foto:** o bloco `.sobre-foto` é um placeholder em gradiente com
   monograma. Trocar por `<img>` da profissional mantendo o
   `border-radius` do CSS.
4. **Logo:** substituir `assets/img/logo-simbolo.svg` mantendo o nome do
   arquivo (o favicon e o cabeçalho atualizam juntos).
5. **Conteúdo:** ajustar áreas de atendimento, cidade, duração da sessão
   e perguntas frequentes. Incluir o **CRP real** na seção Sobre/rodapé.
6. **Cores:** trocar as variáveis no topo do `style.css` se a identidade
   da profissional for outra.
7. **Ética:** nunca prometer resultado terapêutico, cura ou prazo no texto
   (código de ética da psicologia). Depoimento de paciente também não entra.

## Como publicar

- **Netlify (recomendado):** criar repositório no GitHub com esta pasta,
  importar no Netlify (sem comando de build, publicação na raiz) e
  desligar o selo "Powered by Netlify" nas configurações do projeto.
- Push na branch `main` publica automaticamente.
- Quando fechar com a cliente: apontar o domínio dela e trocar
  nome/foto/WhatsApp reais conforme os passos acima.

## Observações

- Sem imagens externas: gradientes CSS + SVG inline. A única chamada
  externa é o Google Fonts (Fraunces + Inter), com fallback serifado.
- Formulário não salva nada: só monta a mensagem e abre o WhatsApp.
- Mobile-first, animação leve respeitando `prefers-reduced-motion`.
