const express = require("express");
const app = express();
const PORT = process.env.PORT || 10000;

// بيانات تجريبية (لاحقًا نربطها بقاعدة بيانات)
const repairs = {
  "ABC123": {
    name: "iPhone 11",
    status: "قيد الإصلاح",
    price: "300 درهم",
    updated: "اليوم"
  },
  "XYZ789": {
    name: "Samsung S21",
    status: "جاهز للاستلام",
    price: "250 درهم",
    updated: "أمس"
  }
};

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.send("MobileFixPro Tracking Server is running ✅");
});

// صفحة التتبع عبر QR
app.get("/track/:id", (req, res) => {
  const id = req.params.id;
  const repair = repairs[id];

  if (!repair) {
    return res.send("<h2>❌ رقم التتبع غير موجود</h2>");
  }

  res.send(`
    <html>
      <head>
        <title>تتبع الصيانة</title>
        <meta charset="UTF-8" />
      </head>
      <body style="font-family: Arial; background:#f5f5f5; padding:20px">
        <h2>🔧 MobileFixPro</h2>
        <p><strong>الجهاز:</strong> ${repair.name}</p>
        <p><strong>الحالة:</strong> ${repair.status}</p>
        <p><strong>السعر:</strong> ${repair.price}</p>
        <p><strong>آخر تحديث:</strong> ${repair.updated}</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
