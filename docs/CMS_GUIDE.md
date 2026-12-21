# CMS Guide (Keystatic) — Hashir ke liye

Is portfolio ka saara content (hero, about, skills, projects, services, experience, education, CV, certificates)
ab `content/` folder ki YAML files mein hai. Keystatic in files ko edit karne ka admin panel hai.

- **Local (aapka laptop):** `npm run dev` chala kar `http://localhost:3000/keystatic` kholein. Edits seedha aapki
  files mein save hote hain (local mode). Phir aap khud commit aur push karte hain.
- **Live site:** `https://hashir-portfolio-pink.vercel.app/keystatic` pe GitHub se login. Har "Save" ek commit
  `main` pe banata hai, aur Vercel khud naya deploy karta hai (GitHub mode).

Public site static rehti hai: content sirf build ke waqt padha jaata hai.

**Status (2026-12-21):** GitHub App ban chuki hai (sirf `hashir-portfolio` repo pe installed), chaaron env vars
Vercel Production mein hain, aur live `/keystatic` pe GitHub login kaam karta hai. Section 1 aur 2 sirf tab
dobara karne hain jab app nayi banani ho (jaise naya repo ya naya account).

---

## 1. Keystatic GitHub App banana (sirf ek baar)

Yeh official Keystatic GitHub-mode setup hai. Isse ek GitHub App banti hai jo Keystatic ko aapke repo mein
commit karne deti hai.

1. Laptop pe project folder mein `.env.local` file kholein (na ho to banayein) aur yeh line add karein:

   ```
   NEXT_PUBLIC_KEYSTATIC_STORAGE=github
   ```

   Is se local dev bhi GitHub mode mein chalega, sirf setup ke liye.
2. Terminal mein dev server **`127.0.0.1` hostname ke saath** chalayein (sirf `npm run dev` se kaam nahi chalega):

   ```
   npx next dev -H 127.0.0.1 -p 3000
   ```

   Wajah: GitHub mode mein Keystatic `localhost` ko khud `127.0.0.1` pe bhej deta hai, aur Next.js 16 ka dev server
   sirf usi hostname ko apni dev files (JS, hot reload) deta hai jis pe woh start hua ho. `npm run dev` `localhost`
   pe start hota hai, to `127.0.0.1` wala page khali (white) rehta hai.
3. Browser mein **`http://127.0.0.1:3000/keystatic/setup`** kholein (`localhost` nahi, `127.0.0.1` likhein).
4. **Keystatic Setup** page khulega (lamba page hai, neeche scroll karein). Wahan:
   - **Deployed App URL:** `https://hashir-portfolio-pink.vercel.app` likhein (is se live callback URL khud add
     ho jata hai).
   - **GitHub organization (if any):** khali chhorein (app aapke personal account mein banegi).
   - **Create GitHub App** dabayein.
5. GitHub khulega. App ka naam dikhayega (chahein to badal lein) aur **Create GitHub App** se confirm karein.
6. GitHub wapas Keystatic pe le aayega. Keystatic ab aapse app ko **install** karne ko kahega. Install karte waqt
   **Only select repositories** chunein aur sirf `Mhashir05/hashir-portfolio` select karein.
7. Ab project folder mein ek nayi **`.env`** file ban chuki hogi. Isi mein generated env vars hain:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`

   Yeh secrets hain. Inhe kabhi commit na karein (`.env*` pehle se `.gitignore` mein hai), aur chat ya screenshot
   mein share na karein.
8. Setup ho gaya. `.env.local` se `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` wali line hata dein, dev server band karein
   aur aam `npm run dev` se chalayein, taake local dev phir se local mode mein chale (local edits GitHub pe commit
   na hon).

## 2. Vercel env vars aur callback URL

1. Vercel → project **hashir-portfolio** → **Settings** → **Environment Variables**.
   (CLI se bhi ho sakta hai: `npx vercel login`, `npx vercel link --project hashir-portfolio`, phir har naam ke
   liye `npx vercel env add <NAME> production`. `vercel link` `.env.local` mein `VERCEL_OIDC_TOKEN` likh deta hai;
   woh bhi secret hai aur git-ignored hai.)
2. Yeh 4 naam add karein. Values `.env` file se copy karein. Environment: **Production**.
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
3. GitHub → **Settings** → **Developer settings** → **GitHub Apps** → apni app → **Edit**.
4. **Callback URL** list check karein. Yeh URL wahan hona chahiye (agar step 1.4 mein Deployed App URL diya tha
   to pehle se hoga). Na ho to **Add callback URL** daba kar add karein, `127.0.0.1` wala URL rehne dein:

   ```
   https://hashir-portfolio-pink.vercel.app/api/keystatic/github/oauth/callback
   ```

   Phir **Save changes**.
5. Vercel → **Deployments** → latest production deployment → **⋯** → **Redeploy**.
   `NEXT_PUBLIC_...` wala variable build ke waqt code mein jaata hai, is liye redeploy zaroori hai.

Agar env vars missing hon to `/keystatic` crash nahi hota. Woh "The content admin is not configured yet"
message dikhata hai aur missing naam batata hai. Public site par koi asar nahi hota.

## 3. Live site pe login

1. `https://hashir-portfolio-pink.vercel.app/keystatic` kholein.
2. **Log in with GitHub** dabayein.
3. Pehli baar GitHub permission maangega. **Authorize** karein.
4. Dashboard khul jayega (Home, Work, Career sections).

Sirf woh GitHub accounts edit kar sakte hain jinke paas repo ka write access hai.

## 4. Roz ke kaam

Har edit ke baad **Save** dabana zaroori hai. Live site pe Save = ek commit `main` pe → Vercel build →
**aam taur pe 1–3 minute** mein live site pe dikhta hai. Vercel → Deployments mein progress dekh sakte hain.

### Project edit karna
1. Sidebar → **Projects** → project pe click.
2. Text badlein (Title, Summary, Stack, URLs, Status, Order).
3. **Save**.

### Naya project screenshot ke saath add karna
1. **Projects** → **+** (Add).
2. **Title** likhein. Slug khud ban jayega (jaise `my-new-app`). Slug baad mein mat badlein.
3. Label, Summary, Categories (Web / Cloud/DevOps / AI), Stack mein chips **Add** se dalein.
4. **Screenshot** → **Choose file** → landscape image (WebP ya PNG, takreeban 1600 × 1000).
   File `public/projects/<slug>/screenshot.webp` pe save hogi.
5. Live URL / GitHub URL (optional), **Order** (chhota number = pehle dikhega).
6. **Create** / **Save**.

### Skills edit karna
1. **Skills** → kisi group pe click (jaise Frontend).
2. Chip pe click kar ke text badlein, ya **Add** se naya chip. Chip delete karne ke liye uske saath wala button.
3. Dialog mein **Done**, phir upar **Save**.

### CV PDF replace karna
1. **CV** → **Resume PDF** → **Choose file** → nayi PDF.
2. **Save**. File hamesha `/resume.pdf` pe hi rehti hai, to purane links bhi kaam karte rahenge.

### Certificate add karna
1. **Certificates** → **+**.
2. Title, Issuer, Date.
3. **Certificate PDF** → PDF chunein.
4. **Preview image** → certificate ke pehle page ki landscape image (WebP/PNG, takreeban 1080 × 768).
   Asaan tareeqa: PDF khol kar pehle page ka screenshot lein.
5. **Order**, phir **Save**. Files `public/certificates/<slug>/` mein save hoti hain.

### Experience entry add karna
1. **Experience** → **+**.
2. Role, Company, Location or work mode (Karachi / Remote), Start date, End date (abhi chal raha ho to khali
   chhorein: site "Present" dikhayegi), Highlights (bullet points).
3. **Order** (1 = sab se upar), phir **Save**.
4. Education bhi bilkul isi tarah (sirf saal dikhta hai).

### Do laptops ka rule
Live CMS se edit karne ke baad laptop pe kaam shuru karne se pehle hamesha `git pull` karein, warna conflict ho
sakta hai.

## 5. Agar kuch toot jaye

1. **Chhoti ghalti (typo):** Keystatic mein entry kholein, theek karein, **Save**.
2. **Edit wapas lena (Git se):**
   1. GitHub → repo → **Commits** → Keystatic wala commit dhoondein aur uska hash copy karein.
   2. Laptop pe: `git checkout main`, `git pull`, `git revert <hash>`, `git push`.
   3. Vercel khud naya deploy karega (1–3 minute).
3. **Site foran theek karni ho (Vercel):** Vercel → **Deployments** → pichla theek wala deployment → **⋯** →
   **Promote to Production** (Instant Rollback). Yeh fauran purana version live kar deta hai. Phir bhi Git mein
   revert (step 2) karein, warna agla commit wohi ghalti dobara deploy kar dega.
4. **Build fail ho jaye:** Vercel purana deployment live rakhta hai, site band nahi hoti. Vercel → Deployments
   → failed build → **Build Logs** padhein, entry theek karein ya revert karein.
5. **Branch protection:** agar GitHub pe `main` ke liye "Require a pull request" protection lagayein, to Keystatic
   `main` pe commit nahi kar payega. Ya to woh rule na lagayein, ya Keystatic ko alag branch pe chalana hoga
   (pehle mujh se baat karein).
