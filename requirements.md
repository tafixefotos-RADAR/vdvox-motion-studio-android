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

## Restrições

- Não incluir chaves privadas, tokens ou credenciais no APK.
- Não alterar o projeto `tafixe-video-generator`.
- Não adicionar chamadas de IA sem pedido explícito.
- As permissões Android devem limitar-se a media e notificações conforme necessário.

## Próxima fase

Adicionar composição/exportação MP4 nativa local, reprodução de áudio local e persistência de projetos depois de a primeira versão de importação e pré-visualização ser validada no dispositivo Android.
