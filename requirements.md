# Requisitos — VDVOX MOTION STUDIO Android

## Objetivo

Aplicação Android da família VDVOX MOTION STUDIO para criar projetos de Reels desportivos a partir de fotografias e vídeos locais.

## Primeira versão implementada

- Importar fotografias e vídeos do dispositivo através do seletor nativo Android.
- Mostrar a media selecionada numa fila de projeto.
- Escolher formato vertical 9:16, horizontal 16:9 ou quadrado 1:1.
- Escolher duração de 20, 25 ou 30 segundos.
- Escolher templates Flash de jogo, Editorial clean ou Impacto rápido.
- Pré-visualizar a composição do projeto no ecrã do telemóvel.
- Manter os dados do projeto em memória durante a sessão.
- Preparar o fluxo de exportação local sem enviar media para um servidor.
- Usar a marca VDVOX MOTION STUDIO e não usar Tá Fixe como marca principal.
- Gerar publicações com variação inteligente, evitando repetir automaticamente a mesma abertura, ordem de media, ritmo, textos, transições, enquadramentos, template ou estrutura editorial.
- Manter memória local das publicações anteriores e usar essa memória para reduzir padrões repetidos entre Reels.
- Avaliar a media importada e sugerir uma receita de montagem adequada ao conteúdo, sem obrigar o utilizador a escolher manualmente todos os detalhes.

## Paridade funcional com Windows

A versão Android deve alcançar a mesma capacidade editorial principal da versão Windows, adaptada à utilização táctil. Isto inclui fila de media e timeline, formatos e duração, templates, transições e efeitos de movimento, texto sobreposto, logótipos personalizados, metadados do evento, trilhas existentes com controlo de volume, preservação e mistura do áudio original, pré-visualização, exportação de vídeo, criação de legendas com IA quando autorizada, análise visual e criação de capas quando autorizada.

As funcionalidades devem partilhar conceitos e receitas com Windows, mas não devem copiar DOM, canvas ou dependências desktop para o Android. Cada plataforma pode ter uma implementação nativa própria.

## Restrições

- Não incluir chaves privadas, tokens ou credenciais no APK.
- Não alterar o projeto `tafixe-video-generator`.
- Não adicionar chamadas de IA sem pedido explícito.
- O pedido explícito de inteligência editorial autoriza a implementação de um motor de variação; a primeira versão deve privilegiar lógica local determinística e só usar serviços de IA externos quando forem necessários e autorizados.
- As capacidades de IA da versão Windows (legendas, análise visual e capas) só podem ser adicionadas ao Android através de interfaces seguras, sem transportar chaves para o APK e sem activar chamadas pagas por defeito.
- As permissões Android devem limitar-se a media e notificações conforme necessário.

## Próxima fase

Adicionar composição/exportação MP4 nativa local, paridade editorial com Windows, motor inteligente de variação editorial, reprodução de áudio local e persistência de projetos depois de a primeira versão de importação e pré-visualização ser validada no dispositivo Android.
