# Hortobots Planning — Mobile Changelog

Registro oficial das versões da branch `Mobile` (WebApp + Android APK + iOS).
Convenção de versionamento: `v0.1`, `v0.2`, ..., `v0.9`, `v1.0b` até validação final para `v1.0`.

Para restaurar qualquer versão anterior:
```bash
git fetch --tags
git checkout v0.1
```

---

## v0.1 — Base Mobile Fullscreen + Cache Offline + Capacitor (Android & iOS)

- **Limpeza & Base**:
  - Branch `Mobile` criada a partir da versão mais recente da `main`.
  - Branch antiga `WebApp` removida do repositório remoto.
  - Resgatados os 4 fundos em modo retrato (`apps/web/public/fundo-*-retrato.jpg`).
- **WebApp Fullscreen & Offline**:
  - `apps/web/index.html` e `apps/web/public/manifest.webmanifest` configurados com `display: "fullscreen"` e `viewport-fit=cover`.
  - `apps/web/public/sw.js` implementado com cache offline-first para shell da aplicação e dados JSON (`/api/*`), excluindo fotos e vídeos pesados do cache local.
- **Capacitor Nativo (Android & iOS)**:
  - Projetos `apps/web/android` e `apps/web/ios` gerados com `appId: com.hortobots.planning`.
  - Android configurado com modo imersivo fullscreen (`MainActivity.java`) e permissões declaradas em `AndroidManifest.xml` (`INTERNET`, `ACCESS_NETWORK_STATE`, `CAMERA`, `READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO`).
  - iOS configurado com `UIStatusBarHidden = true` e descrições de uso de câmera/galeria em `Info.plist`.
  - Workflow `.github/workflows/mobile-build.yml` criado para gerar automaticamente o APK Android (`app-debug.apk`) e o build iOS (`App.app`) no GitHub Actions.

---

## v0.2 — Sincronização Automática (IndexedDB), Leitura/PDF Offline, Portal BIOGLOW Offline e Download Sob Demanda de Mídias

- **Sincronização Automática em Wi-Fi / Conexão (IndexedDB)**:
  - `apps/web/src/offlineStore.ts` e `apps/web/src/offlineFetch.ts`: interceptor offline-first para todas as requisições `GET /api/*`, salvando registros, testes, eventos, feedbacks, documentos oficiais, atualizações, banners, Portal BIOGLOW e notícias de biologia no IndexedDB automaticamente quando há conexão.
  - Sincronização em segundo plano ao carregar o app e ao retornar à conexão (`online`).
- **Leitura Completa Sem Internet (Incluindo PDFs)**:
  - Histórico completo acessível offline a partir do IndexedDB e Service Worker, com exportação de relatórios em PDF funcionando sem internet.
- **Download Sob Demanda de Imagens e Vídeos**:
  - `apps/web/src/OfflineMediaButton.tsx`: botão dedicado **Baixar** (com estado **Salvo offline**) em cada imagem e vídeo, evitando downloads automáticos pesados.
- **Release com APK e App iOS**:
  - `.github/workflows/mobile-build.yml` atualizado para compilar e anexar automaticamente `hortobots-planning.apk` e `hortobots-planning-ios.zip` diretamente na Release do GitHub.
