# מדריך פריסה - מערכת חתימה דיגיטלית

## 🚀 פריסה מהירה ב-Railway

### 📋 צעדים:

1. **היכנס ל-Railway:**
   - לך ל: https://railway.app
   - היכנס עם GitHub

2. **צור פרויקט חדש:**
   - לחץ על "New Project"
   - בחר "Deploy from GitHub repo"
   - בחר את הפרויקט שלך

3. **הגדר משתני סביבה:**
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_TO=your-email@gmail.com
   PORT=5000
   NODE_ENV=production
   ```

4. **הגדר Build Command:**
   ```
   npm run setup
   ```

5. **הגדר Start Command:**
   ```
   npm start
   ```

6. **חכה לפריסה** (2-3 דקות)

7. **קבל את הקישור** מ-Railway

---

## 🌐 פריסה ב-Vercel (Frontend) + Railway (Backend)

### Frontend ב-Vercel:

1. **היכנס ל-Vercel:**
   - לך ל: https://vercel.com
   - היכנס עם GitHub

2. **צור פרויקט חדש:**
   - בחר את הפרויקט שלך
   - הגדר:
     - **Framework Preset:** Other
     - **Build Command:** `cd client && npm install && npm run build`
     - **Output Directory:** `client/dist`
     - **Install Command:** `npm install`

3. **הגדר Environment Variables:**
   ```
   VITE_API_URL=https://your-railway-app.railway.app
   ```

### Backend ב-Railway:

1. **פרוס את השרת** כמו למעלה
2. **קבל את הקישור** מ-Railway
3. **עדכן את VITE_API_URL** ב-Vercel

---

## 🔗 קישורים לבדיקה:

### לאחר הפריסה:
- **Frontend:** https://your-app.vercel.app
- **Backend:** https://your-app.railway.app
- **API Test:** https://your-app.railway.app/api/test-email

### קישור לשיתוף:
```
https://your-app.vercel.app/sign/[session-id]
```

---

## 📧 הגדרת מייל:

### Gmail App Password:
1. היכנס ל-Google Account
2. לך ל-Security → 2-Step Verification
3. לך ל-App passwords
4. צור סיסמה חדשה עבור "Mail"
5. העתק את הסיסמה בת 16 תווים

### עדכן ב-Railway:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
EMAIL_TO=your-email@gmail.com
```

---

## 🧪 בדיקת המערכת:

1. **בדוק את הקישור הראשי:**
   ```
   https://your-app.vercel.app
   ```

2. **העלה מסמך Word**

3. **קבל לינק לשיתוף**

4. **בדוק חתימה דיגיטלית**

5. **וודא שהמייל נשלח**

---

## 🆘 פתרון בעיות:

### אם הפריסה נכשלת:
1. בדוק שה-`package.json` מכיל את כל התלויות
2. וודא שה-`.env` מוגדר נכון
3. בדוק שה-build command נכון

### אם המייל לא נשלח:
1. בדוק את App Password
2. וודא ש-2FA מופעל
3. בדוק את כתובת המייל

### אם הקישור לא עובד:
1. בדוק שה-CORS מוגדר נכון
2. וודא שה-API URL נכון
3. בדוק שה-proxy מוגדר נכון

---

## 📝 הערות חשובות:

- **הקישור המקומי** (`localhost`) עובד רק במחשב שלך
- **צריך לפרוס** כדי שאחרים יוכלו לגשת
- **Railway חינמי** ל-500 שעות בחודש
- **Vercel חינמי** ל-100GB bandwidth

---

## 🎯 סיכום:

1. **פרוס ב-Railway** (הכי מהיר)
2. **קבל קישור** כמו: `https://your-app.railway.app`
3. **שלח למרצה** את הקישור הזה
4. **בדוק שהכל עובד** לפני השליחה
