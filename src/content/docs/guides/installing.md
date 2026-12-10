---
title: Installing Amethyst
description: How to install Amethyst
---
<!-- Insert Amethyst rewrite Android installing guide -->

## iOS
Instructions for installing Amethyst on Apple devices.

<details>
<summary>Sideloading (TrollStore)</summary>
  
We recommend TrollStore for all users if possible. This method enables automatic JIT, more memory allocation, and non-revoking installs. Note: Modern iOS versions and devices do not support TrollStore; refer to the version listing [here](https://ios.cfw.guide/installing-trollstore/). If your device/iOS version doesn't support TrollStore, go to the "Sideloading" section instead.

Note: **Enable URL Schemes in TrollStore settings: TrollStore → Settings → Scroll Down → Enable URLScheme → Rebuild Icons Cache**

1. Follow these steps to install [TrollStore](https://ios.cfw.guide/installing-trollstore/).
 
2. Download the latest developer build from [here](https://ci.angelauramc.dev/job/Amethyst-iOS/lastSuccessfulBuild/artifact/artifacts/org.angelauramc.amethyst-1.0-ios.ipa).

3. Locate where the .ipa was downloaded, tap the Share icon, and choose TrollStore in the list of options available.

You can now enjoy Minecraft: Java Edition on your iDevice!  Expect to encounter bugs!
</details>

<details>
<summary>Sideloading</summary>
  
**Requires an active Apple Account that has signed into the [Apple Developer Program](https://developer.apple.com/account).**

Amethyst supports being sideloaded with the on-device sideloaders AltStore Classic and SideStore. Instructions for using AltStore Classic are below — for other options, refer to their documentation.
<!-- Add LiveContainer? Note: switched to AltStore since it has on-device sideloading now, gets updates for bugs sooner, and auto-applies memory entitlement -->
1. Follow the official guide on installing AltStore itself. For users located in the EU, Brazil, or Japan, install [AltStore PAL](https://altstore.io/download), then install AltStore Classic from the default sources. For users outside this area, you will need to use a computer for the initial installation process. Guides for [macOS](https://faq.altstore.io/altstore-classic/how-to-install-altstore-macos) and [Windows](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows) are linked.
  
2. Add the Amethyst AltSource to AltStore or another app [here](https://altdirect.app/?url=https://alt.crystall1ne.dev&r=altstore&app=org.angelauramc.amethyst). After stable first releases, this will allow you to update Amethyst automatically, but it is broken for now. To install/update via .ipa, download the .ipa directly [here](https://ci.angelauramc.dev/job/Amethyst-iOS/lastSuccessfulBuild/artifact/artifacts/org.angelauramc.amethyst-1.0-ios.ipa), and install/update it in AltStore using the "+" button on the "Apps" page. Expect to encounter bugs!

Sadly, installing Amethyst is not the end for jailed iOS devices. To play Minecraft, you will need to follow these instructions to set up JIT.
1. Add the StikDebug source to AltStore by [tapping here](https://altdirect.app/?url=https://stikdebug.xyz/index.json&r=altstore&app=com.stik.stikdebug) on your iOS device. Install StikDebug from the source.
2. Open StikDebug and follow any setup instructions.
3. Launch Amethyst, sign in, then select "Play". StikDebug will open, and JIT will be enabled automatically.

</details>