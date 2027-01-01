GUARDIAN'S LIBRARY - GABAY

A. I-ONLINE ANG WEBSITE (libre, para sa computer at Android)
1. Pumunta sa https://app.netlify.com/drop at i-drag ang buong folder na ito. (Pwede rin ang GitHub Pages o Cloudflare Pages.)
2. Makakakuha ka ng https link. Buksan ito sa computer o sa Chrome ng Android.
3. Android: menu (tatlong tuldok) > "Install app" o "Add to Home screen".
Pansubok sa computer: patakbuhin ang "python -m http.server" sa folder na ito, tapos pumunta sa http://localhost:8000.

B. GOOGLE DRIVE BACKUP (isang beses lang ang setup)
1. console.cloud.google.com > gumawa ng project > "APIs & Services" > i-enable ang "Google Drive API".
2. "OAuth consent screen": External, ilagay ang email mo bilang Test user.
3. "Credentials" > Create credentials > OAuth client ID > Web application.
4. Sa "Authorized JavaScript origins", ilagay ang https link ng website mo (at http://localhost:8000 kung susubukan).
5. Kopyahin ang Client ID. Sa app: Backup/Export > idikit ang Client ID > "I-backup ngayon".
Kung ayaw mo ng setup, gamitin ang "I-export (ZIP)" at i-upload ang file sa Drive/OneDrive.
