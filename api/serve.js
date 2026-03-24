const fs = require('fs');
const path = require('path');

// ══════════════════════════════════════════════════════
//  🔐 كلمة المرور — غيّرها من إعدادات Vercel
//  Settings → Environment Variables
//  APP_USERNAME  =  اسم المستخدم
//  APP_PASSWORD  =  كلمة المرور
// ══════════════════════════════════════════════════════
const USERNAME = process.env.APP_USERNAME || 'admin';
const PASSWORD = process.env.APP_PASSWORD || 'admin123';

module.exports = (req, res) => {

  // ── تحقق من Basic Auth ──
  const auth = req.headers['authorization'];

  if (!auth || !auth.startsWith('Basic ')) {
    res.setHeader('WWW-Authenticate', 'Basic realm="ZATCA Invoice System"');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(401).send(`
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>تسجيل الدخول — نظام الفواتير</title>
        <style>
          body { font-family: Arial, sans-serif; background: #052e16; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
          .box { background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2); border-radius: 16px; padding: 40px; text-align: center; color: #fff; }
          h1 { font-size: 20px; margin-bottom: 8px; }
          p { color: rgba(255,255,255,.6); font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="box">
          <div style="font-size:48px;margin-bottom:12px">🧾</div>
          <h1>نظام الفواتير الضريبية</h1>
          <p>🔒 يتطلب تسجيل الدخول</p>
        </div>
      </body>
      </html>
    `);
  }

  // فك تشفير بيانات الدخول
  const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf-8');
  const colonIdx = decoded.indexOf(':');
  const user = decoded.slice(0, colonIdx);
  const pass = decoded.slice(colonIdx + 1);

  if (user !== USERNAME || pass !== PASSWORD) {
    res.setHeader('WWW-Authenticate', 'Basic realm="ZATCA Invoice System"');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(401).send(`
      <html dir="rtl"><body style="font-family:Arial;text-align:center;padding:50px;background:#7f1d1d;color:#fff">
        <h2>❌ بيانات الدخول غير صحيحة</h2>
        <p><a href="/" style="color:#fca5a5">حاول مجدداً</a></p>
      </body></html>
    `);
  }

  // ── خدمة الملف ──
  const publicDir = path.resolve(__dirname, '../public');
  const urlPath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  const filePath = path.resolve(publicDir, '.' + urlPath);

  // حماية من path traversal
  if (!filePath.startsWith(publicDir)) {
    return res.status(403).send('ممنوع');
  }

  const finalPath = fs.existsSync(filePath) ? filePath : path.join(publicDir, 'index.html');

  const ext = path.extname(finalPath);
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css':  'text/css',
    '.js':   'application/javascript',
    '.json': 'application/json',
    '.ico':  'image/x-icon',
    '.png':  'image/png',
  };

  res.setHeader('Content-Type', mimeTypes[ext] || 'text/plain');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  return res.status(200).send(fs.readFileSync(finalPath));
};
