הבע# התקנה והרצה מהירה ⚡

## שלב 1: התקנה אוטומטית
```bash
# Windows
install.bat

# Linux/Mac  
chmod +x install.sh
./install.sh
```

## שלב 2: הגדרת מייל
ערוך את הקובץ `server/.env`:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_TO=recipient@gmail.com
```

## שלב 3: הרצה
```bash
# בנייה והרצה
npm run setup
npm run start
```

## שלב 4: בדיקה
1. פתח: http://localhost:5000
2. העלה קובץ Word/PDF
3. העתק את הקישור לכרטיסייה חדשה
4. חתום על המסמך
5. בדוק שהמייל הגיע

---

## פתרון בעיות מהיר

### דף לבן בקישור החתימה?
```bash
npm run build
npm run start
```

### שגיאה 500 בחתימה?
1. **בדוק הגדרות מייל**:
   - פתח: http://localhost:5000/api/test-email
   - אם יש שגיאה - ערוך את `server/.env`

2. **בדוק את הקונסול** (חלון הטרמינל):
   - חפש הודעות עם ❌ או ⚠️
   - בדוק אם יש "Email configured: ❌ No"

### שגיאות מייל?
- **Gmail App Password**: לא סיסמה רגילה!
- **2FA חובה**: הפעל ב-Gmail Settings
- **כתובות נכונות**: בדוק ב-.env
- **בדיקה מהירה**: http://localhost:5000/api/test-email

### שגיאות התקנה?
```bash
npm cache clean --force
npm run install-all
```

---

**💡 טיפ**: השתמש ב-`npm run dev` לפיתוח עם Hot Reload