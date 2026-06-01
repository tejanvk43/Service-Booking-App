# ByteShop Computer Solutions — Backend API

NestJS backend for the ByteShop service booking and computer store application.

## Tech Stack

- **Runtime**: Node.js 20 + NestJS 11
- **Database**: PostgreSQL 16 + Prisma ORM
- **Auth**: JWT + OTP (bcrypt hashed, email delivery)
- **Email**: Nodemailer with branded HTML templates
- **Deploy**: Docker Compose (PostgreSQL + API + Nginx)

## Quick Start (Docker Compose)

```bash
# 1. Clone and navigate
cd "service booking app"

# 2. Copy env file and configure
cp .env.example .env
# Edit .env with your values (JWT_SECRET, SMTP credentials, etc.)

# 3. Start all services
docker compose up -d

# 4. Run migrations
docker compose exec api npx prisma db push

# 5. Seed database
docker compose exec api npx prisma db seed

# 6. API is ready at http://localhost/api
```

## Local Development (Without Docker)

```bash
# 1. Install dependencies
cd backend
npm install

# 2. Set up .env
cp .env.example .env
# Set DATABASE_URL to your local PostgreSQL

# 3. Generate Prisma client
npx prisma generate

# 4. Push schema to database
npx prisma db push

# 5. Seed data
npx prisma db seed

# 6. Start dev server
npm run start:dev
# API at http://localhost:3000/api
```

## API Endpoints

### Auth (Public)
| Method | Endpoint               | Description           |
|--------|------------------------|-----------------------|
| POST   | `/api/auth/send-otp`   | Send OTP to email     |
| POST   | `/api/auth/verify-otp` | Verify OTP, get tokens|
| POST   | `/api/auth/refresh`    | Refresh access token  |
| POST   | `/api/auth/logout`     | Logout (auth required)|

### Users (Auth Required)
| Method | Endpoint         | Description     |
|--------|------------------|-----------------|
| GET    | `/api/users/me`  | Get my profile  |
| PUT    | `/api/users/me`  | Update profile  |

### Services (Public)
| Method | Endpoint             | Description     |
|--------|----------------------|-----------------|
| GET    | `/api/services`      | List services   |
| GET    | `/api/services/:id`  | Get service     |

### Bookings (Auth Required)
| Method | Endpoint                    | Description      |
|--------|-----------------------------|------------------|
| POST   | `/api/bookings`             | Create booking   |
| GET    | `/api/bookings/my`          | My bookings      |
| PUT    | `/api/bookings/:id/cancel`  | Cancel booking   |

### Products (Public)
| Method | Endpoint                  | Description            |
|--------|---------------------------|------------------------|
| GET    | `/api/products`           | List products (paginated)|
| GET    | `/api/products/:id`       | Get product            |
| GET    | `/api/products/categories`| List categories        |

### Enquiries (Auth Required)
| Method | Endpoint           | Description        |
|--------|--------------------|--------------------|
| POST   | `/api/enquiries`   | Submit enquiry     |

### Banners (Public)
| Method | Endpoint         | Description     |
|--------|------------------|-----------------|
| GET    | `/api/banners`   | List banners    |

### Admin (Admin Only)
| Method | Endpoint                   | Description          |
|--------|----------------------------|----------------------|
| GET    | `/api/admin/bookings`      | All bookings         |
| PUT    | `/api/admin/bookings/:id`  | Update booking status|

## Environment Variables

| Variable             | Default                    | Description              |
|----------------------|----------------------------|--------------------------|
| `DATABASE_URL`       | -                          | PostgreSQL connection    |
| `JWT_SECRET`         | -                          | JWT signing secret       |
| `JWT_EXPIRY`         | `15m`                      | Access token expiry      |
| `REFRESH_EXPIRY_DAYS`| `7`                        | Refresh token days       |
| `SMTP_HOST`          | `smtp.gmail.com`           | SMTP server host         |
| `SMTP_PORT`          | `587`                      | SMTP server port         |
| `SMTP_USER`          | -                          | SMTP username            |
| `SMTP_PASS`          | -                          | SMTP password            |
| `SMTP_FROM`          | `ByteShop <noreply@...>`   | From address             |
| `NODE_ENV`           | `development`              | Environment              |
| `PORT`               | `3000`                     | API server port          |
| `CORS_ORIGIN`        | `*`                        | Allowed CORS origins     |

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── src/
│   ├── admin/             # Admin booking management
│   ├── auth/              # OTP auth + JWT
│   ├── banners/           # Banner management
│   ├── bookings/          # Booking CRUD
│   ├── common/            # Guards, filters, decorators
│   ├── enquiries/         # Product enquiries
│   ├── mail/              # Email service
│   ├── notifications/     # Push notifications
│   ├── prisma/            # Database service
│   ├── products/          # Product catalog
│   ├── services/          # Service listings
│   ├── users/             # User profiles
│   ├── app.module.ts      # Root module
│   └── main.ts            # Bootstrap
├── Dockerfile             # Multi-stage build
├── .dockerignore
└── package.json
```
