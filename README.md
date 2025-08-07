# Digital Signature System

מערכת לחתימה דיגיטלית על מסמכי Word עם שליחה אוטומטית במייל.

## תכונות
- העלאת מסמכי Word
- חתימה דיגיטלית על המסמך
- שליחה אוטומטית במייל
- ממשק משתמש מודרני ונוח

## התקנה והרצה

1. התקנת תלויות:
```bash
npm run install-all
```

2. הגדרת משתני סביבה:
צור קובץ `.env` בתיקיית `server` עם הפרטים הבאים:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_TO=recipient@gmail.com
PORT=5000
```

3. הרצת המערכת:
```bash
npm run dev
```

## טכנולוגיות
- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express, Multer
- **חתימה**: Canvas API, PDF-lib
- **מייל**: Nodemailer

## מבנה הפרויקט
```
├── client/          # React frontend
├── server/          # Node.js backend
├── shared/          # קבצים משותפים
└── docs/            # תיעוד
```