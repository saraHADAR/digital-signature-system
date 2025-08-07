# הוראות התקנה והפעלה - מערכת חתימה דיגיטלית

## דרישות מערכת
- Node.js (גרסה 16 ומעלה)
- npm או yarn
- חשבון Gmail עם App Password

## שלב 1: התקנת התלויות

```bash
# התקנת התלויות הראשיות
npm install

# התקנת תלויות לכל הפרויקטים
npm run install-all
```

## שלב 2: הגדרת משתני הסביבה

1. צור קובץ `.env` בתיקיית `server`:

```bash
cd server
copy env.example .env
```

2. ערוך את הקובץ `.env` עם הפרטים שלך:

```env
# Email Configuration - הגדרות מייל
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_TO=recipient@gmail.com

# Server Configuration - הגדרות שרת
PORT=5000
NODE_ENV=development

# Frontend URL - כתובת הקליינט
CLIENT_URL=http://localhost:5173
```

## שלב 3: הגדרת Gmail App Password

1. עבור לחשבון Google שלך
2. הפעל 2-Factor Authentication
3. עבור ל-"App passwords" 
4. צור App Password חדש לאפליקציה
5. השתמש בסיסמה זו ב-`EMAIL_PASS`

## שלב 4: הרצת המערכת

### אופציה 1: הרצה מהירה (מומלצ לבדיקה):
```bash
# בנייה והרצה בפעולה אחת
npm run setup
npm run start
```

זה יריץ את כל המערכת על פורט 5000 בלבד.
- **דף העלאה**: http://localhost:5000
- **API**: http://localhost:5000/api/*

### אופציה 2: הרצה במצב פיתוח:
```bash
npm run dev
```

זה יריץ:
- שרת Backend על פורט 5000
- קליינט React על פורט 5173 (עם Hot Reload)

### אופציה 3: הרצה נפרדת:

#### שרת בלבד:
```bash
npm run server
```

#### קליינט בלבד:
```bash
npm run client
```

## שלב 5: גישה למערכת

### במצב הרצה מהירה:
- **דף העלאת מסמכים**: http://localhost:5000
- **API השרת**: http://localhost:5000/api/health

### במצב פיתוח:
- **דף העלאת מסמכים**: http://localhost:5173
- **API השרת**: http://localhost:5000/api/health

## בדיקת תקינות

1. פתח http://localhost:5173
2. העלה קובץ Word או PDF
3. תקבל קישור לחתימה
4. פתח את הקישור בכרטיסייה חדשה
5. חתום על המסמך
6. בדוק שהמייל נשלח

## פתרון בעיות נפוצות

### שגיאת התחברות למייל
- וודא שהפעלת 2FA ב-Gmail
- וודא שיצרת App Password נכון
- בדוק שהכתובות במשתני הסביבה נכונות

### שגיאת CORS
- וודא ש-CLIENT_URL ב-.env נכון
- בדוק שהפורטים נכונים (5000 לשרת, 5173 לקליינט)

### קבצים לא נטענים
- בדוק שתיקיית `server/uploads` קיימת
- וודא הרשאות כתיבה לתיקייה

### שגיאות חתימה
- נקה cache של הדפדפן
- וודא שהחתימה לא ריקה לפני השליחה

## מבנה הפרויקט

```
digital-signature-system/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── pages/         # דפי האפליקציה
│   │   ├── App.jsx        # רכיב ראשי
│   │   └── main.jsx       # נקודת כניסה
│   ├── index.html         # HTML ראשי
│   └── package.json       # תלויות קליינט
├── server/                # Node.js Backend
│   ├── index.js           # שרת ראשי
│   ├── uploads/           # תיקיית קבצים זמניים
│   ├── .env               # משתני סביבה
│   └── package.json       # תלויות שרת
├── package.json           # הגדרות פרויקט ראשיות
└── README.md              # תיעוד כללי
```

## הערות חשובות

1. **אבטחה**: הקבצים נמחקים אוטומטית אחרי 24 שעות או אחרי שליחת המייל
2. **גבולות**: מקסימום 10MB לקובץ
3. **תמיכה**: Word (.doc, .docx) ו-PDF בלבד
4. **זמן תוקף**: כל קישור תקף ל-24 שעות
5. **חתימה**: ניתן לחתום רק פעם אחת על כל מסמך

## פקודות נוספות

```bash
# בניית הקליינט לפרודקשן
npm run build

# הרצה בפרודקשן
npm start

# בדיקת בריאות השרת
curl http://localhost:5000/api/health
```