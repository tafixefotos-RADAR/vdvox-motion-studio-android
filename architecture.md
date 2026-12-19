# Arquitetura — VDVOX MOTION STUDIO Android

## Stack

A aplicação usa o starter gerido Expo Mobile do Webdev: Expo Router, React Native, TypeScript e NativeWind. A primeira implementação é nativa e evita transportar o DOM/canvas da versão web para o Android.

## Estrutura

- `app/(tabs)/index.tsx`: editor móvel principal e estado do projeto.
- `app/(tabs)/_layout.tsx`: navegação inferior mínima.
- `assets/images/`: identidade visual nativa.
- `app.config.ts`: nome, bundle ID, permissões e plugins Expo.
- `requirements.md`: requisitos persistentes e limites da fase.
- `core/variation-engine.ts`: futura camada partilhada para pontuar media, gerar receitas editoriais e evitar repetições entre publicações.
- `core/editor-model.ts`: futuro modelo multiplataforma para media, timeline, receita, áudio e exportação, sem transportar a interface desktop.

## Design Movement

**Editorial desportivo brutalista**: interface escura, tipografia forte, blocos de informação densos, verde-lima como assinatura e vermelho como sinal de ação.

## Princípios

- O conteúdo visual é sempre o protagonista.
- Ações importantes ficam acessíveis com uma mão.
- O estado do projeto é visível sem menus profundos.
- A interface deve parecer uma mesa de montagem, não um formulário administrativo.

## Paleta

- Fundo: `#071016`.
- Superfície: `#101a22`.
- Verde-lima VDVOX: `#c8ff00`.
- Vermelho de ação: `#ff2027`.
- Texto principal: `#f8fafc`.
- Texto secundário: `#8da0ad`.

## Layout e interação

Cabeçalho compacto com marca e contador de media; cartão de preview central; seletor horizontal de formatos e templates; linha de tempo simples; botão de importação persistente; exportação como ação primária. O ecrã adapta-se a retrato e usa `ScrollView` para dispositivos pequenos.

## Evolução

A próxima fase deve extrair o motor de composição para uma camada partilhada, acrescentar um motor inteligente de variação editorial, encoder MP4 nativo e guardar projectos/histórico com AsyncStorage. A paridade com Windows será implementada por capacidades: importação/timeline, templates, transições, efeitos, texto, logótipos, metadados, trilhas e mistura de áudio, exportação, legendas IA, análise visual e capas IA. Cada publicação deve receber uma receita com combinação variável de hook, ordem de media, duração de planos, transições, grafismos e CTA, penalizando combinações já usadas. A memória local deve funcionar offline; a API online só deve ser introduzida depois de o fluxo local estar estável e apenas para capacidades que não possam ser executadas localmente.
