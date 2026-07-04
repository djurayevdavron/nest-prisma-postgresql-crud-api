# NestJS REST API with Prisma 7, PostgreSQL, Validation and Relations

This project was built using NestJS 11, Prisma ORM 7, and PostgreSQL.  
| Ushbu loyiha NestJS 11, Prisma ORM 7 va PostgreSQL yordamida yaratildi.

---

## Features | Imkoniyatlar

- Full CRUD operations for Users | User uchun to'liq CRUD amallari
- Full CRUD operations for Products | Product uchun to'liq CRUD amallari
- Request validation using class-validator | class-validator yordamida validatsiya
- PostgreSQL database integration | PostgreSQL ma'lumotlar bazasi bilan integratsiya
- Prisma ORM integration | Prisma ORM integratsiyasi
- Prisma Studio support | Prisma Studio qo'llab-quvvatlashi
- Prisma Visualizer support | Prisma Visualizer qo'llab-quvvatlashi
- One-to-Many relationship between User and Product | User va Product jadvallari orasida One-to-Many bog'lanish
- Global ValidationPipe support | Global ValidationPipe ishlatilgan
- Error handling with NotFoundException | NotFoundException orqali xatolarni boshqarish
- ParseIntPipe validation for route parameters | Route parametrlari uchun ParseIntPipe ishlatilgan

---

## Technologies Used | Ishlatilgan texnologiyalar

- NestJS v11
- Prisma ORM 7
- PostgreSQL
- TypeScript
- Postman
- Prisma Studio
- Prisma Visualizer
- class-validator
- class-transformer
- pg
- @prisma/adapter-pg

---

## Required Packages | Kerakli kutubxonalar

```bash
npm install prisma @prisma/client
npm install pg @prisma/adapter-pg
npm install class-validator class-transformer
```

---

## Database Relationship | Ma'lumotlar bazasi bog'lanishi

One User can have multiple Products.  
| Bitta User bir nechta Productga ega bo'lishi mumkin.

```text
User (1) --------< Product (N)
```

---

## API Endpoints | API Endpointlari

## Users | Foydalanuvchilar

| Method | Endpoint | Description | Tavsif |
|--------|----------|-------------|--------|
| GET | `/users` | Get all users | Barcha userlarni olish |
| GET | `/users/:id` | Get user by id | Userni ID orqali olish |
| POST | `/users` | Create new user | Yangi user yaratish |
| PATCH | `/users/:id` | Update user | Userni yangilash |
| DELETE | `/users/:id` | Delete user | Userni o'chirish |

---

## Products | Mahsulotlar

| Method | Endpoint | Description | Tavsif |
|--------|----------|-------------|--------|
| GET | `/products` | Get all products | Barcha productlarni olish |
| GET | `/products/:id` | Get product by id | Productni ID orqali olish |
| POST | `/products` | Create new product | Yangi product yaratish |
| PATCH | `/products/:id` | Update product | Productni yangilash |
| DELETE | `/products/:id` | Delete product | Productni o'chirish |

---

## Validation Rules | Validatsiya qoidalari

### User Validation | User validatsiyasi

#### Name | Ism

- Required | Majburiy
- Minimum length: 3 | Minimal uzunligi: 3
- Maximum length: 30 | Maksimal uzunligi: 30
- Only letters and spaces allowed | Faqat harflar va bo'sh joylarga ruxsat beriladi

#### Email

- Required | Majburiy
- Must be valid email format | To'g'ri email formatida bo'lishi kerak
- Maximum length: 100 | Maksimal uzunligi: 100

---

### Product Validation | Product validatsiyasi

#### Name | Nomi

- Required | Majburiy
- Minimum length: 2 | Minimal uzunligi: 2
- Maximum length: 50 | Maksimal uzunligi: 50

#### Price | Narxi

- Required | Majburiy
- Must be positive number | Musbat son bo'lishi kerak
- Minimum value: 1 | Minimal qiymati: 1
- Maximum value: 1000000 | Maksimal qiymati: 1000000

#### User ID

- Required | Majburiy
- Must be integer | Butun son bo'lishi kerak
- Must be positive | Musbat bo'lishi kerak
- Minimum value: 1 | Minimal qiymati: 1

---

## Environment Variables | Muhit o'zgaruvchilari

Create `.env` file in project root.  
| Loyihaning asosiy papkasida `.env` fayl yarating.

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/nest_prisma_db?schema=public"
```

---

## Installation | O'rnatish

Install dependencies:  
| Kutubxonalarni o'rnating:

```bash
npm install
```

---

## Prisma Commands | Prisma buyruqlari

Generate Prisma Client | Prisma Client yaratish

```bash
npx prisma generate
```

Run migrations | Migratsiyalarni ishga tushirish

```bash
npx prisma migrate dev
```

Open Prisma Studio | Prisma Studio'ni ochish

```bash
npx prisma studio
```

Check Prisma version | Prisma versiyasini tekshirish

```bash
npx prisma -v
```

---

## Run Project | Loyihani ishga tushirish

Development mode | Dasturlash rejimi

```bash
npm run start:dev
```

Production build | Production build

```bash
npm run build
npm run start:prod
```

---

## Screenshots | Screenshotlar

### Users CRUD | User CRUD

![Create User](screenshots/users/01-post-user-success.png)

![Validation Error User](screenshots/users/02-post-user-validation-error.png)

![Get All Users](screenshots/users/03-get-all-users.png)

![Get User By ID](screenshots/users/04-get-user-by-id.png)

![Update User](screenshots/users/05-update-user.png)

![Delete User](screenshots/users/06-delete-user.png)

![User Not Found](screenshots/users/07-user-not-found.png)

---

### Products CRUD | Product CRUD

![Create Product](screenshots/products/01-post-product-success.png)

![Validation Error Product](screenshots/products/02-product-validation-error.png)

![Get All Products](screenshots/products/03-get-all-products.png)

![Get Product By ID](screenshots/products/04-get-product-by-id.png)

![Update Product](screenshots/products/05-update-product.png)

![Delete Product](screenshots/products/06-delete-product.png)

![Product Not Found](screenshots/products/07-product-not-found.png)

---

### Prisma Studio | Prisma Studio

#### User Table | User jadvali

![Prisma User Table](screenshots/prisma/01-prisma-user-table.png)

#### Product Table | Product jadvali

![Prisma Product Table](screenshots/prisma/02-prisma-product-table.png)

#### User Product Relation | User va Product bog'lanishi

![User Product Relation](screenshots/prisma/03-user-product-relation.png)

---

## Sample Data | Namunaviy ma'lumotlar

### Users | Foydalanuvchilar

- Jurayev Davron
- Ubaydullayev Baxtiyor
- Abdullayev Sanjar
- Salihov Ikrom
- Mirodilov Dilshod
- Abdullayeva Zilola

### Products | Mahsulotlar

- Samsung S25 Ultra
- LG Microwave
- Panasonic Electric Shaver
- LG Smart TV 55 Inch
- Huawei Watch GT 6
- iPhone 17 Pro
- Xiaomi 15 Ultra

---

## Author | Muallif

**Davron Jurayev**