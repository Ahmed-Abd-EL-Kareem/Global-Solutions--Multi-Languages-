# شركة تطوير البرمجيات - Software Development Company

## 🇸🇦 العربية

### وصف المشروع

هذا المشروع هو موقع ويب احترافي لشركة تطوير البرمجيات، مبني باستخدام أحدث التقنيات لتقديم تجربة مستخدم مميزة ومتجاوبة. يتضمن الموقع صفحات متعددة تعرض خدمات الشركة، العملاء، والاتصال.

### المميزات الرئيسية

- **تصميم متجاوب**: يعمل بشكل مثالي على جميع الأجهزة
- **دعم متعدد اللغات**: العربية والإنجليزية والألمانية والفرنسية والماليزية والصينية
- **واجهة مستخدم حديثة**: باستخدام shadcn/ui و Tailwind CSS
- **أداء عالي**: مبني على Vite للتطوير السريع
- **قابلية التخصيص**: سهولة إضافة ميزات جديدة

### التقنيات المستخدمة

- **Vite** - أداة بناء سريعة
- **TypeScript** - برمجة آمنة النوع
- **React** - مكتبة واجهة المستخدم
- **shadcn/ui** - مكونات واجهة المستخدم
- **Tailwind CSS** - إطار عمل CSS

### هيكل الملفات

- `index.html` - نقطة الدخول HTML
- `vite.config.ts` - ملف إعدادات Vite
- `tailwind.config.js` - ملف إعدادات Tailwind CSS
- `package.json` - تبعيات NPM والنصوص البرمجية
- `src/app.tsx` - المكون الجذر للمشروع
- `src/main.tsx` - نقطة الدخول للمشروع
- `src/index.css` - إعدادات CSS الموجودة

### المكونات

- جميع مكونات shadcn/ui متوفرة مسبقاً في `@/components/ui`
- مكونات مخصصة في `src/components/`
- صفحات في `src/pages/`

### التطوير

- استيراد المكونات من `@/components/ui` في مكونات React
- تخصيص الواجهة من خلال تعديل إعدادات Tailwind
- إضافة الأنماط العامة إلى `src/index.css` أو إنشاء ملفات CSS جديدة حسب الحاجة

### ملاحظة

الرمز `@/` يشير إلى مجلد `src/`

---

## 🇺🇸 English

### Project Description

This project is a professional website for a software development company, built using the latest technologies to deliver an exceptional and responsive user experience. The website includes multiple pages showcasing the company's services, clients, and contact information.

### Key Features

- **Responsive Design**: Works perfectly on all devices
- **Multi-language Support**: Arabic, English, German, French, Malaysian, and Chinese
- **Modern UI**: Using shadcn/ui and Tailwind CSS
- **High Performance**: Built on Vite for fast development
- **Customizable**: Easy to add new features

### Technology Stack

- **Vite** - Fast build tool
- **TypeScript** - Type-safe programming
- **React** - UI library
- **shadcn/ui** - UI components
- **Tailwind CSS** - CSS framework

### File Structure

- `index.html` - HTML entry point
- `vite.config.ts` - Vite configuration file
- `tailwind.config.js` - Tailwind CSS configuration file
- `package.json` - NPM dependencies and scripts
- `src/app.tsx` - Root component of the project
- `src/main.tsx` - Project entry point
- `src/index.css` - Existing CSS configuration

### Components

- All shadcn/ui components are pre-downloaded and available at `@/components/ui`
- Custom components in `src/components/`
- Pages in `src/pages/`

### Development

- Import components from `@/components/ui` in your React components
- Customize the UI by modifying the Tailwind configuration
- Add global styles to `src/index.css` or create new CSS files as needed

### Note

The `@/` path alias points to the `src/` directory

---

## 🚀 الأوامر - Commands

### تثبيت التبعيات - Install Dependencies

```shell
pnpm i
```

### بدء المعاينة - Start Preview

```shell
pnpm run dev
```

### البناء - Build

```shell
pnpm run build
```
