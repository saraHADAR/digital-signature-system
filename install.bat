@echo off
echo ================================================
echo    מערכת חתימה דיגיטלית - התקנה אוטומטית
echo ================================================
echo.

echo [1/5] בדיקת Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js לא מותקן! אנא התקן Node.js מ-https://nodejs.org
    pause
    exit /b 1
) else (
    echo ✅ Node.js מותקן
)

echo.
echo [2/5] התקנת תלויות ראשיות...
call npm install
if errorlevel 1 (
    echo ❌ שגיאה בהתקנת תלויות ראשיות
    pause
    exit /b 1
)

echo.
echo [3/5] התקנת תלויות שרת...
cd server
call npm install
if errorlevel 1 (
    echo ❌ שגיאה בהתקנת תלויות שרת
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [4/5] התקנת תלויות קליינט...
cd client
call npm install
if errorlevel 1 (
    echo ❌ שגיאה בהתקנת תלויות קליינט
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [5/5] יצירת קובץ הגדרות...
if not exist "server\.env" (
    copy "server\env.example" "server\.env"
    echo ✅ נוצר קובץ .env בתיקיית server
    echo.
    echo ⚠️  חשוב: ערוך את הקובץ server\.env עם הפרטים שלך:
    echo    - EMAIL_USER: כתובת Gmail שלך
    echo    - EMAIL_PASS: App Password מ-Gmail
    echo    - EMAIL_TO: כתובת המייל לקבלת מסמכים חתומים
) else (
    echo ✅ קובץ .env כבר קיים
)

echo.
echo ================================================
echo               ההתקנה הושלמה בהצלחה! 🎉
echo ================================================
echo.
echo השלבים הבאים:
echo 1. ערוך את הקובץ server\.env עם הפרטים שלך
echo 2. הגדר App Password ב-Gmail (ראה SETUP.md)
echo 3. הרץ את המערכת עם: npm run dev
echo.
echo לתיעוד מלא: ראה SETUP.md
echo.
pause