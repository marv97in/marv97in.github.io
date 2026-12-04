LASERHAUS ON iPHONE / iPAD
==========================

OPTION 1 - Install from Safari (recommended, free, no Apple account)
---------------------------------------------------------------------
This folder is a Progressive Web App. iOS installs it like a normal app:
own icon, full screen (no browser bars), and it works offline.

1. Upload this whole folder to any HTTPS web host (for example Netlify Drop,
   GitHub Pages, Cloudflare Pages - all free). iOS only allows offline mode
   and "install" from an https:// address; opening the file straight from
   the phone will not work.
2. On the iPhone open the https:// address in SAFARI (not Chrome).
3. Tap the Share button -> "Add to Home Screen" -> Add.
4. Open LaserHaus from the home screen. Log in once while online (so it can
   save itself for offline use). After that it works without internet.

When you get a newer index.html: replace it on the host, and in sw.js change
VERSION (e.g. laserhaus-v2) so phones pick up the new copy.

OPTION 2 - Real App Store / TestFlight app (needs a Mac + Apple developer account, $99/year)
---------------------------------------------------------------------------------------------
1. On a Mac with Xcode and Node.js installed, open Terminal in this folder.
2. npm install
3. npm run ios:add
4. npm run ios:open      (opens Xcode)
5. In Xcode: pick your team under Signing, then Run on your iPhone or
   Product -> Archive to upload to TestFlight / the App Store.
   (App icon: use icons/icon-1024.png in Assets.xcassets -> AppIcon.)
After changing index.html later: npm run ios:sync

LIVE SYNC BETWEEN DEVICES: see LaserHaus-Live-Sync-Setup.txt (free Firebase database).

IMPORTANT NOTES
---------------
* Data is stored on each device. The phone, the laptop and the online page
  do NOT share data. Use the phone as its own shop terminal, or log everything on one
  device. (Excel export is the way to move numbers between devices.)
* Keep it on the Home Screen. Safari can clear a normal website's saved data
  after a week of not opening it, but an installed Home Screen app is kept.
* Login accounts are created on each device separately.
