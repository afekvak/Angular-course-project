# 🚀 הוראות התקנה והרצה - TechHub PC Store

## 📋 דרישות מוקדמות

לפני התחלת העבודה, ודא שיש לך את הבאים מותקנים:

1. **Node.js** (v18 ומעלה)
   - בדיקה: `node --version` ו `npm --version`

2. **Angular CLI** (אופציונלי אך מומלץ)
   - התקנה: `npm install -g @angular/cli`
   


## 📥 שכפול הפרויקט מ-Git

### אפשרות 1: Clone מהמאגר (אם עלה ל-GitHub)

```bash
git clone https://github.com/USERNAME/minishop-angular.git
cd minishop-angular/minishop
```

### אפשרות 2: העתקה פיזית של התיקייה
- פשוט העתק את התיקייה `minishop` למחשב שלך

---

## ⚙️ התקנת Dependencies

כאשר אתה בתיקיית הפרויקט (`minishop`), הריצו:

```bash
npm install
```

**זה יתקין את כל החבילות הנדרשות כולל:**
- Angular 19
- RxJS
- TypeScript
- וכו'

⏱️ **זה עלול לקחת 2-5 דקות בהרצה הראשונה**

---

## 🏃 הרצת הפרויקט

### הרצה בדמוגרפיה (Development Mode)

```bash
npm start
```

או

```bash
ng serve
```

**פלט צפוי:**
```
✔ Compiled successfully.
✔ Compiled successfully.

✨ Compiled successfully! ✨

Watch mode enabled. Application bundle will be updated on change.

Local:   http://localhost:4200/
Public:  http://localhost:4200/
```

פתח את הדפדפן שלך בכתובת: **http://localhost:4200/**

---

## 🏗️ בנייה לייצור (Production Build)

```bash
npm run build
```

או

```bash
ng build --configuration production
```

קבצי הייצור יופקו לתיקייה `dist/minishop/`

---

## 🎯 מבנה הפרויקט

```
minishop/
├── src/
│   ├── app/
│   │   ├── layout/
│   │   │   ├── header/          ← Header Component
│   │   │   └── footer/          ← Footer Component
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── products/        ← Products Page
│   │   │   ├── product-details/ ← Product Details
│   │   │   ├── cart/            ← Cart Page
│   │   │   └── checkout/        ← Checkout
│   │   ├── components/
│   │   │   ├── product-card/
│   │   │   ├── product-list/
│   │   │   ├── cart-summary/
│   │   │   └── toast-container/
│   │   ├── core/
│   │   │   ├── models/          ← Interfaces
│   │   │   └── services/        ← Services
│   │   └── app.routes.ts        ← Routing
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
├── tsconfig.json
├── info.txt             ← דרישות הקורס
└── README.md
```

---

## 🧪 בדיקת הפרויקט

### הרצת Tests

```bash
npm test
```

או

```bash
ng test
```

---

## 🔧 פקודות שימושיות

| פקודה | תיאור |
|-------|-------|
| `npm start` | הרצה בדמוגרפיה (localhost:4200) |
| `npm run build` | בנייה לייצור |
| `npm test` | הרצת Unit Tests |
| `ng lint` | בדיקת Linting |
| `ng generate component NAME` | יצירת קומפוננטה חדשה |
| `npm install` | התקנת Dependencies |

---

## 🌐 גישה לאפליקציה

לאחר הרצת `npm start`, הנתיבים הזמינים:

- **`/`** - דף הבית
- **`/products`** - רשימת המוצרים
- **`/products/:id`** - פרטי המוצר
- **`/cart`** - סל הקניות
- **`/checkout`** - תשלום

---

## 🌙 מוד אפל

לחץ על כפתור ☀️/🌙 בחלק העליון כדי לעבור בין מוד בהיר לאפל.

---

## 📱 Responsive Design

הפרויקט מתאים אוטומטית ל:
- 📱 טלפונים (320px ומעלה)
- 📱 טאבלטים (768px ומעלה)
- 💻 מסכים רחבים (1024px ומעלה)

---

## ❌ פתרון בעיות נפוצות



### ❌ "Angular CLI not found"
```bash
npm install -g @angular/cli
```

### ❌ "node_modules missing"
```bash
npm install
```

### ❌ "SCSS compilation error"
- ודא שיש לך את הגרסה האחרונה של Node
- נסה: `npm install`

---

## 📝 עריכת הקוד

**Recommended IDE:**
- Visual Studio Code (מומלץ מאוד!)
- IntelliJ WebStorm
- VS 2022

**Extensions for VS Code:**
- Angular Language Service
- Prettier
- SCSS IntelliSense



## 📦 הגשת הפרויקט

### דרך Git:

```bash
# בתיקיית הפרויקט
git init
git add .
git commit -m "Initial commit - TechHub PC Store"
git branch -M main
git remote add origin https://github.com/USERNAME/minishop-angular.git
git push -u origin main
```



## ✅ בדיקה סופית

לאחר `npm start`, בדוק:

- ✅ הדפדפן נפתח ב-`http://localhost:4200/`
- ✅ דף הבית טוען בהצלחה
- ✅ ניתן ללחוץ על Products
- ✅ ניתן להוסיף מוצרים לעגלה
- ✅ הודעות Toast מופיעות
- ✅ Dark mode עובד
- ✅ הניווט עובד

