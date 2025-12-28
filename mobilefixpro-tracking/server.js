const express = require('express')
const sqlite3 = require('sqlite3').verbose()
const { v4: uuidv4 } = require('uuid')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3000

const db = new sqlite3.Database('./repairs.db')

// إنشاء الجدول
db.run(`
  CREATE TABLE IF NOT EXISTS repairs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT,
    device_name TEXT,
    status TEXT,
    tracking_token TEXT UNIQUE,
    created_at TEXT,
    updated_at TEXT
  )
`)

app.get('/track/:token', (req, res) => {
  const token = req.params.token

  db.get(
    'SELECT * FROM repairs WHERE tracking_token = ?',
    [token],
    (err, row) => {
      if (!row) {
        return res.send('<h3>رمز تتبع غير صالح</h3>')
      }

      res.send(`
        <html lang="ar" dir="rtl">
        <head>
          <meta charset="UTF-8" />
          <title>تتبع حالة الجهاز</title>
          <style>
            body { font-family: Arial; background:#f5f5f5; padding:20px }
            .box { background:#fff; padding:20px; max-width:400px; margin:auto; border-radius:8px }
            h2 { text-align:center }
          </style>
        </head>
        <body>
          <div class="box">
            <h2>حالة جهازك</h2>
            <p><strong>العميل:</strong> ${row.customer_name}</p>
            <p><strong>الجهاز:</strong> ${row.device_name}</p>
            <p><strong>الحالة:</strong> ${row.status}</p>
            <p><strong>آخر تحديث:</strong> ${row.updated_at}</p>
          </div>
        </body>
        </html>
      `)
    }
  )
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
