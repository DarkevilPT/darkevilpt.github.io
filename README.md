# Guide: install LineageOS on AYN consoles

One page that looks like the first post of a Discourse topic: <https://darkevilpt.github.io/>

Nothing to build or install. Save a change to the `main` branch and the site is updated within a minute or two.

| File | What it is |
| --- | --- |
| `index.html` | The whole page: title and guide text (English) |
| `assets/style.css` | Colours and layout |
| `assets/app.js` | Language bar, "Copy" buttons and "Copy link" |
| `assets/hero.jpg`, `assets/preparar.jpg` | Illustrations used in the guide |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Editing the text

**On GitHub (easiest):**

1. Sign in as `DarkevilPT` and open [`index.html`](https://github.com/DarkevilPT/darkevilpt.github.io/blob/main/index.html).
2. Click the pencil icon (*Edit this file*).
3. Search for `EDIT HERE`. The guide runs from there to the `END of guide` comment.
4. *Commit changes…* → commit to the `main` branch.

**On github.dev (full browser editor):** open the repository and press `.`, or go to <https://github.dev/DarkevilPT/darkevilpt.github.io>. Edit, then in *Source Control* write a message and do *Commit & Push*.

Only your account (and collaborators you invite) can write to the repository. The "Edit on GitHub" link in the footer is visible to everyone, but others can only propose changes from a fork.

## Languages

The language bar above the title has 27 EU flags with the native names. The page is written in English; each flag uses the Google Translate website widget to show the page in that language. To add or remove languages, edit the `<button data-lang="…">` list at the top of `index.html`. The text below reproduces the guide as translated.

## How the guide is organised

Every section starts with a comment such as `<!-- ===== WARNINGS ===== -->`. Comments are not shown on the page.

| To do | Write |
| --- | --- |
| Paragraph | `<p>Text</p>` |
| Section heading | `<h2>🎯 Title</h2>` |
| Subheading | `<h3>Subtitle</h3>` |
| Bold / italic | `<strong>…</strong>` / `<em>…</em>` |
| Link | `<a href="https://…">text</a>` |
| Numbered / bullet list | `<ol><li>…</li></ol>` / `<ul><li>…</li></ul>` |
| Command | `<pre><code>adb devices</code></pre>` |
| Image | `<img src="assets/foto.jpg" alt="description">` |
| Quote / yellow warning | `<blockquote>…</blockquote>` / `<blockquote class="aviso">…</blockquote>` |
| Collapsible box | `<details><summary>Question</summary><p>Answer</p></details>` |
| "verify" tag | `<span class="verificar">verify</span>` |

**Consoles:** the chips in `<p class="chips">` link to each device's page on the LineageOS wiki. To generalise, replace a name with "AYN console".

**Adding a section:** pick a spot between two sections and paste:

```html
<!-- ================= NEW SECTION ================= -->
<h2>🆕 Title</h2>
<p>Text.</p>
```

**Commands:** everything inside `<pre><code>` appears exactly as written, so do not indent the following lines. Write `<` and `>` as `&lt;` and `&gt;`.

**Date:** in the post header and the timeline (search for `29 Dec 2026`), and in "Checked on…" at the start.

**Your photo as the avatar:** replace `<div class="avatar" aria-hidden="true">D</div>` with `<img class="avatar" src="https://avatars.githubusercontent.com/u/3583885?v=4" alt="">`.

## Changing the colours

Open `assets/style.css`. All colours are at the top, each with a comment. For example `--ligacao` (link colour) and `--fundo` (page background).

## Preview before publishing

Download the folder and open `index.html` in a browser.

## Before sharing

Search the page for the **VERIFY** tags: these are points that could not be confirmed, including the fact that the steps have not been tested on a device. LineageOS versions change; check the wiki before updating the date.

## About the checks

Versions and requirements were checked on 29 December 2026 on the official LineageOS wiki (`wiki.lineageos.org/devices/<codename>/install/` and `download.lineageos.org`): LineageOS 24.0 for Odin 2, Odin 2 Mini, Odin 2 Portal, Thor, Odin 3 and Odin 3 Portal; 22.2 for the original Odin (M0/M2). Stock Android 13 for the Odin 2 family, Android 15 for the Odin 3 family. The official guides do not contain a bootloader-unlock step. Images are AI-generated illustrations.

## Bonus section

The guide ends with an illustrative, untested Blood snippet (syntax checked against `https://github.com/anomalyco/blood`, branch `dev`, `docs/guide/language.md`, 29 Dec 2026). If you edit it, re-check the syntax against the Blood docs; the README language copies do not include it.

## The guide in 27 EU languages

<details>
<summary>List</summary>

English · Português · Español · Français · Deutsch · Italiano · Nederlands · Български · Čeština · Dansk · Eesti · Ελληνικά · Hrvatski · Gaeilge · Latviešu · Lietuvių · Lëtzebuergesch · Magyar · Malti · Polski · Română · Slovenčina · Slovenščina · Suomi · Svenska

</details>

<details>
<summary>English</summary>

# Guide: install LineageOS on AYN consoles

Hello 👋

This guide shows, in a few steps, how to install LineageOS on an AYN console: what you need, how to flash the system and what to avoid. 🚀

📅 Checked on 29 December 2026 on the official LineageOS wiki. The steps follow the official guides and have not been tested on a device yet. verify

## 📋 AYN consoles with official LineageOS

LineageOS has official builds for these AYN consoles. Tap yours to see the right version and the official install guide:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 Portal
🎮 Thor
🎮 Odin 3
🎮 Odin 3 Portal
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Odin 2 consoles and the Thor use LineageOS 24.0 and require stock Android 13; Odin 3 consoles use 24.0 and require Android 15. The original Odin uses 22.2. 🚫 Thor Lite and Loki are not supported.

## 🧰 Before you start

- 💻 A computer with adb and fastboot — how to install.

- 🔌 A good USB cable and a charged console.

- 🎮 Check in the official guide that the model and stock Android version are right.

- 💾 Copy your saves and files to the computer: installation erases everything.

- 🧹 Remove the Google accounts from the console.

- ⚙️ Enable USB debugging in developer options.

## 🛠️ Install in 7 steps

On the LineageOS download portal, on your console's page, download the system ZIP, recovery.img and the files boot.img, dtbo.img, vbmeta.img and vendor_boot.img. Put them all in the same folder and open a terminal there.

- Power off the console and enter the bootloader with Volume Down + Power. Check that the computer sees it:

```
fastboot devices
```

- Flash the partitions:

```
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.img
```

- Reboot to the bootloader:

```
fastboot reboot bootloader
```

- Flash Lineage Recovery:

```
fastboot flash recovery recovery.img
```

- In the menu, choose Recovery (Volume cycles options, Power confirms). The LineageOS logo must appear. ✅

- In recovery, choose Factory Reset → Format data / factory reset. 💥 This erases everything!

- Choose Apply update → Apply from ADB and send the ZIP (replace with your file name):

```
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zip
```

To finish: Reboot system now. The first boot can take up to 15 minutes. ⏳

🛟 Original Odin (M0/M2): the commands differ — only dtbo.img is flashed, and recovery is boot.img. Follow your model's official guide.

## ⚠️ Warnings

- 🛑 If a step fails, stop; do not carry on "to see if it works".

- 💾 Make a backup before you start.

- 🧾 You install at your own risk; LineageOS comes with no warranty.

- 🔒 The official guides have no bootloader unlock step. Do not try to lock it again.

- 📦 Google Apps (optional): install them before the first boot.

... 
. -->

## ❓ Frequently asked questions

### Do I need to unlock the bootloader?

No: the official guides for these models do not include that step. If fastboot refuses to flash, stop and check your model's guide. 🛑

### The sideload stopped at 47%. Is it broken?

According to the wiki, not necessarily: sometimes it ends at 47% with Success and everything is fine. Check the console screen. 🤔

### Do some apps stop working?

Yes: apps that check device integrity (banking apps, for example) will not work. 🏦

### Can I go back?

The wiki does not explain how to return to AYN's system: you need the brand's official images. Make sure you have them before installing. verify

## 🔗 Useful links

AYN consoles on the wiki · Downloads · Google Apps · Update · Device integrity

Happy flashing! 🚀🎮

</details>

<details>
<summary>Português</summary>

# Guia: como instalar o LineageOS em consoles AYN

Olá 👋

Este guia mostra, em poucos passos, como instalar o LineageOS em um console AYN : o que você precisa, como instalar o sistema e o que evitar. 🚀

📅 Verificado em 29 de dezembro de 2026 na wiki oficial do LineageOS. Os passos seguem os guias oficiais e ainda não foram testados em nenhum dispositivo.verificar

## 📋 Consoles AYN com LineageOS oficial

O LineageOS possui versões oficiais para esses consoles AYN. Toque no seu para ver a versão correta e o guia de instalação oficial:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portal Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portal Odin 3
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Os consoles Odin 2 e Thor usam LineageOS 24.0 e requerem Android 13 puro; os consoles Odin 3 usam 24.0 e requerem Android 15. O Odin original usa 22.2. 🚫 Thor Lite e Loki não são compatíveis.

## 🧰 Antes de começar

- 💻 Um computador com adbe fastboot— como instalar .

- 🔌 Um bom cabo USB e um console carregado.

- 🎮 Verifique no guia oficial se o modelo e a versão do Android estão corretos.

- 💾 Copie seus jogos salvos e arquivos para o computador: a instalação apaga tudo.

- 🧹 Remova as contas do Google do console.

- ⚙️ Ative a depuração USB nas opções do desenvolvedor.

## 🛠️ Instale em 7 etapas

No portal de downloads do LineageOS , na página do seu console, baixe o arquivo ZIP do sistema recovery.imge os arquivos boot.img, dtbo.img, vbmeta.imge vendor_boot.img. Coloque todos eles na mesma pasta e abra um terminal lá.

- Desligue o console e entre no modo de inicialização pressionando Volume para baixo + Power . Verifique se o computador o reconhece:
fastboot devicesCopiar

- Flash nas partições:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgCopiar

- Reinicie para o modo bootloader :
fastboot reboot bootloaderCopiar

- Recuperação de linhagem Flash :
fastboot flash recovery recovery.imgCopiar

- No menu, escolha Recuperação (opções de volume, botão liga/desliga confirma). O logotipo do LineageOS deve aparecer. ✅

- No modo de recuperação, selecione Restaurar padrões de fábrica → Formatar dados/restaurar padrões de fábrica . 💥 Isso apagará tudo!

- Selecione Aplicar atualização → Aplicar do ADB e envie o arquivo ZIP (substitua pelo nome do seu arquivo):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipCopiar

Para finalizar: Reinicie o sistema agora . A primeira inicialização pode levar até 15 minutos. ⏳

🛟 Odin original (M0/M2): os comandos são diferentes — apenas dtbo.imgo arquivo flash é instalado, e o arquivo de recuperação é instalado separadamente boot.img. Siga o guia oficial do seu modelo.

## ⚠️ Avisos

- 🛑 Se uma etapa falhar, pare; não continue "para ver se funciona".

- 💾 Faça um backup antes de começar.

- 🧾 A instalação é por sua conta e risco; o LineageOS não possui garantia.

- 🔒 Os guias oficiais não incluem o passo para desbloquear o bootloader . Não tente bloqueá-lo novamente.

- 📦 Aplicativos do Google (opcional): instale-os antes da primeira inicialização.

... 
. -->

## ❓ Perguntas frequentes

### Preciso desbloquear o bootloader?

Não: os guias oficiais para esses modelos não incluem essa etapa. Se fastboota atualização se recusar, pare e consulte o guia do seu modelo. 🛑

### A carga lateral parou em 47%. Está avariada?

Segundo a wiki, não necessariamente: às vezes termina em 47% com Sucesso e tudo está bem. Verifique a tela do console. 🤔

### Alguns aplicativos param de funcionar?

Sim: aplicativos que verificam a integridade do dispositivo (aplicativos bancários, por exemplo) não funcionarão . 🏦

### Posso voltar?

O wiki não explica como retornar ao sistema da AYN: você precisa das imagens oficiais da marca. Certifique-se de tê-las antes de instalar.verificar

## 🔗 Links úteis

Consoles AYN na wiki · Downloads · Google Apps · Atualização · Integridade do dispositivo

Feliz piscada! 🚀🎮

</details>

<details>
<summary>Español</summary>

# Guía: instalación de LineageOS en consolas AYN

Hola 👋

Esta guía muestra, en pocos pasos, cómo instalar LineageOS en una consola AYN : qué necesitas, cómo flashear el sistema y qué debes evitar. 🚀

📅 Consultado el 29 de diciembre de 2026 en la wiki oficial de LineageOS. Los pasos siguen las guías oficiales y aún no se han probado en un dispositivo.verificar

## 📋 Consolas AYN con LineageOS oficial

LineageOS cuenta con versiones oficiales para estas consolas AYN. Toca la tuya para ver la versión correcta y la guía de instalación oficial:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portal de Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portal de Odin 3
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Las consolas Odin 2 y Thor usan LineageOS 24.0 y requieren Android 13 de fábrica; las consolas Odin 3 usan 24.0 y requieren Android 15. El Odin original usa 22.2. 🚫 Thor Lite y Loki no son compatibles.

## 🧰 Antes de empezar

- 💻 Un ordenador con adby fastboot— cómo instalar .

- 🔌 Un buen cable USB y una consola cargada.

- 🎮 Comprueba en la guía oficial que el modelo y la versión de Android de fábrica sean correctos.

- 💾 Copia tus partidas guardadas y archivos al ordenador: la instalación borra todo.

- 🧹 Elimina las cuentas de Google de la consola.

- ⚙️ Habilita la depuración USB en las opciones de desarrollador.

## 🛠️ Instalación en 7 pasos

En el portal de descargas de LineageOS , en la página de tu consola, descarga el ZIP del sistema recovery.imgy los archivos boot.img, dtbo.img, vbmeta.imgy vendor_boot.img. Ponlos todos en la misma carpeta y abre una terminal allí.

- Apaga la consola y accede al gestor de arranque con las teclas Bajar volumen + Encendido . Comprueba que el ordenador la detecta:
fastboot devicesCopiar

- Flashear las particiones:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgCopiar

- Reiniciar en el gestor de arranque :
fastboot reboot bootloaderCopiar

- Recuperación de linaje Flash :
fastboot flash recovery recovery.imgCopiar

- En el menú, seleccione Recuperación (Opciones de ciclos de volumen, Confirmar encendido). Debe aparecer el logotipo de LineageOS. ✅

- En recuperación, elige Restablecer valores de fábrica → Formatear datos / restablecimiento de fábrica . 💥 ¡Esto borra todo!

- Seleccione Aplicar actualización → Aplicar desde ADB y envíe el archivo ZIP (reemplace con el nombre de su archivo):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipCopiar

Para finalizar: Reinicie el sistema ahora . El primer arranque puede tardar hasta 15 minutos. ⏳

🛟 Odin original (M0/M2): los comandos difieren; solo dtbo.imgse flashea y se realiza la recuperación boot.img. Sigue la guía oficial de tu modelo.

## ⚠️ Advertencias

- 🛑 Si un paso falla, deténgase; no continúe "para ver si funciona".

- 💾 Haz una copia de seguridad antes de empezar.

- 🧾 La instalación se realiza bajo su propia responsabilidad; LineageOS no incluye garantía.

- 🔒 Las guías oficiales no incluyen ningún paso para desbloquear el gestor de arranque . No intentes bloquearlo de nuevo.

- 📦 Aplicaciones de Google (opcional): instálalas antes del primer arranque.

... 
. -->

## ❓ Preguntas frecuentes

### ¿Necesito desbloquear el gestor de arranque?

No: las guías oficiales para estos modelos no incluyen ese paso. Si fastbootno se enciende, deténgase y consulte la guía de su modelo. 🛑

### La carga lateral se detuvo al 47%. ¿Está averiada?

Según la wiki, no necesariamente: a veces termina al 47% con Éxito y todo está bien. Revisa la pantalla de la consola. 🤔

### ¿Algunas aplicaciones dejan de funcionar?

Sí: las aplicaciones que comprueban la integridad del dispositivo (aplicaciones bancarias, por ejemplo) no funcionarán . 🏦

### ¿Puedo volver?

La wiki no explica cómo volver al sistema de AYN: necesitas las imágenes oficiales de la marca. Asegúrate de tenerlas antes de instalarlas.verificar

## 🔗 Enlaces útiles

Consolas AYN en la wiki · Descargas · Google Apps · Actualización · Integridad del dispositivo

¡Feliz parpadeo! 🚀🎮

</details>

<details>
<summary>Français</summary>

# Guide&nbsp;: installer LineageOS sur les consoles AYN

Bonjour 👋

Ce guide vous montre, en quelques étapes, comment installer LineageOS sur une console AYN : ce dont vous avez besoin, comment flasher le système et ce qu’il faut éviter. 🚀

📅 Vérifié le 29 décembre 2026 sur le wiki officiel de LineageOS. Les étapes suivent les guides officiels et n'ont pas encore été testées sur un appareil.vérifier

## 📋 Consoles AYN avec LineageOS officiel

LineageOS propose des versions officielles pour ces consoles AYN. Sélectionnez la vôtre pour afficher la version appropriée et le guide d'installation officiel :

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portail Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portail d'Odin 3
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Les consoles Odin 2 et Thor utilisent LineageOS 24.0 et nécessitent Android 13 ; les consoles Odin 3 utilisent la version 24.0 et nécessitent Android 15. L’Odin original utilise la version 22.2. 🚫 Les modèles Thor Lite et Loki ne sont pas pris en charge.

## 🧰 Avant de commencer

- 💻 Un ordinateur avec adbet fastboot— comment installer .

- 🔌 Un bon câble USB et une console chargée.

- 🎮 Vérifiez dans le guide officiel que le modèle et la version Android d'origine sont corrects.

- 💾 Copiez vos sauvegardes et vos fichiers sur l'ordinateur : l'installation efface tout.

- 🧹 Supprimez les comptes Google de la console.

- ⚙️ Activez le débogage USB dans les options pour les développeurs.

## 🛠️ Installation en 7 étapes

Sur le portail de téléchargement de LineageOS , sur la page de votre console, téléchargez le fichier ZIP du système, recovery.imgainsi que les fichiers boot.img, dtbo.img, vbmeta.imget vendor_boot.img. Placez-les tous dans le même dossier et ouvrez un terminal à cet emplacement.

- Éteignez la console et accédez au mode bootloader en appuyant simultanément sur les boutons Volume Bas et Marche/Arrêt . Vérifiez que l'ordinateur la reconnaît.
fastboot devicesCopier

- Flasher les partitions :
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgCopier

- Redémarrez en mode chargeur de démarrage :
fastboot reboot bootloaderCopier

- Récupération de lignée Flash :
fastboot flash recovery recovery.imgCopier

- Dans le menu, sélectionnez Recovery (les options de volume et l'alimentation confirment). Le logo LineageOS doit apparaître. ✅

- En mode récupération, choisissez Réinitialisation d'usine → Formater les données / réinitialisation d'usine . 💥 Cela effacera tout !

- Choisissez Appliquer la mise à jour → Appliquer depuis ADB et envoyez le fichier ZIP (remplacez par le nom de votre fichier) :
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipCopier

Pour terminer : redémarrez le système . Le premier démarrage peut prendre jusqu’à 15 minutes. ⏳

🛟 Odin original (M0/M2) : les commandes diffèrent — seul dtbo.imgle flashage est effectué, et la récupération l'est également boot.img. Suivez le guide officiel de votre modèle.

## ⚠️ Avertissements

- 🛑 Si une étape échoue, arrêtez-vous ; ne continuez pas « pour voir si ça marche ».

- 💾 Faites une sauvegarde avant de commencer.

- 🧾 Vous installez LineageOS à vos propres risques ; il n'est fourni avec aucune garantie.

- 🔒 Les guides officiels ne comportent aucune étape de déverrouillage du bootloader . Ne tentez pas de le verrouiller à nouveau.

- 📦 Applications Google (facultatif) : installez-les avant le premier démarrage.

... 
. -->

## ❓ Questions fréquentes

### Dois-je déverrouiller le chargeur de démarrage ?

Non : les guides officiels de ces modèles n’incluent pas cette étape. Si fastbootle flash ne se lance pas, arrêtez-vous et consultez le guide de votre modèle. 🛑

### La charge latérale s'est arrêtée à 47 %. Est-elle défectueuse ?

D'après le wiki, pas forcément : parfois, le téléchargement s'arrête à 47 % avec le message « Succès » et tout se passe bien. Vérifie l'écran de la console. 🤔

### Certaines applications cessent-elles de fonctionner ?

Oui : les applications qui vérifient l’intégrité de l’appareil (les applications bancaires, par exemple) ne fonctionneront pas . 🏦

### Puis-je revenir en arrière ?

Le wiki n'explique pas comment revenir au système d'AYN : vous avez besoin des images officielles de la marque. Assurez-vous de les avoir avant l'installation.vérifier

## 🔗 Liens utiles

Consoles AYN sur le wiki · Téléchargements · Applications Google · Mise à jour · Intégrité de l'appareil

Bon clignotement ! 🚀🎮

</details>

<details>
<summary>Deutsch</summary>

# Anleitung: LineageOS auf AYN-Konsolen installieren

Hallo 👋

Diese Anleitung zeigt in wenigen Schritten, wie man LineageOS auf einer AYN-Konsole installiert : was man benötigt, wie man das System flasht und was man vermeiden sollte. 🚀

📅 Geprüft am 29. Dezember 2026 im offiziellen LineageOS-Wiki. Die Schritte folgen den offiziellen Anleitungen und wurden noch nicht auf einem Gerät getestet.überprüfen

## 📋 AYN-Konsolen mit offiziellem LineageOS

LineageOS bietet offizielle Builds für diese AYN-Konsolen an. Tippe auf deine Konsole, um die richtige Version und die offizielle Installationsanleitung anzuzeigen:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 Portal
🎮 Thor
🎮 Odin 3
🎮 Odin 3 Portal
🎮 Odin Original (M0)
🎮 Odin Original (M2)

💡 Die Odin 2-Konsolen und Thor verwenden LineageOS 24.0 und benötigen Android 13 (Standardversion); die Odin 3-Konsolen verwenden ebenfalls LineageOS 24.0 und benötigen Android 15. Die ursprüngliche Odin-Konsole verwendet Version 22.2. 🚫 Thor Lite und Loki werden nicht unterstützt.

## 🧰 Bevor du anfängst

- 💻 Ein Computer mit adbund fastboot— wie man installiert .

- 🔌 Ein gutes USB-Kabel und eine aufgeladene Konsole.

- 🎮 Überprüfen Sie in der offiziellen Anleitung, ob das Modell und die Stock-Android-Version korrekt sind.

- 💾 Sichern Sie Ihre Spielstände und Dateien auf dem Computer: Bei der Installation werden alle Daten gelöscht.

- 🧹 Entfernen Sie die Google-Konten aus der Konsole.

- ⚙️ Aktivieren Sie das USB-Debugging in den Entwickleroptionen.

## 🛠️ Installation in 7 Schritten

Laden Sie auf dem LineageOS-Downloadportal auf der Seite Ihrer Konsole die System-ZIP-Datei recovery.imgsowie die Dateien boot.img, dtbo.imgund vbmeta.imgherunter vendor_boot.img. Legen Sie alle Dateien in denselben Ordner und öffnen Sie dort ein Terminal.

- Schalten Sie die Konsole aus und starten Sie den Bootloader mit der Tastenkombination Leiser + Ein/Aus . Überprüfen Sie, ob der Computer die Konsole erkennt.
fastboot devicesKopieren

- Flashen Sie die Partitionen:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopieren

- Neustart in den Bootloader :
fastboot reboot bootloaderKopieren

- Flash Lineage Recovery :
fastboot flash recovery recovery.imgKopieren

- Im Menü „Recovery“ auswählen (Lautstärkeregelung, Ein-/Ausschalter bestätigen). Das LineageOS-Logo muss erscheinen. ✅

- Im Wiederherstellungsmodus „ Auf Werkseinstellungen zurücksetzen“ → „Daten formatieren / Auf Werkseinstellungen zurücksetzen“ auswählen . 💥 Dadurch werden alle Daten gelöscht!

- Wählen Sie „Update anwenden“ → „Über ADB anwenden“ und senden Sie die ZIP-Datei (ersetzen Sie „ZIP“ durch Ihren Dateinamen):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopieren

Zum Abschluss: Starten Sie das System jetzt neu . Der erste Start kann bis zu 15 Minuten dauern. ⏳

🛟 Original Odin (M0/M2): Die Befehle unterscheiden sich – nur dtbo.imgwird geflasht, und die Wiederherstellung erfolgt boot.img. Folgen Sie der offiziellen Anleitung Ihres Modells.

## ⚠️ Warnungen

- 🛑 Wenn ein Schritt fehlschlägt, brechen Sie ab; machen Sie nicht weiter, "um zu sehen, ob es funktioniert".

- 💾 Erstelle vor Beginn ein Backup.

- 🧾 Die Installation erfolgt auf eigene Gefahr; LineageOS wird ohne Garantie geliefert.

- 🔒 Die offiziellen Anleitungen enthalten keinen Schritt zum Entsperren des Bootloaders . Versuchen Sie nicht, ihn erneut zu sperren.

- 📦 Google Apps (optional): Installieren Sie diese vor dem ersten Start.

... 
. -->

## ❓ Häufig gestellte Fragen

### Muss ich den Bootloader entsperren?

Nein: Die offiziellen Anleitungen für diese Modelle beinhalten diesen Schritt nicht. Falls fastbootdas Flashen fehlschlägt, brechen Sie den Vorgang ab und konsultieren Sie die Anleitung Ihres Modells. 🛑

### Die Seitenlast stoppte bei 47 %. Ist es kaputt?

Laut Wiki nicht unbedingt: Manchmal endet es bei 47 % mit „Erfolgreich“ und alles ist in Ordnung. Schau mal in der Konsole nach. 🤔

### Funktionieren manche Apps nicht mehr?

Ja: Apps, die die Geräteintegrität überprüfen (z. B. Banking-Apps), funktionieren nicht . 🏦

### Kann ich zurück?

Das Wiki erklärt nicht, wie man zum AYN-System zurückkehrt: Sie benötigen die offiziellen Images der Marke. Stellen Sie sicher, dass Sie diese vor der Installation haben.überprüfen

## 🔗 Nützliche Links

AYN-Konsolen im Wiki · Downloads · Google Apps · Update · Geräteintegrität

Viel Spaß beim Blinken! 🚀🎮

</details>

<details>
<summary>Italiano</summary>

# Guida: installare LineageOS sulle console AYN

Ciao 👋

Questa guida mostra, in pochi passaggi, come installare LineageOS su una console AYN : cosa serve, come eseguire il flashing del sistema e cosa evitare. 🚀

📅 Verificato il 29 dicembre 2026 sulla wiki ufficiale di LineageOS. I passaggi seguono le guide ufficiali e non sono stati ancora testati su un dispositivo.verifica

## 📋 Console AYN con LineageOS ufficiale

LineageOS offre build ufficiali per queste console AYN. Tocca la tua per visualizzare la versione corretta e la guida di installazione ufficiale:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portale di Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portale di Odino 3
🎮 Odino originale (M0)
🎮 Odino originale (M2)

💡 Le console Odin 2 e Thor utilizzano LineageOS 24.0 e richiedono Android 13 stock; le console Odin 3 utilizzano la versione 24.0 e richiedono Android 15. La console Odin originale utilizza la versione 22.2. 🚫 Thor Lite e Loki non sono supportati.

## 🧰 Prima di iniziare

- 💻 Un computer con adbe fastboot— come installare .

- 🔌 Un buon cavo USB e una console carica.

- 🎮 Verifica nella guida ufficiale che il modello e la versione di Android siano corretti.

- 💾 Copia i tuoi salvataggi e i tuoi file sul computer: l'installazione cancella tutto.

- 🧹 Rimuovi gli account Google dalla console.

- ⚙️ Abilita il debug USB nelle opzioni sviluppatore.

## 🛠️ Installazione in 7 passaggi

Sul portale di download di LineageOS , nella pagina della tua console, scarica il file ZIP del sistema recovery.imge i file boot.img, dtbo.img, vbmeta.imge vendor_boot.img. Mettili tutti nella stessa cartella e apri un terminale al suo interno.

- Spegni la console e accedi al bootloader premendo Volume Giù + Accensione . Verifica che il computer la riconosca:
fastboot devicesCopia

- Flash delle partizioni:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgCopia

- Riavvia in modalità bootloader :
fastboot reboot bootloaderCopia

- Flash Lineage Recovery :
fastboot flash recovery recovery.imgCopia

- Nel menu, scegli Ripristino (Opzioni di ciclo del volume, Conferma accensione). Dovrebbe apparire il logo di LineageOS. ✅

- Nella modalità di ripristino, scegli Ripristino dati di fabbrica → Formatta dati / Ripristino dati di fabbrica . 💥 Questa operazione cancella tutto!

- Seleziona Applica aggiornamento → Applica da ADB e invia il file ZIP (sostituisci con il nome del tuo file):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipCopia

Per concludere: riavvia il sistema ora . Il primo avvio può richiedere fino a 15 minuti. ⏳

🛟 Odin originale (M0/M2): i comandi sono diversi: dtbo.imgviene eseguito solo il flashing e il ripristino è boot.img. Segui la guida ufficiale del tuo modello.

## ⚠️ Avvisi

- 🛑 Se un passaggio fallisce, fermati; non continuare "per vedere se funziona".

- 💾 Esegui un backup prima di iniziare.

- 🧾 L'installazione è a vostro rischio e pericolo; LineageOS non è coperto da garanzia.

- 🔒 Le guide ufficiali non includono la procedura di sblocco del bootloader . Non tentare di bloccarlo nuovamente.

- 📦 Google Apps (facoltativo): installale prima del primo avvio.

... 
. -->

## ❓ Domande frequenti

### Devo sbloccare il bootloader?

No: le guide ufficiali per questi modelli non includono questo passaggio. Se fastbootnon si avvia, fermati e consulta la guida del tuo modello. 🛑

### Il caricamento laterale si è bloccato al 47%. È rotto?

Secondo la wiki, non necessariamente: a volte termina al 47% con successo e tutto va bene. Controlla la schermata della console. 🤔

### Alcune app smettono di funzionare?

Sì: le app che verificano l'integrità del dispositivo (come le app bancarie, ad esempio) non funzioneranno . 🏦

### Posso tornare indietro?

La wiki non spiega come tornare al sistema AYN: sono necessarie le immagini ufficiali del marchio. Assicurati di averle prima dell'installazione.verifica

## 🔗 Link utili

Console AYN sul wiki · Download · App Google · Aggiornamento · Integrità del dispositivo

Buon divertimento con il lampeggio! 🚀🎮

</details>

<details>
<summary>Nederlands</summary>

# Handleiding: LineageOS installeren op AYN-consoles

Hallo 👋

Deze handleiding laat in een paar stappen zien hoe je LineageOS op een AYN-console installeert : wat je nodig hebt, hoe je het systeem flasht en wat je moet vermijden. 🚀

📅 Gecontroleerd op 29 december 2026 op de officiële LineageOS-wiki. De stappen volgen de officiële handleidingen en zijn nog niet getest op een apparaat.verifiëren

## 📋 AYN-consoles met officieel LineageOS

LineageOS heeft officiële builds voor deze AYN-consoles. Tik op jouw console om de juiste versie en de officiële installatiehandleiding te bekijken:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2-portaal
🎮 Thor
🎮 Odin 3
🎮 Odin 3-portaal
🎮 Odin origineel (M0)
🎮 Odin origineel (M2)

💡 Odin 2-consoles en de Thor gebruiken LineageOS 24.0 en vereisen standaard Android 13; Odin 3-consoles gebruiken 24.0 en vereisen Android 15. De originele Odin gebruikt 22.2. 🚫 Thor Lite en Loki worden niet ondersteund.

## 🧰 Voordat je begint

- 💻 Een computer met adben fastboot— hoe installeer je dat ?

- 🔌 Een goede USB-kabel en een opgeladen console.

- 🎮 Controleer in de officiële handleiding of het model en de standaard Android-versie kloppen.

- 💾 Kopieer je opgeslagen bestanden naar de computer: tijdens de installatie wordt alles gewist.

- 🧹 Verwijder de Google-accounts uit de console.

- ⚙️ Schakel USB-debugging in via de ontwikkelaarsopties.

## 🛠️ Installatie in 7 stappen

Download op de LineageOS-downloadpagina , op de pagina van je console, het systeem-ZIP-bestand recovery.imgen de bestanden boot.img, dtbo.img, vbmeta.imgen vendor_boot.img. Plaats ze allemaal in dezelfde map en open daar een terminal.

- Schakel de console uit en open de bootloader met de volumeknop omlaag + aan/uit-knop . Controleer of de computer de console herkent.
fastboot devicesKopiëren

- De partities flashen:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopiëren

- Start de bootloader opnieuw op :
fastboot reboot bootloaderKopiëren

- Flash -afstammingsherstel :
fastboot flash recovery recovery.imgKopiëren

- Kies in het menu 'Herstel' (opties voor volumecycli, aan/uit-knop bevestigt). Het LineageOS-logo moet verschijnen. ✅

- In het herstelmenu kies je Fabrieksinstellingen herstellen → Gegevens formatteren / fabrieksinstellingen herstellen . 💥 Hiermee worden alle gegevens gewist!

- Kies Update toepassen → Toepassen via ADB en verstuur het ZIP-bestand (vervang door uw bestandsnaam):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopiëren

Om af te ronden: Start het systeem nu opnieuw op . De eerste opstart kan tot 15 minuten duren. ⏳

🛟 Originele Odin (M0/M2): de commando's verschillen — alleen dtbo.imgwordt geflasht en recovery is boot.img. Volg de officiële handleiding van uw model.

## ⚠️ Waarschuwingen

- 🛑 Als een stap mislukt, stop dan; ga niet verder "om te kijken of het werkt".

- 💾 Maak een back-up voordat je begint.

- 🧾 Installatie is geheel op eigen risico; LineageOS wordt geleverd zonder garantie.

- 🔒 De officiële handleidingen bevatten geen stap voor het ontgrendelen van de bootloader . Probeer deze niet opnieuw te vergrendelen.

- 📦 Google Apps (optioneel): installeer ze vóór de eerste opstart.

... 
. -->

## ❓ Veelgestelde vragen

### Moet ik de bootloader ontgrendelen?

Nee: de officiële handleidingen voor deze modellen bevatten die stap niet. Als fastboothet flitsen niet lukt, stop dan en raadpleeg de handleiding van uw model. 🛑

### De sideload is gestopt bij 47%. Is het systeem kapot?

Volgens de wiki is dat niet per se het geval: soms eindigt het bij 47% met 'Succes' en is alles in orde. Controleer het consolescherm. 🤔

### Werken sommige apps niet meer?

Ja: apps die de integriteit van het apparaat controleren (zoals bankapps) zullen niet werken . 🏦

### Kan ik teruggaan?

De wiki legt niet uit hoe je terug kunt keren naar het systeem van AYN: je hebt de officiële afbeeldingen van het merk nodig. Zorg ervoor dat je die hebt voordat je de installatie uitvoert.verifiëren

## 🔗 Nuttige links

AYN-consoles op de wiki · Downloads · Google Apps · Update · Apparaatintegriteit

Veel plezier met flitsen! 🚀🎮

</details>

<details>
<summary>Български</summary>

# Ръководство: инсталиране на LineageOS на AYN конзоли

Здравей 👋

Това ръководство показва, в няколко стъпки, как да инсталирате LineageOS на AYN конзола : от какво се нуждаете, как да флашнете системата и какво да избягвате. 🚀

📅 Проверено на 29 декември 2026 г. в официалната уики страница на LineageOS. Стъпките следват официалните ръководства и все още не са тествани на устройство.провери

## 📋 AYN конзоли с официална LineageOS

LineageOS има официални компилации за тези AYN конзоли. Докоснете вашата, за да видите правилната версия и официалното ръководство за инсталиране:

🎮 Один 2
🎮 Один 2 Мини
🎮 Портал на Один 2
🎮 Тор
🎮 Один 3
🎮 Портал на Один 3
🎮 Оригиналът на Один (M0)
🎮 Оригинал на Один (M2)

💡 Конзолите Odin 2 и Thor използват LineageOS 24.0 и изискват стандартен Android 13; конзолите Odin 3 използват 24.0 и изискват Android 15. Оригиналният Odin използва 22.2. 🚫 Thor Lite и Loki не се поддържат.

## 🧰 Преди да започнете

- 💻 Компютър с adbи fastboot— как да инсталирате .

- 🔌 Добър USB кабел и заредена конзола.

- 🎮 Проверете в официалното ръководство дали моделът и стандартната версия на Android са правилни.

- 💾 Копирайте вашите запазени файлове на компютъра: инсталацията изтрива всичко.

- 🧹 Премахнете акаунтите в Google от конзолата.

- ⚙️ Активирайте USB debugging в опциите за разработчици.

## 🛠️ Инсталиране в 7 стъпки

На портала за изтегляне на LineageOS , от страницата на вашата конзола, изтеглете системния ZIP архив recovery.imgи файловете boot.img, dtbo.imgи vbmeta.img. vendor_boot.imgПоставете ги всички в една и съща папка и отворете терминал там.

- Изключете конзолата и влезте в bootloader-а с Volume Down + Power . Проверете дали компютърът я вижда:
fastboot devicesКопиране

- Флашвайте дяловете:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgКопиране

- Рестартирайте от буутлоудъра :
fastboot reboot bootloaderКопиране

- Възстановяване на Flash Lineage :
fastboot flash recovery recovery.imgКопиране

- В менюто изберете Възстановяване (опции за цикли на звука, потвърждения за захранване). Трябва да се появи логото на LineageOS. ✅

- В режим на възстановяване изберете Фабрично нулиране → Форматиране на данни / фабрично нулиране . 💥 Това изтрива всичко!

- Изберете Приложи актуализация → Приложи от ADB и изпратете ZIP файла (заменете с името на файла си):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipКопиране

За да завършите: Рестартирайте системата сега . Първото зареждане може да отнеме до 15 минути. ⏳

🛟 Оригинален Odin (M0/M2): командите се различават — само dtbo.imgе флашнат, а възстановяването е boot.img. Следвайте официалното ръководство на вашия модел.

## ⚠️ Предупреждения

- 🛑 Ако някоя стъпка се провали, спрете; не продължавайте, „за да видите дали ще проработи“.

- 💾 Направете резервно копие, преди да започнете.

- 🧾 Инсталирате на свой собствен риск; LineageOS не е с гаранция.

- 🔒 Официалните ръководства нямат стъпка за отключване на буутлоудъра . Не се опитвайте да го заключвате отново.

- 📦 Google Apps (по избор): инсталирайте ги преди първото стартиране.

... 
. -->

## ❓ Често задавани въпроси

### Трябва ли да отключа буутлоудъра?

Не: официалните ръководства за тези модели не включват тази стъпка. Ако fastbootоткаже да мига, спрете и проверете ръководството на вашия модел. 🛑

### Страничното зареждане спря на 47%. Счупено ли е?

Според уикито, не е задължително: понякога завършва на 47% с Успех и всичко е наред. Проверете екрана на конзолата. 🤔

### Някои приложения спират ли да работят?

Да: приложенията, които проверяват целостта на устройството (например банкови приложения), няма да работят . 🏦

### Мога ли да се върна?

Уикито не обяснява как да се върнете към системата на AYN: имате нужда от официалните изображения на марката. Уверете се, че ги имате, преди да инсталирате.провери

## 🔗 Полезни връзки

AYN конзоли в уикито · Изтегляния · Google Apps · Актуализация · Цялостност на устройството

Приятно мигане! 🚀🎮

</details>

<details>
<summary>Čeština</summary>

# Průvodce: instalace LineageOS na konzole AYN

Ahoj 👋

Tato příručka v několika krocích ukazuje, jak nainstalovat LineageOS na konzoli AYN : co potřebujete, jak systém flashovat a čemu se vyhnout. 🚀

📅 Zkontrolováno 29. prosince 2026 na oficiální wiki LineageOS. Postup se řídí oficiálními návody a zatím nebyl testován na žádném zařízení.ověřit

## 📋 Konzole AYN s oficiálním LineageOS

LineageOS má oficiální sestavení pro tyto konzole AYN. Klepnutím na tu svou zobrazíte správnou verzi a oficiálního instalačního průvodce:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portál Odina 2
🎮 Thor
🎮 Odin 3
🎮 Portál Odina 3
🎮 Originál Odina (M0)
🎮 Originál Odina (M2)

💡 Konzole Odin 2 a Thor používají LineageOS 24.0 a vyžadují standardní Android 13; konzole Odin 3 používají 24.0 a vyžadují Android 15. Původní Odin používá 22.2. 🚫 Thor Lite a Loki nejsou podporovány.

## 🧰 Než začnete

- 💻 Počítač s adba fastboot— jak nainstalovat .

- 🔌 Dobrý USB kabel a nabitá konzole.

- 🎮 Zkontrolujte v oficiálním průvodci, zda je model a standardní verze Androidu správná.

- 💾 Zkopírujte uložené soubory do počítače: instalace vše smaže.

- 🧹 Odeberte účty Google z konzole.

- ⚙️ Povolte ladění USB v možnostech pro vývojáře.

## 🛠️ Instalace v 7 krocích

Na portálu pro stahování LineageOS , na stránce vaší konzole, si stáhněte systémový ZIP archiv recovery.imga soubory boot.img, dtbo.imga vbmeta.img. vendor_boot.imgVložte je všechny do stejné složky a tam otevřete terminál.

- Vypněte konzoli a spusťte bootloader stisknutím kláves Volume Down + Power . Zkontrolujte, zda ji počítač vidí:
fastboot devicesKopie

- Flashování oddílů:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopie

- Restartujte do bootloaderu :
fastboot reboot bootloaderKopie

- Obnova linie Flash :
fastboot flash recovery recovery.imgKopie

- V nabídce vyberte Obnovení (možnosti cyklování svazku, potvrzení napájení). Musí se zobrazit logo LineageOS. ✅

- V režimu zotavení vyberte Obnovení továrního nastavení → Formátování dat / obnovení továrního nastavení . 💥 Tím se vše smaže!

- Vyberte Použít aktualizaci → Použít z ADB a odešlete ZIP soubor (nahraďte názvem souboru):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopie

Dokončit: Restartujte systém . První spuštění může trvat až 15 minut. ⏳

🛟 Původní Odin (M0/M2): příkazy se liší – pouze dtbo.imgje flashován a je recovery boot.img. Řiďte se oficiálním návodem k vašemu modelu.

## ⚠️ Varování

- 🛑 Pokud se nějaký krok nezdaří, zastavte se; nepokračujte „abyste zjistili, jestli to funguje“.

- 💾 Než začnete, udělejte si zálohu.

- 🧾 Instalaci provádíte na vlastní nebezpečí; LineageOS se neposkytuje bez záruky.

- 🔒 Oficiální návody neobsahují krok pro odemčení bootloaderu . Nepokoušejte se ho znovu zamknout.

- 📦 Aplikace Google (volitelné): nainstalujte je před prvním spuštěním.

... 
. -->

## ❓ Často kladené otázky

### Musím odemknout bootloader?

Ne: oficiální návody k těmto modelům tento krok neobsahují. Pokud fastbootblikání odmítá, zastavte jej a podívejte se do návodu k vašemu modelu. 🛑

### Boční zatížení se zastavilo na 47 %. Je to rozbité?

Podle wiki ne nutně: někdy to skončí na 47 % s hlášením Success (Úspěch) a vše je v pořádku. Zkontrolujte obrazovku konzole. 🤔

### Přestávají některé aplikace fungovat?

Ano: aplikace, které kontrolují integritu zařízení (například bankovní aplikace), nebudou fungovat . 🏦

### Můžu se vrátit?

Wiki nevysvětluje, jak se vrátit do systému AYN: potřebujete oficiální obrázky značky. Před instalací se ujistěte, že je máte.ověřit

## 🔗 Užitečné odkazy

Konzole AYN na wiki · Soubory ke stažení · Aplikace Google · Aktualizace · Integrita zařízení

Veselé blikání! 🚀🎮

</details>

<details>
<summary>Dansk</summary>

# Guide: installer LineageOS på AYN-konsoller

Hej 👋

Denne guide viser, i et par trin, hvordan man installerer LineageOS på en AYN-konsol : hvad du har brug for, hvordan du flasher systemet, og hvad du skal undgå. 🚀

📅 Tjekket den 29. december 2026 på den officielle LineageOS-wiki. Trinene følger de officielle vejledninger og er endnu ikke blevet testet på en enhed.verificere

## 📋 AYN-konsoller med officiel LineageOS

LineageOS har officielle builds til disse AYN-konsoller. Tryk på din for at se den rigtige version og den officielle installationsvejledning:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 Portal
🎮 Thor
🎮 Odin 3
🎮 Odin 3 Portal
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Odin 2-konsoller og Thor bruger LineageOS 24.0 og kræver standard Android 13; Odin 3-konsoller bruger 24.0 og kræver Android 15. Den originale Odin bruger 22.2. 🚫 Thor Lite og Loki understøttes ikke.

## 🧰 Før du starter

- 💻 En computer med adbog fastboot— hvordan man installerer .

- 🔌 Et godt USB-kabel og en opladet konsol.

- 🎮 Tjek i den officielle guide, at modellen og standard Android-versionen er korrekte.

- 💾 Kopier dine gemte filer og videoer til computeren: installationen sletter alt.

- 🧹 Fjern Google-kontiene fra konsollen.

- ⚙️ Aktivér USB-fejlfinding i udviklerindstillinger.

## 🛠️ Installer i 7 trin

På LineageOS downloadportal , på din konsols side, skal du downloade system-ZIP'en recovery.imgog filerne boot.img, dtbo.imgog vbmeta.img. vendor_boot.imgPlacer dem alle i den samme mappe, og åbn en terminal der.

- Sluk konsollen, og åbn bootloaderen med Lydstyrke ned + Tænd/sluk . Kontroller, at computeren ser det:
fastboot devicesKopi

- Flash partitionerne:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopi

- Genstart bootloaderen :
fastboot reboot bootloaderKopi

- Gendannelse af Flash -afstamning :
fastboot flash recovery recovery.imgKopi

- I menuen skal du vælge Gendannelse (indstillinger for lydstyrkecyklusser, bekræftelse af strømafbrydelse). LineageOS-logoet skal vises. ✅

- I gendannelsestilstand skal du vælge Fabriksnulstilling → Formater data / Fabriksnulstilling . 💥 Dette sletter alt!

- Vælg Anvend opdatering → Anvend fra ADB og send ZIP-filen (erstat med dit filnavn):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopi

For at afslutte: Genstart systemet nu . Den første opstart kan tage op til 15 minutter. ⏳

🛟 Original Odin (M0/M2): kommandoerne er forskellige — kun dtbo.imger flashet, og gendannelse er boot.img. Følg din models officielle vejledning.

## ⚠️ Advarsler

- 🛑 Hvis et trin mislykkes, så stop; fortsæt ikke "for at se, om det virker".

- 💾 Lav en sikkerhedskopi, før du starter.

- 🧾 Du installerer på egen risiko; LineageOS leveres uden garanti.

- 🔒 De officielle guider har ingen trin til oplåsning af bootloader . Forsøg ikke at låse den igen.

- 📦 Google Apps (valgfrit): installer dem før første opstart.

... 
. -->

## ❓ Ofte stillede spørgsmål

### Skal jeg låse bootloaderen op?

Nej: De officielle guider til disse modeller inkluderer ikke dette trin. Hvis fastbootden nægter at blinke, skal du stoppe og tjekke din models guide. 🛑

### Sidebelastningen stoppede ved 47%. Er den i stykker?

Ifølge wikien ikke nødvendigvis: nogle gange ender det på 47% med succes , og alt er fint. Tjek konsolskærmen. 🤔

### Holder nogle apps op med at virke?

Ja: Apps, der kontrollerer enhedens integritet (f.eks. bankapps), fungerer ikke . 🏦

### Kan jeg gå tilbage?

Wikien forklarer ikke, hvordan man vender tilbage til AYNs system: du skal bruge brandets officielle billeder. Sørg for at du har dem, før du installerer.verificere

## 🔗 Nyttige links

AYN-konsoller på wikien · Downloads · Google Apps · Opdatering · Enhedsintegritet

God fornøjelse med at blinke! 🚀🎮

</details>

<details>
<summary>Eesti</summary>

# Juhend: LineageOS-i installimine AYN-i konsoolidele

Tere 👋

See juhend näitab mõne sammuga, kuidas installida LineageOS AYN-i konsoolile : mida vajate, kuidas süsteemi flashida ja mida vältida. 🚀

📅 Kontrollitud 29. detsembril 2026 ametlikus LineageOS-i wikis. Sammud järgivad ametlikke juhiseid ja neid pole veel seadmes testitud.kontrollima

## 📋 AYN konsoolid ametliku LineageOS-iga

LineageOS-il on nende AYN konsoolide jaoks ametlikud versioonid. Puuduta oma versiooni, et näha õiget versiooni ja ametlikku installijuhendit:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 portaal
🎮 Thor
🎮 Odin 3
🎮 Odin 3 portaal
🎮 Odini originaal (M0)
🎮 Odin originaal (M2)

💡 Odin 2 konsoolid ja Thor kasutavad LineageOS 24.0 ja vajavad Android 13; Odin 3 konsoolid kasutavad Android 24.0 ja vajavad Android 15. Algne Odin kasutab 22.2. 🚫 Thor Lite ja Loki ei ole toetatud.

## 🧰 Enne alustamist

- 💻 Arvuti, millel on adbja fastboot— kuidas installida .

- 🔌 Hea USB-kaabel ja laetud konsool.

- 🎮 Kontrolli ametlikust juhendist, et mudel ja Androidi originaalversioon oleksid õiged.

- 💾 Kopeeri oma salvestused ja failid arvutisse: installimine kustutab kõik.

- 🧹 Eemalda Google'i kontod konsoolist.

- ⚙️ Luba USB silumine arendaja valikutes.

## 🛠️ Paigaldamine 7 sammuga

LineageOS-i allalaadimisportaalis , oma konsooli lehel laadige alla süsteemi ZIP-fail recovery.imgja failid boot.img, dtbo.img, vbmeta.imgja vendor_boot.img. Pange need kõik samasse kausta ja avage seal terminal.

- Lülitage konsool välja ja avage alglaadur helitugevuse vähendamise ja toitenuppudega . Kontrollige, kas arvuti seda näeb:
fastboot devicesKopeeri

- Partitsioonide välgatamine:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopeeri

- Taaskäivitage alglaadurisse :
fastboot reboot bootloaderKopeeri

- Flashi sugupuu taastamine :
fastboot flash recovery recovery.imgKopeeri

- Valige menüüst Recovery (helitugevuse tsüklite valikud, toitenupp kinnitab). Ilmuma peab LineageOS logo. ✅

- Taastestamisel vali Tehase lähtestamine → Andmete vormindamine / tehase lähtestamine . 💥 See kustutab kõik!

- Vali „Rakenda värskendus“ → „Rakenda ADB-st“ ja saada ZIP-fail ära (asenda oma failinimega):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopeeri

Lõpetamiseks: taaskäivitage süsteem kohe . Esimene käivitamine võib võtta kuni 15 minutit. ⏳

🛟 Algne Odin (M0/M2): käsud erinevad – ainult dtbo.imgvälgatatakse ja taastamine toimub boot.img. Järgige oma mudeli ametlikku juhendit.

## ⚠️ Hoiatused

- 🛑 Kui samm ebaõnnestub, peatu; ära jätka, et "vaadata, kas see toimib".

- 💾 Enne alustamist tehke varukoopia.

- 🧾 Paigaldate omal vastutusel; LineageOS-ile garantiid ei anta.

- 🔒 Ametlikes juhendites pole alglaaduri avamise sammu. Ärge proovige seda uuesti lukustada.

- 📦 Google'i rakendused (valikuline): installige need enne esimest käivitamist.

... 
. -->

## ❓ Korduma kippuvad küsimused

### Kas ma pean alglaaduri avama?

Ei: nende mudelite ametlikes juhendites seda sammu ei ole. Kui fastbootvilkumine keeldub, siis peatu ja kontrolli oma mudeli juhendit. 🛑

### Külglaadimine peatus 47% juures. Kas see on katki?

Viki järgi mitte tingimata: mõnikord lõpeb see 47% juures Eduga ja kõik on korras. Vaata konsooli ekraani. 🤔

### Kas mõned rakendused lakkavad töötamast?

Jah: rakendused, mis kontrollivad seadme terviklikkust (näiteks pangarakendused), ei tööta . 🏦

### Kas ma võin tagasi minna?

Viki ei selgita, kuidas AYN-i süsteemi naasta: teil on vaja brändi ametlikke pilte. Enne installimist veenduge, et teil need olemas on.kontrollima

## 🔗 Kasulikud lingid

AYN konsoolid vikis · Allalaadimised · Google'i rakendused · Värskendus · Seadme terviklikkus

Head vilkumist! 🚀🎮

</details>

<details>
<summary>Ελληνικά</summary>

# Οδηγός: εγκατάσταση του LineageOS σε κονσόλες AYN

Γεια σου 👋

Αυτός ο οδηγός δείχνει, σε λίγα βήματα, πώς να εγκαταστήσετε το LineageOS σε μια κονσόλα AYN : τι χρειάζεστε, πώς να κάνετε αναβάθμιση στο σύστημα και τι να αποφύγετε. 🚀

📅 Ελέγχθηκε στις 29 Δεκεμβρίου 2026 στο επίσημο wiki του LineageOS. Τα βήματα ακολουθούν τους επίσημους οδηγούς και δεν έχουν δοκιμαστεί ακόμη σε κάποια συσκευή.επαληθεύω

## 📋 Κονσόλες AYN με το επίσημο LineageOS

Το LineageOS διαθέτει επίσημες εκδόσεις για αυτές τις κονσόλες AYN. Πατήστε τη δική σας για να δείτε τη σωστή έκδοση και τον επίσημο οδηγό εγκατάστασης:

🎮 Όντιν 2
🎮 Odin 2 Mini
🎮 Πύλη Odin 2
🎮 Θορ
🎮 Όντιν 3
🎮 Πύλη Odin 3
🎮 Πρωτότυπο Odin (M0)
🎮 Πρωτότυπο Odin (M2)

💡 Οι κονσόλες Odin 2 και το Thor χρησιμοποιούν LineageOS 24.0 και απαιτούν το stock Android 13. Οι κονσόλες Odin 3 χρησιμοποιούν την έκδοση 24.0 και απαιτούν Android 15. Το αρχικό Odin χρησιμοποιεί την έκδοση 22.2. 🚫 Τα Thor Lite και Loki δεν υποστηρίζονται.

## 🧰 Πριν ξεκινήσετε

- 💻 Ένας υπολογιστής με adbκαι fastboot— πώς να εγκαταστήσετε το .

- 🔌 Ένα καλό καλώδιο USB και μια φορτισμένη κονσόλα.

- 🎮 Ελέγξτε στον επίσημο οδηγό ότι το μοντέλο και η εργοστασιακή έκδοση Android είναι σωστά.

- 💾 Αντιγράψτε τα αποθηκευμένα και τα αρχεία σας στον υπολογιστή: η εγκατάσταση διαγράφει τα πάντα.

- 🧹 Αφαιρέστε τους λογαριασμούς Google από την κονσόλα.

- ⚙️ Ενεργοποιήστε τον εντοπισμό σφαλμάτων USB στις επιλογές προγραμματιστή.

## 🛠️ Εγκατάσταση σε 7 βήματα

Στην πύλη λήψεων του LineageOS , στη σελίδα της κονσόλας σας, κατεβάστε το ZIP του συστήματος recovery.imgκαι τα αρχεία boot.img, dtbo.img, vbmeta.imgκαι vendor_boot.img. Τοποθετήστε τα όλα στον ίδιο φάκελο και ανοίξτε ένα τερματικό εκεί.

- Απενεργοποιήστε την κονσόλα και μπείτε στο bootloader πατώντας Volume Down + Power . Ελέγξτε ότι ο υπολογιστής το βλέπει:
fastboot devicesΑντίγραφο

- Αναβάθμιση των κατατμήσεων:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgΑντίγραφο

- Επανεκκίνηση στον bootloader :
fastboot reboot bootloaderΑντίγραφο

- Ανάκτηση Flash Lineage :
fastboot flash recovery recovery.imgΑντίγραφο

- Στο μενού, επιλέξτε Recovery (Επιλογές κύκλων έντασης, Επιβεβαιώσεις τροφοδοσίας). Πρέπει να εμφανιστεί το λογότυπο LineageOS. ✅

- Στην ανάκτηση, επιλέξτε Επαναφορά εργοστασιακών ρυθμίσεων → Μορφοποίηση δεδομένων / επαναφορά εργοστασιακών ρυθμίσεων . 💥 Αυτό διαγράφει τα πάντα!

- Επιλέξτε Εφαρμογή ενημέρωσης → Εφαρμογή από ADB και στείλτε τον ZIP (αντικαταστήστε με το όνομα του αρχείου σας):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipΑντίγραφο

Για να ολοκληρώσετε: Επανεκκινήστε το σύστημα τώρα . Η πρώτη εκκίνηση μπορεί να διαρκέσει έως και 15 λεπτά. ⏳

🛟 Πρωτότυπο Odin (M0/M2): οι εντολές διαφέρουν — μόνο dtbo.imgαναβοσβήνει και η ανάκτηση είναι boot.img. Ακολουθήστε τον επίσημο οδηγό του μοντέλου σας.

## ⚠️ Προειδοποιήσεις

- 🛑 Αν ένα βήμα αποτύχει, σταματήστε. Μην συνεχίζετε «για να δείτε αν λειτουργεί».

- 💾 Κάντε ένα αντίγραφο ασφαλείας πριν ξεκινήσετε.

- 🧾 Εγκαθιστάτε με δική σας ευθύνη. Το LineageOS δεν παρέχεται με εγγύηση.

- 🔒 Οι επίσημοι οδηγοί δεν έχουν βήμα ξεκλειδώματος μέσω bootloader . Μην προσπαθήσετε να το κλειδώσετε ξανά.

- 📦 Εφαρμογές Google (προαιρετικά): εγκαταστήστε τις πριν από την πρώτη εκκίνηση.

... 
. -->

## ❓ Συχνές ερωτήσεις

### Χρειάζεται να ξεκλειδώσω το bootloader;

Όχι: οι επίσημοι οδηγοί για αυτά τα μοντέλα δεν περιλαμβάνουν αυτό το βήμα. Εάν fastbootαρνείται να αναβοσβήσει, σταματήστε και ελέγξτε τον οδηγό του μοντέλου σας. 🛑

### Το πλευρικό φορτίο σταμάτησε στο 47%. Είναι σπασμένο;

Σύμφωνα με το wiki, όχι απαραίτητα: μερικές φορές τελειώνει στο 47% με επιτυχία και όλα είναι καλά. Ελέγξτε την οθόνη της κονσόλας. 🤔

### Σταματούν να λειτουργούν κάποιες εφαρμογές;

Ναι: οι εφαρμογές που ελέγχουν την ακεραιότητα της συσκευής (για παράδειγμα, οι εφαρμογές τραπεζικών συναλλαγών) δεν θα λειτουργούν . 🏦

### Μπορώ να επιστρέψω;

Το wiki δεν εξηγεί πώς να επιστρέψετε στο σύστημα της AYN: χρειάζεστε τις επίσημες εικόνες της μάρκας. Βεβαιωθείτε ότι τις έχετε πριν από την εγκατάσταση.επαληθεύω

## 🔗 Χρήσιμοι σύνδεσμοι

Κονσόλες AYN στο wiki · Λήψεις · Εφαρμογές Google · Ενημέρωση · Ακεραιότητα συσκευής

Καλό φλας! 🚀🎮

</details>

<details>
<summary>Hrvatski</summary>

# Vodič: instaliranje LineageOS-a na AYN konzole

Pozdrav 👋

Ovaj vodič u nekoliko koraka pokazuje kako instalirati LineageOS na AYN konzolu : što vam je potrebno, kako flashati sustav i što izbjegavati. 🚀

📅 Provjereno 29. prosinca 2026. na službenoj LineageOS wiki stranici. Koraci slijede službene vodiče i još nisu testirani na uređaju.provjeriti

## 📋 AYN konzole sa službenim LineageOS-om

LineageOS ima službene verzije za ove AYN konzole. Dodirnite svoju da biste vidjeli pravu verziju i službeni vodič za instalaciju:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portal Odina 2
🎮 Thor
🎮 Odin 3
🎮 Portal Odina 3
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Konzole Odin 2 i Thor koriste LineageOS 24.0 i zahtijevaju standardni Android 13; konzole Odin 3 koriste 24.0 i zahtijevaju Android 15. Izvorni Odin koristi 22.2. 🚫 Thor Lite i Loki nisu podržani.

## 🧰 Prije nego što počnete

- 💻 Računalo s adbi fastboot— kako instalirati .

- 🔌 Dobar USB kabel i napunjena konzola.

- 🎮 Provjerite u službenom vodiču jesu li model i standardna verzija Androida ispravni.

- 💾 Kopirajte spremljene datoteke na računalo: instalacija briše sve.

- 🧹 Uklonite Google račune iz konzole.

- ⚙️ Omogućite USB ispravljanje pogrešaka u opcijama za razvojne programere.

## 🛠️ Instalirajte u 7 koraka

Na portalu za preuzimanje LineageOS-a , na stranici vaše konzole, preuzmite ZIP datoteku sustava recovery.imgi datoteke boot.img, dtbo.imgi vbmeta.img. vendor_boot.imgStavite ih sve u istu mapu i tamo otvorite terminal.

- Isključite konzolu i uđite u bootloader pomoću tipki za smanjivanje glasnoće + uključivanje/isključivanje . Provjerite vidi li je računalo:
fastboot devicesKopirati

- Fleširanje particija:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopirati

- Ponovno pokrenite bootloader :
fastboot reboot bootloaderKopirati

- Oporavak loze u Flashu :
fastboot flash recovery recovery.imgKopirati

- U izborniku odaberite Oporavak (opcije ciklusa glasnoće, potvrda napajanja). Mora se pojaviti logotip LineageOS-a. ✅

- U oporavku odaberite Vraćanje na tvorničke postavke → Formatiranje podataka / vraćanje na tvorničke postavke . 💥 Ovo briše sve!

- Odaberite Primijeni ažuriranje → Primijeni iz ADB-a i pošaljite ZIP datoteku (zamijenite nazivom svoje datoteke):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopirati

Za kraj: Ponovno pokrenite sustav sada . Prvo pokretanje može trajati do 15 minuta. ⏳

🛟 Izvorni Odin (M0/M2): naredbe se razlikuju — samo dtbo.imgje flešovan, a oporavak je boot.img. Slijedite službeni vodič za svoj model.

## ⚠️ Upozorenja

- 🛑 Ako korak ne uspije, stanite; nemojte nastaviti "da vidite hoće li uspjeti".

- 💾 Napravite sigurnosnu kopiju prije nego što počnete.

- 🧾 Instalirate na vlastitu odgovornost; LineageOS dolazi bez jamstva.

- 🔒 Službeni vodiči nemaju korak za otključavanje bootloadera . Nemojte ga pokušavati ponovno zaključati.

- 📦 Google aplikacije (nije obavezno): instalirajte ih prije prvog pokretanja.

... 
. -->

## ❓ Često postavljana pitanja

### Trebam li otključati bootloader?

Ne: službeni vodiči za ove modele ne uključuju taj korak. Ako fastbootodbija bljeskati, zaustavite se i provjerite vodič za svoj model. 🛑

### Bočno opterećenje se zaustavilo na 47%. Je li pokvareno?

Prema wikiju, ne nužno: ponekad završi na 47% s Uspjehom i sve je u redu. Provjerite zaslon konzole. 🤔

### Prestaju li neke aplikacije raditi?

Da: aplikacije koje provjeravaju integritet uređaja (npr. bankarske aplikacije) neće raditi . 🏦

### Mogu li se vratiti?

Wiki ne objašnjava kako se vratiti na AYN-ov sustav: potrebne su vam službene slike brenda. Prije instalacije provjerite imate li ih.provjeriti

## 🔗 Korisne poveznice

AYN konzole na wikiju · Preuzimanja · Google aplikacije · Ažuriranje · Integritet uređaja

Sretno bljeskanje! 🚀🎮

</details>

<details>
<summary>Gaeilge</summary>

# Treoir: suiteáil LineageOS ar chonsóil AYN

Haigh 👋

Taispeánann an treoir seo, i gcúpla céim, conas LineageOS a shuiteáil ar chonsól AYN : cad atá uait, conas an córas a splancadh agus cad ba cheart a sheachaint. 🚀

📅 Seiceáilte ar an 29 Nollaig 2026 ar an vicí oifigiúil LineageOS. Leanann na céimeanna na treoracha oifigiúla agus níor tástáladh iad ar ghléas go fóill.fíoraigh

## 📋 Consóil AYN le LineageOS oifigiúil

Tá leaganacha oifigiúla ag LineageOS do na consóil AYN seo. Tapáil do cheann féin chun an leagan ceart agus an treoir suiteála oifigiúil a fheiceáil:

🎮 Ódín 2
🎮 Odin 2 Mini
🎮 Tairseach Odin 2
🎮 Tór
🎮 Ódín 3
🎮 Tairseach Odin 3
🎮 Odin bunaidh (M0)
🎮 Odin bunaidh (M2)

💡 Úsáideann consóil Odin 2 agus Thor LineageOS 24.0 agus teastaíonn Android 13 stoic uathu; úsáideann consóil Odin 3 24.0 agus teastaíonn Android 15 uathu. Úsáideann an Odin bunaidh 22.2. 🚫 Ní thacaítear le Thor Lite ná Loki.

## 🧰 Sula dtosaíonn tú

- 💻 Ríomhaire le adbagus fastboot— conas a shuiteáil .

- 🔌 Cábla USB maith agus consól luchtaithe.

- 🎮 Seiceáil sa treoir oifigiúil go bhfuil an tsamhail agus an leagan stoic Android ceart.

- 💾 Cóipeáil do shábháil agus do chomhaid chuig an ríomhaire: scriosann an suiteáil gach rud.

- 🧹 Bain na cuntais Google den chonsól.

- ⚙️ Cumasaigh dífhabhtú USB i roghanna forbróra.

## 🛠️ Suiteáil i 7 gcéim

Ar thairseach íoslódála LineageOS , ar leathanach do chonsóil, íoslódáil an comhad ZIP córais, recovery.imgagus na comhaid boot.img, dtbo.img, vbmeta.imgagus vendor_boot.img. Cuir iad go léir san fhillteán céanna agus oscail críochfort ann.

- Múch an consól agus téigh isteach sa luchtóir tosaithe le Imleabhar Síos + Cumhacht . Seiceáil go bhfeiceann an ríomhaire é:
fastboot devicesCóipeáil

- Splanc na críochdheighiltí:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgCóipeáil

- Atosaigh chuig an luchtóir tosaithe :
fastboot reboot bootloaderCóipeáil

- Aisghabháil Sliocht Flash :
fastboot flash recovery recovery.imgCóipeáil

- Sa roghchlár, roghnaigh Aisghabháil (roghanna timthriallta toirte, dearbhaíonn Power). Caithfidh lógó LineageOS a bheith le feiceáil. ✅

- Sa téarnamh, roghnaigh Athshocrú Monarcha → Formáidigh sonraí / athshocrú monarchan . 💥 Scriosann sé seo gach rud!

- Roghnaigh Cuir Nuashonrú i bhFeidhm → Cuir i bhFeidhm ó ADB agus seol an comhad ZIP (cuir d’ainm comhaid ina áit):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipCóipeáil

Chun críochnú: Atosaigh an córas anois . Féadfaidh an chéad tosaithe suas le 15 nóiméad a thógáil. ⏳

🛟 Odin Bunaidh (M0/M2): tá na horduithe difriúil — dtbo.imgníl ann ach splancscán, agus is é an téarnamh atá i gceist boot.img. Lean treoir oifigiúil do mhúnla.

## ⚠️ Rabhaidh

- 🛑 Má theipeann ar chéim, stad; ná lean ar aghaidh "le feiceáil an n-oibríonn sé".

- 💾 Déan cúltaca sula dtosaíonn tú.

- 🧾 Is ar do phriacal féin a shuiteálann tú é; níl aon bharántas ar LineageOS.

- 🔒 Níl aon chéim dhíghlasála tosaitheora sna treoracha oifigiúla . Ná déan iarracht é a ghlasáil arís.

- 📦 Aipeanna Google (roghnach): suiteáil iad roimh an gcéad tosaithe.

... 
. -->

## ❓ Ceisteanna Coitianta

### An gá dom an tosaitheoir a dhíghlasáil?

Níl: níl an chéim sin san áireamh sna treoracha oifigiúla do na samhlacha seo. Mura fastbootn-éiríonn leis an splancadh, stop agus seiceáil treoir do mhúnla. ​​🛑

### Stop an t-ualach taobh ag 47%. An bhfuil sé briste?

De réir an vicí, ní gá: uaireanta críochnaíonn sé ag 47% le Rath agus bíonn gach rud go breá. Seiceáil an scáileán consól. 🤔

### An stopann roinnt aipeanna ag obair?

Sea: ní oibreoidh aipeanna a sheiceálann sláine gléasanna (aipeanna baincéireachta, mar shampla) . 🏦

### An féidir liom dul ar ais?

Ní mhíníonn an vicí conas filleadh ar chóras AYN: teastaíonn íomhánna oifigiúla an bhranda uait. Déan cinnte go bhfuil siad agat sula ndéanann tú iad a shuiteáil.fíoraigh

## 🔗 Naisc úsáideacha

Consóil AYN ar an vicí · Íoslódálacha · Aipeanna Google · Nuashonrú · Sláine na ngléasanna

Go n-éirí leat! 🚀🎮

</details>

<details>
<summary>Latviešu</summary>

# Rokasgrāmata: LineageOS instalēšana AYN konsolēs

Sveiki 👋

Šajā rokasgrāmatā dažos soļos ir parādīts, kā instalēt LineageOS AYN konsolē : kas jums nepieciešams, kā veikt sistēmas atjaunināšanu un no kā izvairīties. 🚀

📅 Pārbaudīts 2026. gada 29. decembrī oficiālajā LineageOS wiki lapā. Darbības atbilst oficiālajām rokasgrāmatām un vēl nav pārbaudītas ierīcē.pārbaudīt

## 📋 AYN konsoles ar oficiālo LineageOS

LineageOS ir oficiālas versijas šīm AYN konsolēm. Pieskarieties savējai, lai redzētu pareizo versiju un oficiālo instalēšanas rokasgrāmatu:

🎮 Odins 2
🎮 Odin 2 Mini
🎮 Odin 2 portāls
🎮 Tors
🎮 Odins 3
🎮 Odin 3 portāls
🎮 Odina oriģināls (M0)
🎮 Odina oriģināls (M2)

💡 Odin 2 konsoles un Thor izmanto LineageOS 24.0 un tām nepieciešama standarta Android 13 versija; Odin 3 konsoles izmanto 24.0 un tām nepieciešama Android 15 versija. Oriģinālajā Odin konsolē tiek izmantota 22.2 versija. 🚫 Thor Lite un Loki netiek atbalstīti.

## 🧰 Pirms sākat

- 💻 Dators ar adbun fastboot— kā instalēt .

- 🔌 Labs USB kabelis un uzlādēta konsole.

- 🎮 Pārbaudiet oficiālajā rokasgrāmatā, vai modelis un Android standarta versija ir pareiza.

- 💾 Kopējiet saglabātos failus un failus datorā: instalēšana izdzēš visu.

- 🧹 Noņemiet Google kontus no konsoles.

- ⚙️ Izstrādātāja opcijās iespējojiet USB atkļūdošanu .

## 🛠️ Instalēšana 7 soļos

LineageOS lejupielādes portālā , savas konsoles lapā, lejupielādējiet sistēmas ZIP failu recovery.imgun failus boot.img, dtbo.img, vbmeta.imgun vendor_boot.img. Ievietojiet tos visus vienā mapē un atveriet termināli.

- Izslēdziet konsoli un atveriet sāknēšanas ielādētāju , nospiežot skaļuma samazināšanas un ieslēgšanas taustiņus . Pārbaudiet, vai dators to redz:
fastboot devicesKopēt

- Pārveidot nodalījumus par zibatmiņu:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopēt

- Pārstartējiet sāknēšanas ielādētāju :
fastboot reboot bootloaderKopēt

- Zibspuldzes līnijas atgūšana :
fastboot flash recovery recovery.imgKopēt

- Izvēlnē izvēlieties Atkopšana (skaļuma cikla opcijas, barošanas apstiprinājums). Jāparādās LineageOS logotipam. ✅

- Atkopšanas režīmā izvēlieties Rūpnīcas atiestatīšana → Formatēt datus / rūpnīcas atiestatīšana . 💥 Tas izdzēsīs visu!

- Izvēlieties Lietot atjauninājumu → Lietot no ADB un nosūtiet ZIP failu (aizstājiet ar sava faila nosaukumu):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopēt

Lai pabeigtu: Pārstartējiet sistēmu tūlīt . Pirmā palaišana var ilgt līdz 15 minūtēm. ⏳

🛟 Oriģinālais Odin (M0/M2): komandas atšķiras — dtbo.imgtiek pārprogrammēta tikai programma, un atkopšana notiek boot.img. Izpildiet sava modeļa oficiālo rokasgrāmatu.

## ⚠️ Brīdinājumi

- 🛑 Ja kāds solis neizdodas, apstājieties; neturpiniet, "lai redzētu, vai tas darbojas".

- 💾 Pirms sākat, izveidojiet dublējumu.

- 🧾 Jūs instalējat uz savu atbildību; LineageOS netiek nodrošināta garantija.

- 🔒 Oficiālajās rokasgrāmatās nav sāknēšanas ielādētāja atbloķēšanas soļa. Nemēģiniet to bloķēt vēlreiz.

- 📦 Google lietotnes (pēc izvēles): instalējiet tās pirms pirmās palaišanas.

... 
. -->

## ❓ Bieži uzdotie jautājumi

### Vai man ir jāatbloķē sāknēšanas ielādētājs?

Nē: šo modeļu oficiālajās rokasgrāmatās šī darbība nav iekļauta. Ja fastbootmirgošana nenotiek, apstājieties un pārbaudiet sava modeļa rokasgrāmatu. 🛑

### Sānu ielāde apstājās pie 47%. Vai tā ir salūzusi?

Saskaņā ar wiki, ne obligāti: dažreiz tas beidzas pie 47% ar Success (veiksmīgi) , un viss ir kārtībā. Pārbaudiet konsoles ekrānu. 🤔

### Vai dažas lietotnes pārstāj darboties?

Jā: lietotnes, kas pārbauda ierīces integritāti (piemēram, banku lietotnes), nedarbosies . 🏦

### Vai es varu atgriezties?

Vikipēdijā nav paskaidrots, kā atgriezties AYN sistēmā: jums ir nepieciešami zīmola oficiālie attēli. Pirms instalēšanas pārliecinieties, vai tie jums ir pieejami.pārbaudīt

## 🔗 Noderīgas saites

AYN konsoles vikipēdijā · Lejupielādes · Google lietotnes · Atjauninājums · Ierīces integritāte

Lai jauka mirkšķināšana! 🚀🎮

</details>

<details>
<summary>Lietuvių</summary>

# Vadovas: „LineageOS“ diegimas AYN konsolėse

Sveiki 👋

Šiame vadove keliais žingsniais parodyta, kaip įdiegti „LineageOS“ AYN konsolėje : ko jums reikia, kaip atlikti sistemos atnaujinimą ir ko vengti. 🚀

📅 Patikrinta 2026 m. gruodžio 29 d. oficialioje „LineageOS“ wiki svetainėje. Veiksmai atlikti pagal oficialias instrukcijas ir dar nebuvo išbandyti jokiame įrenginyje.patikrinti

## 📋 AYN konsolės su oficialia „LineageOS“

„LineageOS“ turi oficialias versijas šioms AYN konsolėms. Palieskite savąją, kad pamatytumėte tinkamą versiją ir oficialų diegimo vadovą:

🎮 Odinas 2
🎮 Odin 2 Mini
🎮 Odin 2 portalas
🎮 Toras
🎮 Odinas 3
🎮 Odin 3 portalas
🎮 Originalus Odinas (M0)
🎮 Originalus Odinas (M2)

💡 „Odin 2“ ir „Thor“ konsolėse naudojama „LineageOS 24.0“ ir reikalinga standartinė „Android 13“ versija; „Odin 3“ konsolėse naudojama 24.0 versija ir reikalinga „Android 15“. Originalioje „Odin“ versijoje naudojama 22.2 versija. 🚫 „Thor Lite“ ir „Loki“ nepalaikomi.

## 🧰 Prieš pradėdami

- 💻 Kompiuteris su adbir fastboot— kaip įdiegti .

- 🔌 Geras USB laidas ir įkrauta konsolė.

- 🎮 Oficialiame vadove patikrinkite, ar modelis ir standartinė „Android“ versija yra teisingi.

- 💾 Nukopijuokite išsaugotus failus ir informaciją į kompiuterį: diegimas viską ištrina.

- 🧹 Pašalinkite „Google“ paskyras iš konsolės.

- ⚙️ Įjunkite USB derinimą kūrėjo parinktyse.

## 🛠️ Įdiekite per 7 veiksmus

„LineageOS“ atsisiuntimo portale , savo konsolės puslapyje, atsisiųskite sistemos ZIP failą recovery.imgir failus boot.img, dtbo.img, vbmeta.imgir vendor_boot.img. Įdėkite juos visus į tą patį aplanką ir ten atidarykite terminalą.

- Išjunkite konsolę ir įjunkite įkrovos tvarkyklę paspausdami garsumo mažinimo ir maitinimo mygtukus . Patikrinkite, ar kompiuteris jį mato:
fastboot devicesKopijuoti

- Pertvarkykite pertvaras:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopijuoti

- Perkraukite sistemą įkrovos tvarkyklę :
fastboot reboot bootloaderKopijuoti

- „Flash“ linijos atkūrimas :
fastboot flash recovery recovery.imgKopijuoti

- Meniu pasirinkite „Recovery“ (garsumo įjungimo ir išjungimo parinktys, „Power“ patvirtinimas). Turi būti rodomas „LineageOS“ logotipas. ✅

- Atkūrimo režimu pasirinkite „Gamyklinių parametrų atkūrimas“ → „Duomenų formatavimas / gamyklinių parametrų atkūrimas“ . 💥 Tai ištrina viską!

- Pasirinkite „Taikyti atnaujinimą“ → „Taikyti iš ADB“ ir nusiųskite ZIP failą (pakeiskite savo failo pavadinimu):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopijuoti

Norėdami baigti: Perkraukite sistemą dabar . Pirmasis paleidimas gali užtrukti iki 15 minučių. ⏳

🛟 Originalus „Odin“ (M0/M2): komandos skiriasi – dtbo.imgmirksi tik „Windows“ ir atliekamas atkūrimas boot.img. Vadovaukitės oficialiu savo modelio vadovu.

## ⚠️ Įspėjimai

- 🛑 Jei žingsnis nepavyksta, sustokite; netęskite „norėdami pažiūrėti, ar veikia“.

- 💾 Prieš pradėdami, pasidarykite atsarginę kopiją.

- 🧾 Įdiegiate savo pačių rizika; „LineageOS“ garantija nesuteikiama.

- 🔒 Oficialiuose vadovuose nėra įkrovos tvarkyklės atrakinimo veiksmo. Nebandykite jos užrakinti dar kartą.

- 📦 „Google Apps“ (nebūtina): įdiekite jas prieš pirmąjį paleidimą.

... 
. -->

## ❓ Dažnai užduodami klausimai

### Ar man reikia atrakinti įkrovos tvarkyklę?

Ne: oficialiuose šių modelių vadovuose šis žingsnis neapimamas. Jei fastbootmirksi, sustokite ir patikrinkite savo modelio vadovą. 🛑

### Šoninis pakrovimas sustojo ties 47 %. Ar jis sugedęs?

Remiantis wiki, nebūtinai: kartais viskas baigiasi ties 47 % ir baigiasi „Success“ (sėkmė) ir viskas gerai. Patikrinkite konsolės ekraną. 🤔

### Ar kai kurios programėlės nustoja veikti?

Taip: programėlės, kurios tikrina įrenginio vientisumą (pavyzdžiui, bankininkystės programėlės), neveiks . 🏦

### Ar galiu grįžti atgal?

Vikipedijoje nepaaiškinama, kaip grįžti į AYN sistemą: jums reikia oficialių prekės ženklo atvaizdų. Prieš diegdami įsitikinkite, kad juos turite.patikrinti

## 🔗 Naudingos nuorodos

AYN konsolės wiki svetainėje · Atsisiuntimai · „Google“ programos · Atnaujinimas · Įrenginio vientisumas

Smagaus mirksėjimo! 🚀🎮

</details>

<details>
<summary>Lëtzebuergesch</summary>

# Guide: LineageOS op AYN Konsolen installéieren

Moien 👋

Dëse Guide weist a puer Schrëtt, wéi een LineageOS op enger AYN Konsol installéiert : wat Dir braucht, wéi Dir de System flasht a wat Dir vermeide sollt. 🚀

📅 Den 29. Dezember 2026 op der offizieller LineageOS Wiki gepréift. D'Schrëtt verfollegen déi offiziell Guiden a goufen nach net op engem Apparat getest.verifizéieren

## 📋 AYN Konsolen mat offiziellem LineageOS

LineageOS huet offiziell Builds fir dës AYN Konsolen. Tippt op Är fir déi richteg Versioun an den offiziellen Installatiounsguide ze gesinn:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 Portal
🎮 Thor
🎮 Odin 3
🎮 Odin 3 Portal
🎮 Odin Original (M0)
🎮 Odin Original (M2)

💡 Odin 2 Konsolen an den Thor benotzen LineageOS 24.0 a brauchen Standard Android 13; Odin 3 Konsolen benotzen 24.0 a brauchen Android 15. Den originalen Odin benotzt 22.2. 🚫 Thor Lite a Loki ginn net ënnerstëtzt.

## 🧰 Ier Dir ufänkt

- 💻 E Computer mat adban fastboot— wéi een . installéiert .

- 🔌 E gudden USB-Kabel an eng gelueden Konsol.

- 🎮 Kuckt am offiziellen Guide no, ob de Modell an d'Standard-Android-Versioun richteg sinn.

- 💾 Kopéiert Är Späicherungen a Dateien op de Computer: d'Installatioun läscht alles.

- 🧹 Läscht d'Google Konten aus der Konsole.

- ⚙️ Aktivéiert USB-Debugging an den Entwéckleroptiounen.

## 🛠️ Installatioun a 7 Schrëtt

Um LineageOS Downloadportal , op der Säit vun Ärer Konsol, luet den System-ZIP recovery.imgan d'Dateien boot.img, dtbo.img, vbmeta.imgan vendor_boot.imgerof. Setzt se all an deeselwechten Dossier an öffnet do en Terminal.

- Schalt d'Konsol aus a gitt an de Bootloader mat Volume Down + Power . Kontrolléiert ob de Computer et gesäit:
fastboot devicesKopéieren

- Flash d'Partitionen:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopéieren

- Neistarten am Bootloader :
fastboot reboot bootloaderKopéieren

- Flash Lineage Recovery :
fastboot flash recovery recovery.imgKopéieren

- Am Menü, wielt Recovery (Optiounen fir Volumezyklen, Power confirméiert). De LineageOS Logo muss erschéngen. ✅

- An der Recovery, wielt Factory Reset → Format data / Factory Reset . 💥 Dëst läscht alles!

- Wielt Update uwenden → Vun ADB uwenden a schéckt d'ZIP-Datei (ersetzt se duerch Ären Dateinumm):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopéieren

Fir ofzeschléissen: De System elo nei starten . Den éischte Boot kann bis zu 15 Minutten daueren. ⏳

🛟 Original Odin (M0/M2): d'Kommandoen ënnerscheede sech — nëmmen dtbo.imggëtt geblitscht, an d'Erhuelung ass boot.img. Follegt dem offiziellen Guide vun Ärem Modell.

## ⚠️ Warnungen

- 🛑 Wann e Schrëtt net klappt, stoppt; fuert net weider "fir ze kucken ob et funktionéiert".

- 💾 Maacht eng Backup ier Dir ufänkt.

- 🧾 Dir installéiert op eege Risiko; LineageOS gëtt ouni Garantie geliwwert.

- 🔒 Déi offiziell Guiden hunn kee Schrëtt fir de Bootloader ze spären. Probéiert et net nach eng Kéier ze spären.

- 📦 Google Apps (optional): installéiert se virum éischte Boot.

... 
. -->

## ❓ Dacks gestallte Froen

### Muss ech de Bootloader entsperren?

Nee: Déi offiziell Guiden fir dës Modeller enthalen dëse Schrëtt net. Wann de fastbootModell net blénkt, stoppt a kontrolléiert de Guide vun Ärem Modell. 🛑

### D'Säitebelaaschtung ass bei 47% opgehalen. Ass se futti?

Laut der Wiki, net onbedéngt: heiansdo endet et bei 47% mat Erfolleg an alles ass an der Rei. Kuckt de Konsolebildschierm. 🤔

### Funktionéieren e puer Apps net méi?

Jo: Apps, déi d'Integritéit vun Apparater kontrolléieren (z.B. Bank-Apps), funktionéieren net . 🏦

### Kann ech zréckgoen?

De Wiki erkläert net, wéi een zréck op den AYN System kënnt: Dir braucht déi offiziell Biller vun der Mark. Vergewëssert Iech, datt Dir se hutt, ier Dir installéiert.verifizéieren

## 🔗 Nëtzlech Linken

AYN Konsolen op der Wiki · Downloads · Google Apps · Aktualiséierung · Apparatintegritéit

Vill Spaass beim Blénken! 🚀🎮

</details>

<details>
<summary>Magyar</summary>

# Útmutató: LineageOS telepítése AYN konzolokra

Szia 👋

Ez az útmutató néhány lépésben bemutatja, hogyan telepítheted a LineageOS-t egy AYN konzolra : mire van szükséged, hogyan flasheld a rendszert, és mit kerülj el. 🚀

📅 2026. december 29-én ellenőrizve a hivatalos LineageOS wikin. A lépések a hivatalos útmutatókat követik, és még nem lettek eszközön tesztelve.ellenőrizze

## 📋 AYN konzolok hivatalos LineageOS rendszerrel

A LineageOS hivatalos verziókat kínál ezekhez az AYN konzolokhoz. Koppints a sajátodra a megfelelő verzió és a hivatalos telepítési útmutató megtekintéséhez:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 Portál
🎮 Thor
🎮 Odin 3
🎮 Odin 3 Portál
🎮 Eredeti Odin (M0)
🎮 Eredeti Odin (M2)

💡 Az Odin 2 konzolok és a Thor a LineageOS 24.0-t használják, és gyári Android 13-at igényelnek; az Odin 3 konzolok a 24.0-t használják, és Android 15-öt igényelnek. Az eredeti Odin a 22.2-es verziót használja. 🚫 A Thor Lite és a Loki nem támogatott.

## 🧰 Mielőtt elkezdenéd

- 💻 Egy számítógép, amelyen ez található adb, és fastboot— hogyan kell telepíteni .

- 🔌 Egy jó USB kábel és egy feltöltött konzol.

- 🎮 Ellenőrizd a hivatalos útmutatóban, hogy a modell és a gyári Android verzió helyes-e.

- 💾 Másold át a mentéseidet és fájljaidat a számítógépre: a telepítés mindent töröl.

- 🧹 Távolítsd el a Google-fiókokat a konzolról.

- ⚙️ Engedélyezd az USB hibakeresést a fejlesztői beállításokban.

## 🛠️ Telepítés 7 lépésben

A LineageOS letöltési portálon , a konzolod oldalán töltsd le a rendszer ZIP fájlját, valamint a , , és recovery.imgfájlokat . Helyezd el őket ugyanabba a mappába, és nyisson meg egy terminált.boot.imgdtbo.imgvbmeta.imgvendor_boot.img

- Kapcsold ki a konzolt, és lépj be a rendszerbetöltőbe a Hangerő csökkentése + Bekapcsoló gomb megnyomásával . Ellenőrizd, hogy a számítógép látja-e:
fastboot devicesMásolás

- Flashelje a partíciókat:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgMásolás

- Újraindítás a bootloaderrel :
fastboot reboot bootloaderMásolás

- Flash származás-helyreállítás :
fastboot flash recovery recovery.imgMásolás

- A menüben válaszd a Helyreállítás lehetőséget (Hangerő-kikapcsolási opciók, majd a Bekapcsolás megerősíti). Meg kell jelennie a LineageOS logónak. ✅

- A helyreállítási módban válaszd a Gyári beállítások visszaállítása → Adatok formázása / gyári beállítások visszaállítása lehetőséget . 💥 Ez mindent töröl!

- Válaszd az Frissítés alkalmazása → Alkalmaz az ADB-ből lehetőséget , és küldd el a ZIP fájlt (a fájl nevének begépelésével):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipMásolás

Befejezés: Indítsa újra a rendszert most . Az első rendszerindítás akár 15 percig is eltarthat. ⏳

🛟 Eredeti Odin (M0/M2): a parancsok különböznek — csak dtbo.imga flashelés történik, és a helyreállítás is boot.img. Kövesd a modelled hivatalos útmutatóját.

## ⚠️ Figyelmeztetések

- 🛑 Ha egy lépés nem sikerül, állj meg; ne folytasd tovább, „hogy megnézd, működik-e”.

- 💾 Készítsen biztonsági mentést, mielőtt elkezdené.

- 🧾 A telepítést saját felelősségre végzed; a LineageOS-re nincs garancia.

- 🔒 A hivatalos útmutatókban nincs rendszerbetöltő feloldási lépés. Ne próbáld meg újra lezárni.

- 📦 Google Alkalmazások (opcionális): telepítsd őket az első rendszerindítás előtt.

... 
. -->

## ❓ Gyakran ismételt kérdések

### Fel kell oldanom a bootloader zárolását?

Nem: ezeknek a modelleknek a hivatalos útmutatói nem tartalmazzák ezt a lépést. Ha fastbootnem villog, állj meg, és nézd meg a modelled útmutatóját. 🛑

### Az oldalirányú betöltés 47%-nál megállt. Elromlott?

A wiki szerint nem feltétlenül: néha 47%-nál ér véget Success- szel , és minden rendben van. Nézd meg a konzol képernyőjét. 🤔

### Néhány alkalmazás leáll működés közben?

Igen: az eszköz integritását ellenőrző alkalmazások (például banki alkalmazások) nem fognak működni . 🏦

### Visszamehetek?

A wiki nem magyarázza el, hogyan lehet visszatérni az AYN rendszeréhez: ehhez a márka hivatalos képeire van szükség. Győződj meg róla, hogy megvannak a telepítés előtt .ellenőrizze

## 🔗 Hasznos linkek

AYN konzolok a wikin · Letöltések · Google Alkalmazások · Frissítés · Eszközintegritás

Jó villogást! 🚀🎮

</details>

<details>
<summary>Malti</summary>

# Gwida: installa LineageOS fuq consoles AYN

Bongu 👋

Din il-gwida turi, fi ftit passi, kif tinstalla LineageOS fuq console AYN : x'għandek bżonn, kif tifflaxxja s-sistema u x'għandek tevita. 🚀

📅 Iċċekkjat fid-29 ta' Diċembru 2026 fuq il-wiki uffiċjali ta' LineageOS. Il-passi jsegwu l-gwidi uffiċjali u għadhom ma ġewx ittestjati fuq apparat.verifika

## 📋 Konsols AYN bil-LineageOS uffiċjali

LineageOS għandu builds uffiċjali għal dawn il-consoles AYN. Tektek tiegħek biex tara l-verżjoni t-tajba u l-gwida uffiċjali għall-installazzjoni:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portal ta' Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portal ta' Odin 3
🎮 Odin oriġinali (M0)
🎮 Odin oriġinali (M2)

💡 Il-consoles Odin 2 u t-Thor jużaw LineageOS 24.0 u jeħtieġu Android 13 standard; il-consoles Odin 3 jużaw 24.0 u jeħtieġu Android 15. L-Odin oriġinali juża 22.2. 🚫 Thor Lite u Loki mhumiex appoġġjati.

## 🧰 Qabel ma tibda

- 💻 Kompjuter b' adbu fastboot— kif tinstalla .

- 🔌 Kejbil USB tajjeb u console ċċarġjata.

- 🎮 Iċċekkja fil-gwida uffiċjali li l-mudell u l-verżjoni standard tal-Android huma korretti.

- 💾 Ikkopja s-sejvs u l-fajls tiegħek fuq il-kompjuter: l-installazzjoni tħassar kollox.

- 🧹 Neħħi l-kontijiet tal-Google mill-console.

- ⚙️ Ippermetti d-debugging tal-USB fl-għażliet tal-iżviluppatur.

## 🛠️ Installa f'7 passi

Fil- portal tat-tniżżil ta' LineageOS , fil-paġna tal-console tiegħek, niżżel is-sistema ZIP, recovery.imgu l-fajls boot.img, dtbo.img, vbmeta.imgu vendor_boot.img. Poġġihom kollha fl-istess folder u iftaħ terminal hemmhekk.

- Itfi l-console u idħol fil- bootloader billi tagħfas Volume Down + Power . Iċċekkja li l-kompjuter jarah:
fastboot devicesKopja

- Iflaxxja l-partizzjonijiet:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopja

- Erġa' ibda mill- bootloader :
fastboot reboot bootloaderKopja

- Irkupru tal-Linjaġġ Flash :
fastboot flash recovery recovery.imgKopja

- Fil-menù, agħżel Irkupru (Għażliet taċ-ċikli tal-volum, Konfermi tal-qawwa). Il-logo ta' LineageOS għandu jidher. ✅

- Fir-recovery, agħżel Factory Reset → Format data / factory reset . 💥 Dan iħassar kollox!

- Agħżel Applika l-aġġornament → Applika minn ADB u ibgħat iż-ZIP (ibdel bl-isem tal-fajl tiegħek):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopja

Biex tlesti: Erġa' ibda s-sistema issa . L-ewwel boot jista' jieħu sa 15-il minuta. ⏳

🛟 Odin Oriġinali (M0/M2): il-kmandi huma differenti — huwa biss dtbo.imgflashed, u r-recovery huwa boot.img. Segwi l-gwida uffiċjali tal-mudell tiegħek.

## ⚠️ Twissijiet

- 🛑 Jekk xi pass ifalli, waqqaf; tibqax sejjer "biex tara jekk jaħdimx".

- 💾 Agħmel backup qabel tibda.

- 🧾 L-installazzjoni tiegħek hija għar-riskju tiegħek; LineageOS ma jiġi mingħajr garanzija.

- 🔒 Il-gwidi uffiċjali m'għandhom l-ebda pass biex tiftaħ il-bootloader . Tippruvax tissakkarha mill-ġdid.

- 📦 Google Apps (mhux obbligatorju): installahom qabel l-ewwel boot.

... 
. -->

## ❓ Mistoqsijiet frekwenti

### Għandi bżonn niftaħ il-bootloader?

Le: il-gwidi uffiċjali għal dawn il-mudelli ma jinkludux dak il-pass. Jekk fastbootjirrifjuta li jteptep, waqqaf u iċċekkja l-gwida tal-mudell tiegħek. 🛑

### It-tagħbija tal-ġenb waqfet f'47%. Hija miksura?

Skont il-wiki, mhux neċessarjament: xi kultant jispiċċa b'47% b'Suċċess u kollox sew. Iċċekkja l-iskrin tal-console. 🤔

### Xi apps jieqfu jaħdmu?

Iva: l-apps li jivverifikaw l-integrità tal-apparat (apps bankarji, pereżempju) mhux se jaħdmu . 🏦

### Nista' mmur lura?

Il-wiki ma tispjegax kif terġa' lura għas-sistema ta' AYN: għandek bżonn l-immaġini uffiċjali tal-marka. Kun żgur li għandekhom qabel ma tinstalla.verifika

## 🔗 Links utli

Konsols AYN fuq il-wiki · Downloads · Google Apps · Aġġornament · Integrità tal-apparat

It-teptep it-tajjeb! 🚀🎮

</details>

<details>
<summary>Polski</summary>

# Przewodnik: instalacja LineageOS na konsolach AYN

Cześć 👋

W tym poradniku pokażemy Ci w kilku krokach, jak zainstalować LineageOS na konsoli AYN : czego potrzebujesz, jak flashować system i czego unikać. 🚀

📅 Sprawdzono 29 grudnia 2026 r. na oficjalnej wiki LineageOS. Kroki są zgodne z oficjalnymi instrukcjami i nie zostały jeszcze przetestowane na urządzeniu.Zweryfikuj

## 📋 Konsole AYN z oficjalnym systemem LineageOS

LineageOS ma oficjalne kompilacje dla tych konsol AYN. Kliknij swoją, aby zobaczyć odpowiednią wersję i oficjalny przewodnik instalacji:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portal Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portal Odin 3
🎮 Oryginalny Odin (M0)
🎮 Oryginał Odyna (M2)

💡 Konsole Odin 2 i Thor korzystają z systemu LineageOS 24.0 i wymagają Androida 13; konsole Odin 3 korzystają z systemu 24.0 i wymagają Androida 15. Oryginalny Odin korzysta z systemu 22.2. 🚫 Thor Lite i Loki nie są obsługiwane.

## 🧰 Zanim zaczniesz

- 💻 Komputer z adbi fastboot— jak zainstalować .

- 🔌 Dobry kabel USB i naładowana konsola.

- 🎮 Sprawdź w oficjalnym przewodniku, czy podany model i wersja Androida są poprawne.

- 💾 Skopiuj zapisane gry i pliki na komputer: instalacja usunie wszystko.

- 🧹 Usuń konta Google z konsoli.

- ⚙️ Włącz debugowanie USB w opcjach programistycznych.

## 🛠️ Zainstaluj w 7 krokach

W portalu pobierania LineageOS , na stronie swojej konsoli, pobierz systemowy plik ZIP recovery.imgoraz pliki boot.img, dtbo.img, vbmeta.imgi vendor_boot.img. Umieść je wszystkie w tym samym folderze i otwórz tam terminal.

- Wyłącz konsolę i wejdź do bootloadera za pomocą przycisków Volume Down i Power . Sprawdź, czy komputer go widzi:
fastboot devicesTekst

- Flash partycji:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgTekst

- Ponowne uruchomienie do bootloadera :
fastboot reboot bootloaderTekst

- Błyskawiczne odzyskiwanie linii :
fastboot flash recovery recovery.imgTekst

- W menu wybierz Odzyskiwanie (opcje cykli głośności, potwierdzenie zasilania). Musi pojawić się logo LineageOS. ✅

- W trybie odzyskiwania wybierz Przywracanie ustawień fabrycznych → Formatuj dane / przywracanie ustawień fabrycznych . 💥 Spowoduje to usunięcie wszystkich danych!

- Wybierz Zastosuj aktualizację → Zastosuj z ADB i wyślij plik ZIP (zastąp nazwą swojego pliku):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipTekst

Aby zakończyć: Uruchom ponownie system . Pierwsze uruchomienie może potrwać do 15 minut.

🛟 Oryginalny Odin (M0/M2): polecenia różnią się — tylko dtbo.imgflashowanie, a recovery to boot.img… . Postępuj zgodnie z oficjalną instrukcją dla swojego modelu.

## ⚠️ Ostrzeżenia

- 🛑 Jeżeli jakiś krok się nie powiedzie, przerwij; nie kontynuuj, „aby sprawdzić, czy zadziała”.

- 💾 Zanim zaczniesz, wykonaj kopię zapasową.

- 🧾 Instalujesz na własne ryzyko. System LineageOS nie jest objęty żadną gwarancją.

- 🔒 Oficjalne przewodniki nie zawierają instrukcji odblokowywania bootloadera . Nie próbuj go ponownie blokować.

- 📦 Aplikacje Google (opcjonalnie): zainstaluj je przed pierwszym uruchomieniem.

... 
. -->

## ❓ Najczęściej zadawane pytania

### Czy muszę odblokować bootloader?

Nie: oficjalne instrukcje do tych modeli nie zawierają tego kroku. Jeśli fastbootflashowanie nie powiedzie się, przerwij i sprawdź instrukcję swojego modelu. 🛑

### Ładunek boczny zatrzymał się na 47%. Czy jest zepsuty?

Według wiki, niekoniecznie: czasami kończy się to sukcesem na 47% i wszystko jest w porządku. Sprawdź ekran konsoli. 🤔

### Czy niektóre aplikacje przestają działać?

Tak: aplikacje sprawdzające integralność urządzenia (na przykład aplikacje bankowe) nie będą działać . 🏦

### Czy mogę wrócić?

Wiki nie wyjaśnia, jak wrócić do systemu AYN: potrzebujesz oficjalnych zdjęć marki. Upewnij się, że je masz przed instalacją.Zweryfikuj

## 🔗 Przydatne linki

Konsole AYN na wiki · Pobieranie · Aplikacje Google · Aktualizacja · Integralność urządzenia

Miłego migania! 🚀🎮

</details>

<details>
<summary>Română</summary>

# Ghid: instalați LineageOS pe console AYN

Salut 👋

Acest ghid arată, în câțiva pași, cum se instalează LineageOS pe o consolă AYN : de ce ai nevoie, cum să flashezi sistemul și ce trebuie evitat. 🚀

📅 Verificat pe 29 decembrie 2026 pe wiki-ul oficial LineageOS. Pașii urmează ghidurile oficiale și nu au fost încă testați pe un dispozitiv.verificați

## 📋 Console AYN cu LineageOS oficial

LineageOS are versiuni oficiale pentru aceste console AYN. Atingeți versiunea dvs. pentru a vedea versiunea corectă și ghidul oficial de instalare:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portalul Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portalul Odin 3
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Consolele Odin 2 și Thor folosesc LineageOS 24.0 și necesită Android 13 standard; consolele Odin 3 folosesc 24.0 și necesită Android 15. Odin-ul original folosește 22.2. 🚫 Thor Lite și Loki nu sunt compatibile.

## 🧰 Înainte de a începe

- 💻 Un computer cu adbși fastboot— cum se instalează .

- 🔌 Un cablu USB bun și o consolă încărcată.

- 🎮 Verificați în ghidul oficial dacă modelul și versiunea standard de Android sunt corecte.

- 💾 Copiați salvările și fișierele pe computer: instalarea șterge totul.

- 🧹 Eliminați conturile Google din consolă.

- ⚙️ Activează depanarea USB în opțiunile pentru dezvoltatori.

## 🛠️ Instalare în 7 pași

Pe portalul de descărcare LineageOS , pe pagina consolei, descărcați fișierul ZIP al sistemului recovery.imgși fișierele boot.img, dtbo.img, vbmeta.imgși vendor_boot.img. Puneți-le pe toate în același folder și deschideți un terminal acolo.

- Opriți consola și intrați în bootloader apăsând butonul Volum Jos + Pornire . Verificați dacă este detectat de computer:
fastboot devicesCopiere

- Flashează partițiile:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgCopiere

- Reporniți din bootloader :
fastboot reboot bootloaderCopiere

- Recuperarea liniei Flash :
fastboot flash recovery recovery.imgCopiere

- În meniu, alege Recuperare (Opțiuni cicluri volum, Confirmări alimentare). Trebuie să apară sigla LineageOS. ✅

- În secțiunea de recuperare, alegeți Resetare din fabrică → Formatare date / resetare din fabrică . 💥 Aceasta șterge totul!

- Alegeți Aplicare actualizare → Aplicare din ADB și trimiteți fișierul ZIP (înlocuiți-l cu numele fișierului dvs.):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipCopiere

Pentru a termina: Reporniți sistemul acum . Prima pornire poate dura până la 15 minute. ⏳

🛟 Odin original (M0/M2): comenzile diferă — dtbo.imgeste doar flashat, iar recuperarea este boot.img. Urmați ghidul oficial al modelului dvs.

## ⚠️ Avertismente

- 🛑 Dacă un pas eșuează, oprește-te; nu continua „să vezi dacă funcționează”.

- 💾 Fă o copie de rezervă înainte de a începe.

- 🧾 Instalarea se face pe propriul risc; LineageOS nu oferă nicio garanție.

- 🔒 Ghidurile oficiale nu au un pas pentru deblocarea bootloader-ului . Nu încercați să îl blocați din nou.

- 📦 Aplicații Google (opțional): instalați-le înainte de prima pornire.

... 
. -->

## ❓ Întrebări frecvente

### Trebuie să deblochez bootloader-ul?

Nu: ghidurile oficiale pentru aceste modele nu includ acest pas. Dacă fastbootnu mai funcționează, opriți-vă și verificați ghidul modelului dumneavoastră. 🛑

### Încărcarea laterală s-a oprit la 47%. Este defect?

Conform wiki-ului, nu neapărat: uneori se termină la 47% cu Succes și totul este în regulă. Verifică ecranul consolei. 🤔

### Unele aplicații nu mai funcționează?

Da: aplicațiile care verifică integritatea dispozitivului (de exemplu, aplicațiile bancare) nu vor funcționa . 🏦

### Pot să mă întorc?

Wiki-ul nu explică cum să revii la sistemul AYN: ai nevoie de imaginile oficiale ale mărcii. Asigură-te că le ai înainte de instalare.verificați

## 🔗 Linkuri utile

Console AYN pe wiki · Descărcări · Aplicații Google · Actualizare · Integritatea dispozitivului

Flashing plăcut! 🚀🎮

</details>

<details>
<summary>Slovenčina</summary>

# Sprievodca: inštalácia LineageOS na konzoly AYN

Ahoj 👋

Táto príručka v niekoľkých krokoch ukazuje, ako nainštalovať LineageOS na konzolu AYN : čo potrebujete, ako systém flashovať a čomu sa vyhnúť. 🚀

📅 Skontrolované 29. decembra 2026 na oficiálnej wiki LineageOS. Kroky sa riadia oficiálnymi návodmi a zatiaľ neboli testované na zariadení.overiť

## 📋 Konzoly AYN s oficiálnym LineageOS

LineageOS má oficiálne zostavenia pre tieto konzoly AYN. Klepnutím na tú svoju zobrazíte správnu verziu a oficiálneho inštalačného sprievodcu:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portál Odina 2
🎮 Thor
🎮 Odin 3
🎮 Portál Odina 3
🎮 Originál Odina (M0)
🎮 Originál Odina (M2)

💡 Konzoly Odin 2 a Thor používajú LineageOS 24.0 a vyžadujú štandardný Android 13; konzoly Odin 3 používajú 24.0 a vyžadujú Android 15. Pôvodný Odin používa 22.2. 🚫 Thor Lite a Loki nie sú podporované.

## 🧰 Predtým, ako začnete

- 💻 Počítač s adba fastboot— ako ho nainštalovať .

- 🔌 Dobrý USB kábel a nabitá konzola.

- 🎮 Skontrolujte v oficiálnom sprievodcovi, či je model a verzia systému Android správna.

- 💾 Skopírujte si uložené súbory a iné súbory do počítača: inštalácia všetko vymaže.

- 🧹 Odstráňte účty Google z konzoly.

- ⚙️ Povoľte ladenie USB v možnostiach pre vývojárov.

## 🛠️ Inštalácia v 7 krokoch

Na portáli na sťahovanie LineageOS , na stránke vašej konzoly, si stiahnite systémový ZIP súbor recovery.imga súbory boot.img, dtbo.imga vbmeta.img. vendor_boot.imgVložte ich všetky do rovnakého priečinka a otvorte tam terminál.

- Vypnite konzolu a spustite bootloader pomocou klávesov Zníženie hlasitosti + Napájanie . Skontrolujte, či ju počítač vidí:
fastboot devicesKopírovať

- Flashovanie oddielov:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopírovať

- Reštartujte systém do bootloaderu :
fastboot reboot bootloaderKopírovať

- Obnova Flash Lineage :
fastboot flash recovery recovery.imgKopírovať

- V ponuke vyberte Obnovenie (možnosti cyklovania zväzku, potvrdenie napájania). Musí sa zobraziť logo LineageOS. ✅

- V režime obnovenia vyberte Obnovenie továrenských nastavení → Formátovať údaje / obnovenie továrenských nastavení . 💥 Týmto sa všetko vymaže!

- Vyberte Použiť aktualizáciu → Použiť z ADB a odošlite ZIP súbor (nahraďte názvom súboru):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopírovať

Dokončiť: Reštartujte systém . Prvé spustenie môže trvať až 15 minút. ⏳

🛟 Pôvodný Odin (M0/M2): príkazy sa líšia – iba dtbo.imgje bliknutý a je recovery boot.img. Riaďte sa oficiálnym návodom pre váš model.

## ⚠️ Upozornenia

- 🛑 Ak krok zlyhá, zastavte sa; nepokračujte, „aby ste zistili, či to funguje“.

- 💾 Pred začatím si urobte zálohu.

- 🧾 Inštaláciu vykonávate na vlastné riziko; LineageOS sa dodáva bez záruky.

- 🔒 Oficiálne návody neobsahujú krok na odomknutie bootloaderu . Nepokúšajte sa ho znova uzamknúť.

- 📦 Aplikácie Google (voliteľné): nainštalujte ich pred prvým spustením.

... 
. -->

## ❓ Často kladené otázky

### Musím odomknúť bootloader?

Nie: oficiálne návody pre tieto modely tento krok neobsahujú. Ak fastbootbliká, zastavte ho a skontrolujte návod pre váš model. 🛑

### Bočné zaťaženie sa zastavilo na 47 %. Je to pokazené?

Podľa wiki nie nevyhnutne: niekedy to skončí na 47 % s hlásením Úspech a všetko je v poriadku. Skontrolujte obrazovku konzoly. 🤔

### Prestávajú niektoré aplikácie fungovať?

Áno: aplikácie, ktoré kontrolujú integritu zariadenia (napríklad bankové aplikácie), nebudú fungovať . 🏦

### Môžem sa vrátiť?

Wiki nevysvetľuje, ako sa vrátiť do systému AYN: potrebujete oficiálne obrázky značky. Pred inštaláciou sa uistite, že ich máte.overiť

## 🔗 Užitočné odkazy

Konzoly AYN na wiki · Súbory na stiahnutie · Aplikácie Google · Aktualizácia · Integrita zariadenia

Príjemné blikanie! 🚀🎮

</details>

<details>
<summary>Slovenščina</summary>

# Vodnik: namestitev LineageOS na konzole AYN

Živjo 👋

Ta priročnik v nekaj korakih prikazuje, kako namestiti LineageOS na konzolo AYN : kaj potrebujete, kako namestiti sistem in čemu se je treba izogniti. 🚀

📅 Preverjeno 29. decembra 2026 na uradnem wikiju LineageOS. Koraki sledijo uradnim navodilom in še niso bili preizkušeni na napravi.preveri

## 📋 Konzole AYN z uradnim LineageOS

LineageOS ima uradne različice za te konzole AYN. Dotaknite se svoje, da si ogledate pravo različico in uradni vodnik za namestitev:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Portal Odin 2
🎮 Thor
🎮 Odin 3
🎮 Portal Odina 3
🎮 Izvirnik Odina (M0)
🎮 Odin original (M2)

💡 Konzoli Odin 2 in Thor uporabljata LineageOS 24.0 in zahtevata osnovni Android 13; konzoli Odin 3 uporabljata 24.0 in zahtevata Android 15. Originalni Odin uporablja 22.2. 🚫 Thor Lite in Loki nista podprta.

## 🧰 Preden začnete

- 💻 Računalnik z in adb— fastbootkako namestiti .

- 🔌 Dober USB kabel in napolnjena konzola.

- 🎮 V uradnem priročniku preverite, ali sta model in standardna različica Androida pravilna.

- 💾 Kopirajte shranjene datoteke v računalnik: namestitev izbriše vse.

- 🧹 Odstranite Google račune iz konzole.

- ⚙️ V možnostih za razvijalce omogočite odpravljanje napak prek USB-ja .

## 🛠️ Namestitev v 7 korakih

Na portalu za prenos LineageOS , na strani vaše konzole, prenesite sistemsko ZIP recovery.imgdatoteko in datoteke boot.img, dtbo.imgin vbmeta.img. vendor_boot.imgVse jih shranite v isto mapo in tam odprite terminal.

- Izklopite konzolo in vstopite v zagonski nalagalnik s tipko za zmanjšanje glasnosti + vklop . Preverite, ali jo računalnik vidi:
fastboot devicesKopiraj

- Prenesite particije v flash sistem:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopiraj

- Znova zaženite zagonski nalagalnik :
fastboot reboot bootloaderKopiraj

- Obnovitev Flash Lineage :
fastboot flash recovery recovery.imgKopiraj

- V meniju izberite Obnovitev (možnosti vklopa in izklopa glasnosti, potrditve napajanja). Prikazati se mora logotip LineageOS. ✅

- V meniju za obnovitev izberite Ponastavitev na tovarniške nastavitve → Formatiranje podatkov / ponastavitev na tovarniške nastavitve . 💥 S tem boste izbrisali vse!

- Izberite Uporabi posodobitev → Uporabi iz ADB in pošljite ZIP datoteko (zamenjajte z imenom datoteke):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopiraj

Za konec: Znova zaženite sistem . Prvi zagon lahko traja do 15 minut. ⏳

🛟 Originalni Odin (M0/M2): ukazi se razlikujejo – samo dtbo.imgje utripan, pa je recovery boot.img. Sledite uradnemu priročniku za vaš model.

## ⚠️ Opozorila

- 🛑 Če korak ne uspe, se ustavite; ne nadaljujte, "da bi videli, če deluje".

- 💾 Preden začnete, naredite varnostno kopijo.

- 🧾 Namestitev izvajate na lastno odgovornost; LineageOS nima garancije.

- 🔒 Uradni priročniki nimajo koraka za odklepanje zagonskega nalagalnika . Ne poskušajte ga znova zakleniti.

- 📦 Google Aplikacije (neobvezno): namestite jih pred prvim zagonom.

... 
. -->

## ❓ Pogosto zastavljena vprašanja

### Ali moram odkleniti zagonski nalagalnik?

Ne: uradni priročniki za te modele tega koraka ne vključujejo. Če fastbootutripa, se ustavite in preverite priročnik za svoj model. 🛑

### Stranska obremenitev se je ustavila pri 47 %. Je pokvarjena?

Glede na wiki, ne nujno: včasih se konča pri 47 % z uspehom in vse je v redu. Preverite zaslon konzole. 🤔

### Ali nekatere aplikacije prenehajo delovati?

Da: aplikacije, ki preverjajo integriteto naprave (na primer bančne aplikacije), ne bodo delovale . 🏦

### Se lahko vrnem?

Wiki ne pojasnjuje, kako se vrniti v sistem AYN: potrebujete uradne slike blagovne znamke. Pred namestitvijo se prepričajte, da jih imate.preveri

## 🔗 Koristne povezave

Konzole AYN na wikiju · Prenosi · Google Aplikacije · Posodobitev · Celovitost naprave

Veselo utripanje! 🚀🎮

</details>

<details>
<summary>Suomi</summary>

# Opas: LineageOS:n asentaminen AYN-konsoleille

Hei 👋

Tämä opas näyttää muutamassa vaiheessa, kuinka LineageOS asennetaan AYN-konsolille : mitä tarvitset, miten järjestelmä flashataan ja mitä välttää. 🚀

📅 Tarkistettu 29. joulukuuta 2026 LineageOS:n virallisella wikillä. Vaiheet noudattavat virallisia ohjeita, eikä niitä ole vielä testattu laitteella.varmistaa

## 📋 AYN-konsolit, joissa on virallinen LineageOS

LineageOS:lla on viralliset koontiversiot näille AYN-konsoleille. Napauta omaasi nähdäksesi oikean version ja virallisen asennusoppaan:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2 -portaali
🎮 Thor
🎮 Odin 3
🎮 Odin 3 -portaali
🎮 Odin alkuperäinen (M0)
🎮 Alkuperäinen Odin (M2)

💡 Odin 2 -konsolit ja Thor käyttävät LineageOS 24.0:aa ja vaativat alkuperäisen Android 13:n; Odin 3 -konsolit käyttävät 24.0:aa ja vaativat Android 15:n. Alkuperäinen Odin käyttää 22.2:aa. 🚫 Thor Litea ja Lokia ei tueta.

## 🧰 Ennen kuin aloitat

- 💻 Tietokone, jossa on adbja fastboot— asennusohjeet .

- 🔌 Hyvä USB-kaapeli ja ladattu konsoli.

- 🎮 Tarkista virallisesta oppaasta, että malli ja Android-versio ovat oikein.

- 💾 Kopioi tallennukset ja tiedostot tietokoneelle: asennus poistaa kaiken.

- 🧹 Poista Google-tilit konsolista.

- ⚙️ Ota USB-virheenkorjaus käyttöön kehittäjäasetuksissa.

## 🛠️ Asenna 7 vaiheessa

Lataa LineageOS:n latausportaalissa konsolisi sivulla järjestelmän ZIP-tiedosto recovery.imgsekä tiedostot boot.img, dtbo.img, vbmeta.imgja vendor_boot.img. Laita ne kaikki samaan kansioon ja avaa siellä pääteohjelma.

- Sammuta konsoli ja avaa käynnistyslataaja painamalla äänenvoimakkuuden vähennys- ja virtapainikkeita . Tarkista, että tietokone näkee sen:
fastboot devicesKopioida

- Flashaa osiot:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopioida

- Käynnistä uudelleen käynnistyslataajaan :
fastboot reboot bootloaderKopioida

- Flash- suvun palautus :
fastboot flash recovery recovery.imgKopioida

- Valitse valikosta Palautus (äänenvoimakkuuden syklit ja syklit -vaihtoehdot, Virta vahvistaa). LineageOS-logon pitäisi näkyä. ✅

- Palautustilassa valitse Tehdasasetusten palautus → Alusta tiedot / tehdasasetusten palautus . 💥 Tämä poistaa kaiken!

- Valitse Käytä päivitystä → Käytä ADB:stä ja lähetä ZIP-tiedosto (korvaa tiedostonimelläsi):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopioida

Lopeta: Käynnistä järjestelmä uudelleen nyt . Ensimmäinen käynnistys voi kestää jopa 15 minuuttia. ⏳

🛟 Alkuperäinen Odin (M0/M2): komennot eroavat toisistaan ​​– ainoastaan dtbo.img​​flashataan ja palautus tapahtuu boot.img. Noudata mallisi virallista opasta.

## ⚠️ Varoitukset

- 🛑 Jos vaihe epäonnistuu, pysähdy; älä jatka "katsoaksesi, toimiiko se".

- 💾 Ota varmuuskopio ennen aloittamista.

- 🧾 Asennat omalla vastuullasi; LineageOS:lla ei ole takuuta.

- 🔒 Virallisissa oppaissa ei ole käynnistyslataimen lukituksen avaamisvaihetta. Älä yritä lukita sitä uudelleen.

- 📦 Google Apps (valinnainen): asenna ne ennen ensimmäistä käynnistystä.

... 
. -->

## ❓ Usein kysytyt kysymykset

### Pitääkö minun avata käynnistyslataimen lukitus?

Ei: näiden mallien virallisissa oppaissa ei ole kyseistä vaihetta. Jos fastbootvälähdys ei käynnisty, pysähdy ja tarkista mallisi opas. 🛑

### Sivulataus pysähtyi 47 %:iin. Onko se rikki?

Wikin mukaan ei välttämättä: joskus se päättyy 47 prosenttiin Success-tilanteen mukaisesti ja kaikki on hyvin. Tarkista konsolin näyttö. 🤔

### Lakkaavatko jotkin sovellukset toimimasta?

Kyllä: laitteen eheyden tarkistavat sovellukset (esimerkiksi pankkisovellukset) eivät toimi . 🏦

### Voinko mennä takaisin?

Wikissä ei selitetä, miten palataan AYN:n järjestelmään: tarvitset tuotemerkin viralliset levykuvat. Varmista, että sinulla on ne ennen asentamista.varmistaa

## 🔗 Hyödyllisiä linkkejä

AYN-konsolit wikissä · Lataukset · Google-sovellukset · Päivitys · Laitteen eheys

Iloisia vilkutuksia! 🚀🎮

</details>

<details>
<summary>Svenska</summary>

# Guide: installera LineageOS på AYN-konsoler

Hej 👋

Den här guiden visar, i några få steg, hur man installerar LineageOS på en AYN-konsol : vad du behöver, hur man flashar systemet och vad man ska undvika. 🚀

📅 Kontrollerad 29 december 2026 på den officiella LineageOS-wikin. Stegen följer de officiella guiderna och har ännu inte testats på en enhet.kontrollera

## 📋 AYN-konsoler med officiell LineageOS

LineageOS har officiella versioner för dessa AYN-konsoler. Tryck på din för att se rätt version och den officiella installationsguiden:

🎮 Odin 2
🎮 Odin 2 Mini
🎮 Odin 2-portalen
🎮 Tor
🎮 Odin 3
🎮 Odin 3-portalen
🎮 Odin original (M0)
🎮 Odin original (M2)

💡 Odin 2-konsoler och Thor använder LineageOS 24.0 och kräver standard Android 13; Odin 3-konsoler använder 24.0 och kräver Android 15. Den ursprungliga Odin använder 22.2. 🚫 Thor Lite och Loki stöds inte.

## 🧰 Innan du börjar

- 💻 En dator med adboch fastboot— hur man installerar .

- 🔌 En bra USB-kabel och en laddad konsol.

- 🎮 Kontrollera i den officiella guiden att modellen och standardversionen av Android stämmer.

- 💾 Kopiera dina sparade filer och filer till datorn: installationen raderar allt.

- 🧹 Ta bort Google-kontona från konsolen.

- ⚙️ Aktivera USB-felsökning i utvecklaralternativen.

## 🛠️ Installera i 7 steg

På LineageOS nedladdningsportal , på din konsolsida, ladda ner system-ZIP-filen recovery.imgoch filerna boot.img, dtbo.imgoch vbmeta.img. vendor_boot.imgLägg dem alla i samma mapp och öppna en terminal där.

- Stäng av konsolen och öppna startprogrammet med volym ned + strömbrytare . Kontrollera att datorn ser det:
fastboot devicesKopiera

- Flasha partitionerna:
fastboot flash boot boot.img
fastboot flash dtbo dtbo.img
fastboot flash vbmeta vbmeta.img
fastboot flash vendor_boot vendor_boot.imgKopiera

- Starta om till bootloadern :
fastboot reboot bootloaderKopiera

- Återställning av Flash -släktlinje :
fastboot flash recovery recovery.imgKopiera

- I menyn väljer du Återställning (alternativ för volymcykler, bekräftar strömmen). LineageOS-logotypen måste visas. ✅

- I återställningen, välj Fabriksåterställning → Formatera data / Fabriksåterställning . 💥 Detta raderar allt!

- Välj Tillämpa uppdatering → Tillämpa från ADB och skicka ZIP-filen (ersätt med ditt filnamn):
adb -d sideload lineage-24.0-AAAAMMDD-nightly-NOMEDECODIGO-signed.zipKopiera

För att avsluta: Starta om systemet nu . Den första starten kan ta upp till 15 minuter. ⏳

🛟 Original Odin (M0/M2): kommandona skiljer sig åt — endast dtbo.imgär flashat och återställning är boot.img. Följ din modells officiella guide.

## ⚠️ Varningar

- 🛑 Om ett steg misslyckas, sluta; fortsätt inte "för att se om det fungerar".

- 💾 Gör en säkerhetskopia innan du börjar.

- 🧾 Du installerar på egen risk; LineageOS har ingen garanti.

- 🔒 De officiella guiderna har inget steg för att låsa upp bootloadern . Försök inte låsa den igen.

- 📦 Google Apps (valfritt): installera dem före första uppstarten.

... 
. -->

## ❓ Vanliga frågor

### Behöver jag låsa upp bootloadern?

Nej: de officiella guiderna för dessa modeller inkluderar inte det steget. Om fastbootden vägrar att blinka, sluta och kontrollera din modells guide. 🛑

### Sidbelastningen stannade vid 47 %. Är den trasig?

Enligt wikin, inte nödvändigtvis: ibland slutar det på 47% med framgång och allt är bra. Kolla konsolskärmen. 🤔

### Slutar vissa appar att fungera?

Ja: appar som kontrollerar enhetens integritet (till exempel bankappar) fungerar inte . 🏦

### Kan jag gå tillbaka?

Wikin förklarar inte hur man återgår till AYNs system: du behöver varumärkets officiella bilder. Se till att du har dem innan du installerar.kontrollera

## 🔗 Användbara länkar

AYN-konsoler på wikin · Nedladdningar · Google Apps · Uppdatering · Enhetsintegritet

Lycka till med att blinka! 🚀🎮

</details>
