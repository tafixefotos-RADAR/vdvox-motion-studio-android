# VDVOX MOTION STUDIO — APK Android

## Estado actual

O projecto está preparado para o build Android:

- `pnpm check`: passou.
- `expo-doctor`: 20/20 verificações passaram.
- Configuração Expo Android: válida.
- Metro/API: activos no projecto Manus.
- Nenhum build foi iniciado automaticamente.
- Nenhum token, chave ou credencial foi guardado no projecto.

## Iniciar o APK

O proprietário deve iniciar o build no Dashboard do projecto Manus:

1. Abrir o projecto **VDVOX MOTION STUDIO Android**.
2. Abrir **Build**.
3. Escolher **Android**.
4. Escolher **APK**.
5. Escolher **Personal Use / Uso pessoal**.
6. Iniciar o build.
7. Aguardar o resultado real do build antes de descarregar o ficheiro.

O APK pode depois ser descarregado no computador e copiado para a pasta `Download` do telemóvel ligado por USB. No telemóvel, abrir o APK através da aplicação **Ficheiros** e autorizar a instalação quando o Android solicitar.

## Áudio — diagnóstico actual

A primeira versão do editor Android não contém ainda um leitor de trilhas nem um exportador MP4. A pesquisa do projecto Android e do projecto recuperado Windows não encontrou ficheiros de áudio ou vídeo de teste. Por isso, não é possível confirmar nesta sessão uma exportação que incorpore uma trilha real, nem declarar que o problema `0:00 / 0:00` está corrigido.

Para concluir essa parte com testes reais, é necessário:

1. Adicionar/importar uma trilha existente e um vídeo de teste.
2. Implementar a selecção persistente da trilha e o leitor com duração/estado reais.
3. Implementar um compositor/exportador MP4 nativo que misture trilha seleccionada e áudio original com volumes independentes.
4. Exportar um vídeo de teste no Android e confirmar a presença de uma faixa de áudio reproduzível.

Não serão criadas músicas novas e nenhum ficheiro de áudio será enviado para um servidor sem autorização explícita.
