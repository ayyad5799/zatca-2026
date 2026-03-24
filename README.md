# 🧾 نظام الفواتير الضريبية — ZATCA

## هيكل الملفات (ارفعهم كلهم على GitHub)

```
zatca-github/
├── api/
│   └── serve.js          ← خادم الحماية (لا تعدل فيه)
├── public/
│   └── index.html        ← النظام كاملاً
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

---

## بعد الرفع على GitHub — اربطه بـ Vercel

1. روح vercel.com → Add New → Project
2. اختار المستودع ده
3. اضغط Deploy

## غيّر كلمة المرور (مهم!)

في Vercel → Settings → Environment Variables:

| المتغير | القيمة |
|---------|--------|
| `APP_USERNAME` | اسم المستخدم |
| `APP_PASSWORD` | كلمة المرور الجديدة |

ثم Redeploy.

---

كلمة المرور الافتراضية: `admin123`
