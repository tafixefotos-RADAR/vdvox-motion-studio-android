# CONTINUIDADE — VDVOX MOTION STUDIO Android

## Identidade do projecto

Este repositório contém exclusivamente a aplicação Android **VDVOX MOTION STUDIO**. O projecto Windows `C:\VDVOX-MOTION-STUDIO` e o projecto `tafixe-video-generator` são independentes e nunca devem ser misturados, substituídos ou alterados a partir deste repositório.

## Como retomar

Comece por ler `README.md`, `requirements.md`, `architecture.md` e `BUILD-ANDROID.md`. Confirme o estado do Git antes de editar e execute `pnpm install` se `node_modules` não existir.

As verificações mínimas são:

```bash
pnpm check
npx expo-doctor
npx expo config --type public
```

O build final não deve ser iniciado automaticamente por uma IA. O proprietário inicia-o no Dashboard escolhendo **Android → APK → Personal Use → Build**.

## Estado no checkpoint de referência

O projecto está preparado para continuar o desenvolvimento Android. A importação de fotografias e vídeos, a escolha de formato/duração/template e o branding VDVOX estão implementados. As dependências Expo/RN estão alinhadas e as verificações TypeScript e Expo passaram no último ciclo.

O APK ainda não foi gerado. A reprodução de trilhas e a exportação MP4 com incorporação da trilha seleccionada e controlo separado do áudio original ainda exigem implementação e validação com um vídeo e uma trilha reais.

## Regras de segurança

Não guardar passwords, tokens, chaves privadas, credenciais Expo/Manus ou ficheiros `.env`. Não criar músicas novas sem pedido explícito. Não publicar media pesada, `node_modules`, caches, APKs ou vídeos de teste no repositório.

## Regras de publicação

O repositório pode ser continuado por outra conta ou IA sem depender da conta Manus original. Qualquer pessoa que receba o URL Git pode clonar o projecto, instalar as dependências e continuar a partir do histórico Git. Alterações devem ser pequenas, intencionais e acompanhadas por uma descrição dos testes executados.

## Próximos passos técnicos

Primeiro, concluir o leitor de trilhas e a selecção persistente de ficheiros de áudio. Depois, implementar o compositor/exportador MP4 nativo que preserve o áudio original com volume independente e incorpore a trilha seleccionada. Finalmente, testar um vídeo exportado num dispositivo Android e só depois iniciar o APK de produção.
