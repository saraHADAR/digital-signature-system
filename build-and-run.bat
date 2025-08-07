@echo off
echo ================================================
echo    מערכת חתימה דיגיטלית - בנייה והרצה
echo ================================================
echo.

echo [1/4] התקנת תלויות...
call npm run install-all
if errorlevel 1 (
    echo ❌ שגיאה בהתקנת תלויות
    pause
    exit /b 1
)

echo.
echo [2/4] בניית הקליינט...
cd client
call npm run build
if errorlevel 1 (
    echo ❌ שגיאה בבניית הקליינט
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [3/4] בדיקת קובץ הגדרות...
if not exist "server\.env" (
    echo ⚠️  לא נמצא קובץ .env בתיקיית server
    echo יוצר קובץ מהתבנית...
    copy "server\env.example" "server\.env"
    echo.
    echo ❗ חשוב: ערוך את הקובץ server\.env עם הפרטים שלך לפני ההרצה!
    echo לחץ Enter כדי להמשיך...
    pause >nul
)

echo.
echo [4/4] מריץ את המערכת...
echo 🚀 השרת יתחיל על http://localhost:5000
echo 🌐 הקליינט זמין על http://localhost:5000
echo.
call npm run server