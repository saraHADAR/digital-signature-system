#!/bin/bash

echo "================================================"
echo "    מערכת חתימה דיגיטלית - התקנה אוטומטית"
echo "================================================"
echo ""

echo "[1/5] בדיקת Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js לא מותקן! אנא התקן Node.js מ-https://nodejs.org"
    exit 1
else
    echo "✅ Node.js מותקן ($(node --version))"
fi

echo ""
echo "[2/5] התקנת תלויות ראשיות..."
if ! npm install; then
    echo "❌ שגיאה בהתקנת תלויות ראשיות"
    exit 1
fi

echo ""
echo "[3/5] התקנת תלויות שרת..."
cd server
if ! npm install; then
    echo "❌ שגיאה בהתקנת תלויות שרת"
    cd ..
    exit 1
fi
cd ..

echo ""
echo "[4/5] התקנת תלויות קליינט..."
cd client
if ! npm install; then
    echo "❌ שגיאה בהתקנת תלויות קליינט"
    cd ..
    exit 1
fi
cd ..

echo ""
echo "[5/5] יצירת קובץ הגדרות..."
if [ ! -f "server/.env" ]; then
    cp "server/env.example" "server/.env"
    echo "✅ נוצר קובץ .env בתיקיית server"
    echo ""
    echo "⚠️  חשוב: ערוך את הקובץ server/.env עם הפרטים שלך:"
    echo "   - EMAIL_USER: כתובת Gmail שלך"
    echo "   - EMAIL_PASS: App Password מ-Gmail"
    echo "   - EMAIL_TO: כתובת המייל לקבלת מסמכים חתומים"
else
    echo "✅ קובץ .env כבר קיים"
fi

echo ""
echo "================================================"
echo "              ההתקנה הושלמה בהצלחה! 🎉"
echo "================================================"
echo ""
echo "השלבים הבאים:"
echo "1. ערוך את הקובץ server/.env עם הפרטים שלך"
echo "2. הגדר App Password ב-Gmail (ראה SETUP.md)"
echo "3. הרץ את המערכת עם: npm run dev"
echo ""
echo "לתיעוד מלא: ראה SETUP.md"
echo ""