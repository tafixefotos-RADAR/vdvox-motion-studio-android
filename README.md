# VDVOX MOTION STUDIO Android

Aplicação Android para criar Reels desportivos a partir de fotografias e vídeos do dispositivo, com a identidade **VDVOX MOTION STUDIO**.

## Acesso e continuidade

Este projecto Android é autónomo e deve permanecer separado de:

- `C:\VDVOX-MOTION-STUDIO` — projecto Windows;
- `tafixe-video-generator` — projecto histórico/técnico não relacionado.

Qualquer pessoa ou IA pode continuar o desenvolvimento a partir deste repositório, sem depender da conta Manus que iniciou o projecto. Leia primeiro `CONTINUIDADE.md` e `architecture.md`.

## Tecnologia

- Expo SDK 58
- Expo Router
- React Native
- TypeScript
- NativeWind
- Metro
- API Express/tRPC do starter Manus

## Instalação local

Requisitos: Node.js, pnpm e uma conta Expo apenas quando for necessário usar os serviços de build.

```bash
pnpm install
pnpm check
npx expo-doctor
npx expo config --type public
```

Para abrir o preview web:

```bash
pnpm dev:metro
```

A API de desenvolvimento usa:

```bash
pnpm dev:server
```

## Estado actual

- Importação nativa de fotografias e vídeos: implementada.
- Selecção múltipla de media: implementada.
- Formatos 9:16, 16:9 e 1:1: implementados.
- Durações de 20, 25 e 30 segundos: implementadas.
- Templates visuais iniciais: implementados.
- Branding VDVOX MOTION STUDIO: implementado.
- Dependências Expo/RN alinhadas: concluído.
- `pnpm check`: passou.
- `expo-doctor`: 20/20 verificações passaram.
- APK Android: ainda não gerado.
- Build final: deve ser iniciado manualmente pelo proprietário no Dashboard.
- Leitor de trilhas e exportação MP4 com mistura de áudio: ainda por implementar e validar com media real.
- Não foram criadas músicas novas.

## APK Android

Não executar builds nativos neste repositório automaticamente. O proprietário deve iniciar manualmente no Dashboard:

**Android → APK → Personal Use → Build**

Depois do build, o APK pode ser descarregado e instalado no telemóvel Android.

## Segurança

Nunca adicionar ao repositório:

- passwords;
- tokens;
- chaves privadas;
- ficheiros `.env`;
- credenciais Expo/Manus;
- `node_modules`;
- APKs, vídeos ou caches pesados.

## Documentação

- `CONTINUIDADE.md` — regras para retomar o desenvolvimento.
- `architecture.md` — arquitectura e design.
- `requirements.md` — requisitos do produto.
- `BUILD-ANDROID.md` — instruções simples para o APK.
