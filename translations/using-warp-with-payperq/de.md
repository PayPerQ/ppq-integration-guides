## Was ist Warp?

Warp ist ein Terminal mit integrierten Agenten, entwickelt von Warp (https://www.warp.dev). Du führst Befehle wie in jedem anderen Terminal aus und sprichst im selben Fenster in natürlicher Sprache mit einem Agenten.

Die Dokumentation von Warp beschreibt einen benutzerdefinierten Inferenz-Endpunkt: eine Einstellung, die lokale Warp-Agentenläufe mit jedem OpenAI-kompatiblen Endpunkt verbindet. Anfragen werden über die Server von Warp geleitet, daher muss der Endpunkt unter einer öffentlichen URL erreichbar sein, was bei `https://api.ppq.ai` der Fall ist.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Ein Warp-Konto. Laut der Dokumentation von Warp werden macOS (Intel und Apple Silicon), Windows (x86_64 und ARM64) und Linux (x86_64 und ARM64) unterstützt.

### 2. Warp installieren

Installiere unter Debian oder Ubuntu das Paket `.deb` mit einem Befehl. Lade das x64-Paket von [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb) herunter und führe dann in dem Ordner, in dem die Datei liegt, Folgendes aus:

```
sudo apt install ./<file>.deb
```

Erwartetes Ergebnis: `warp-terminal` ist installiert und Warp erscheint in deinem Anwendungsmenü.

> **macOS:** Laut der Dokumentation von Warp lädst du Warp von [warp.dev/download](https://www.warp.dev/download) herunter und ziehst es in den Ordner „Programme“, oder du führst `brew install --cask warp` aus.

> **Windows:** Laut der Dokumentation von Warp lädst du das Installationsprogramm von [warp.dev/download](https://www.warp.dev/download) herunter, oder du führst `winget install Warp.Warp` in PowerShell aus.

> **Linux:** Für Fedora, Arch und andere Distributionen findest du die Optionen auf der [Installationsseite von Warp](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Warp starten und anmelden

Starte Warp über dein Anwendungsmenü. Gehe die Bildschirme beim ersten Start der Reihe nach durch:

1. **Welcome to Warp:** Klicke auf **Get started**.
2. **Customize your Warp:** Hier siehst du Tab-Styling, Tools-Panel und Code-Review. Klicke auf den ersten beiden Bildschirmen jeweils auf **Next**.
3. **Create an account:** Klicke auf **Continue** und melde dich mit deinem Warp-Konto an.
   ![Der Bildschirm „Create an account“ von Warp mit Skip und Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Hinweis:** Wenn du **Skip** wählst, erscheint „Continue without signing in? Without an account, you won't have access to Warp's AI features.“ Melde dich an, um Agenten zu nutzen.

![Der Dialog, der erscheint, wenn du die Anmeldung überspringst](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Erwartetes Ergebnis: Das Warp-Fenster öffnet sich mit einer Sitzung. Der nächste Schritt, PayPerQ als benutzerdefinierten Inferenz-Endpunkt hinzuzufügen, wird in der [Dokumentation von Warp zum benutzerdefinierten Inferenz-Endpunkt](https://docs.warp.dev/agents/inference/custom-inference-endpoint/) beschrieben. Sobald du PayPerQ-Modelle verwendest, werden Nutzung und Kosten unter [ppq.ai/account-activity](https://ppq.ai/account-activity) aufgelistet.

## Fehlerbehebung

### Warp startet nicht und meldet, dass `libasound.so.2` fehlt

Ursache: Die ALSA-Soundbibliothek ist nicht installiert, was bei minimalen Ubuntu- oder Debian-Installationen vorkommen kann. Lösung: Führe `sudo apt install libasound2t64` aus (bei älteren Versionen heißt das Paket `libasound2`) und starte Warp dann erneut.

### Warp meldet „Without an account, you won't have access to Warp's AI features“

Ursache: Du hast die Anmeldung übersprungen. Lösung: Melde dich mit deinem Warp-Konto an; Agenten und andere KI-Funktionen setzen das voraus.

## Probleme?

Bitte kontaktiere uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) und nutze das Stift-Symbol, um eine Korrektur vorzuschlagen, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
