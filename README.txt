LaserHaus desktop app
=====================

You need to do this once on your laptop. It takes about 10 minutes.

1. Install Node.js (the LTS version) from https://nodejs.org
2. Put this LaserHaus-App folder somewhere permanent, for example Documents.
3. Open a terminal in the folder:
   - Windows: open the folder, click the address bar, type cmd, press Enter.
   - Mac: right-click the folder and choose "New Terminal at Folder".
4. Run:   npm install
   (downloads the app engine and the Excel/PDF tools; needs internet once)
5. Test it:   npm start
   The LaserHaus window opens. After step 4 it works fully offline.
6. Build the installer:   npm run dist
   The installer appears in the "dist" folder inside this one:
   - Windows: LaserHaus Setup 1.0.0.exe  (double-click to install)
   - Mac: LaserHaus-1.0.0.dmg
   An installer is built for the system you run it on only.

Notes
- Windows may show a blue "unknown publisher" screen because the app is not code-signed. Click "More info", then "Run anyway".
- On Mac, right-click the app and choose Open the first time.
- The app keeps its data on this laptop only. It does NOT share data with the
  LaserHaus page in your browser. Enter materials/prices again or start fresh.
- Do not delete the app's data folder if you want to keep your jobs.
