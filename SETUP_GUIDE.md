# 🏫 School Management App — Setup Guide
## ကျောင်း စီမံခန့်ခွဲမှု Android APK ထုတ်နည်း

---

## အဆင့် ၁: Google Apps Script ပြင်ဆင်ခြင်း

### code.gs ထဲ doPost function ထည့်ပါ

1. Google Apps Script editor ဖွင့်ပါ
2. `android-config/doPost_add_to_code_gs.js` ဖိုင်ထဲက code ကို copy လုပ်ပါ
3. `code.gs` ထဲ paste လုပ်ပါ (အောက်ဆုံးမှာ)
4. **Deploy** → **New Deployment** နှိပ်ပါ
   - Type: Web App
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Deploy URL ကို မှတ်ထားပါ

---

## အဆင့် ၂: App URL ထည့်ပါ

`src/index.html` ဖိုင် ဖွင့်ပြီး ဒီ line ကို ရှာပါ:

```javascript
window.GAS_URL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
```

`YOUR_DEPLOYMENT_ID` နေရာမှာ သင်၏ Deployment URL ကို ထည့်ပါ။

**ဥပမာ:**
```javascript
window.GAS_URL = "https://script.google.com/macros/s/AKfycbxABC123.../exec";
```

---

## အဆင့် ၃: GitHub Repository တည်ဆောက်

```bash
# GitHub မှာ repository အသစ် create လုပ်ပါ
# ပြီးရင် ဒီ commands run ပါ:

git init
git add .
git commit -m "Initial commit - School Management App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/school-app.git
git push -u origin main
```

---

## အဆင့် ၄: APK Build အလိုအလျောက် ဆောင်ရွက်

GitHub ထဲ push လုပ်ပြီးသောအခါ:
1. Repository → **Actions** tab ကြည့်ပါ
2. **Build Android APK** workflow run နေသည်ကို မြင်ရမည်
3. ၁၀-၁၅ မိနစ်ကြာရင် ပြီးမည်
4. **Releases** section မှာ APK ကို download နိုင်သည်

---

## အဆင့် ၅: ဖုန်းထဲ Install

1. Release မှ `app-debug.apk` download ပါ
2. ဖုန်း Settings → Security → **Unknown sources** ဖွင့်ပါ
3. APK ကို tap ပြီး Install ပါ

---

## ❓ ဖြစ်တတ်သော ပြဿနာများ

### CORS Error ဖြစ်တဲ့အခါ
Google Apps Script deployment မှာ **"Anyone"** access ဖွင့်ထားကြောင်း အတည်ပြုပါ။

### Login မဝင်ရတဲ့အခါ
`window.GAS_URL` ကို မှန်ကန်စွာ ထည့်ထားသလားစစ်ပါ။

### Build Failed ဖြစ်တဲ့အခါ
GitHub Actions logs ကြည့်ပြီး error message ကို copy လုပ်ပြီး ပြပါ။

---

## 📁 Project Structure

```
school-app/
├── src/
│   ├── index.html          ← Main app (HTML+CSS+JS)
│   └── js/
│       ├── app1.js         ← JavaScript (original file 1)
│       ├── app2.js         ← JavaScript (original file 2)
│       └── app3.js         ← JavaScript (original file 3)
├── android-config/
│   └── doPost_add_to_code_gs.js  ← code.gs ထဲ ထည့်ရမည်
├── .github/workflows/
│   └── build-apk.yml       ← Auto APK builder
├── capacitor.config.json
└── package.json
```

---

## 🔄 နောင်တချိန် Update လုပ်နည်း

code ပြောင်းလဲပြီး:
```bash
git add .
git commit -m "Update: [မိမိပြောင်းလဲချက်]"
git push
```

GitHub Actions မှာ အလိုအလျောက် APK သစ် build မည်။
