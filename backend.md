# Backend Architecture Guide — iRoidCRM

> Reference document for this project AND the starting template for every new Node.js + Express + Sequelize backend.
> When starting a new project, copy the patterns here exactly. Do not improvise the structure.

---

## Table of Contents

1. [Stack Overview](#1-stack-overview)
2. [Folder Structure](#2-folder-structure)
3. [Request Lifecycle (How Things Flow)](#3-request-lifecycle-how-things-flow)
4. [app.js — Entry Point Rules](#4-appjs--entry-point-rules)
5. [Server Checklist (Pre-Start Validation)](#5-server-checklist-pre-start-validation)
6. [Database — Connection & Sync Rules](#6-database--connection--sync-rules)
7. [Models — Data Type Rules](#7-models--data-type-rules)
8. [Error Handling — The Right Pattern](#8-error-handling--the-right-pattern)
9. [Routes & Middleware Stack](#9-routes--middleware-stack)
10. [Seeder Pattern](#10-seeder-pattern)
11. [Environment Variables (.env)](#11-environment-variables-env)
12. [Production Setup (HTTPS + SSL)](#12-production-setup-https--ssl)
13. [ES6 Modules & Babel](#13-es6-modules--babel)
14. [New Project Checklist](#14-new-project-checklist)

---

## 1. Stack Overview

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| ORM | Sequelize v6 |
| Database | MySQL (mysql2 driver) |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Validation | express-validator or Joi |
| File Uploads | Multer |
| API Docs | Swagger (swagger-jsdoc + swagger-ui-express) |
| Push Notifications | Firebase Admin SDK |
| ES6 Transpile | Babel (@babel/register) |
| Environment | dotenv |

---

## 2. Folder Structure

```
server/
├── app.js                        ← Entry point. HTTPS/HTTP server, middleware stack
├── serverChecklist.js            ← Pre-start validation (run before app starts)
├── package.json
├── .babelrc                      ← Babel config for ES6 import/export
├── .env                          ← Local environment variables (never commit)
│
├── models/
│   ├── connection.js             ← Sequelize instance + dbConnection()
│   ├── index.js                  ← All model imports + associations
│   ├── User.js
│   ├── Lead.js
│   ├── Task.js
│   └── ...                       ← One file per model
│
├── routes/
│   ├── index.js                  ← Mounts /api/v1, request timing middleware
│   └── api.js                    ← Aggregates all feature routes
│
├── seeder/
│   └── index.js                  ← Idempotent seed: users, templates, defaults
│
├── src/
│   ├── common/
│   │   ├── config/
│   │   │   ├── db.config.js      ← Database connection config (pool, charset, etc.)
│   │   │   ├── swagger.js        ← OpenAPI 3.0 spec
│   │   │   ├── multer.js         ← File upload config
│   │   │   └── firebase.js       ← Firebase Admin init
│   │   ├── constants/
│   │   │   ├── enums.js
│   │   │   ├── pipelineStages.js
│   │   │   └── index.js
│   │   ├── middleware/
│   │   │   ├── auth.js           ← JWT verify middleware
│   │   │   ├── errorHandler.js   ← Global error handler (see Section 8)
│   │   │   ├── auditLog.js       ← Intercepts responses for audit trail
│   │   │   ├── roleCheck.js      ← CEO vs Team authorization
│   │   │   ├── fieldLock.js      ← Prevent specific field edits
│   │   │   └── validate.js       ← Validation middleware wrapper
│   │   └── utils/
│   │       ├── errorException.js ← Exception class + HttpStatus + ValidationException
│   │       ├── response.js       ← Standardized API response helpers
│   │       └── pagination.js     ← Reusable pagination helper
│   │
│   ├── auth/                     ← Feature module (pattern for all modules)
│   │   ├── auth.controller.js
│   │   ├── auth.routes.js
│   │   ├── auth.service.js
│   │   ├── dtos/
│   │   │   └── auth.validation.js
│   │   └── resources/
│   │
│   ├── lead/
│   ├── task/
│   ├── company/
│   ├── contact/
│   ├── proposal/
│   ├── meeting/
│   ├── handover/
│   ├── template/
│   ├── notification/
│   ├── dashboard/
│   ├── ceo-reports/
│   ├── audit-log/
│   ├── activity/
│   ├── search/
│   ├── profile/
│   ├── trash/
│   └── fcm/
│       └── firebase-adminsdk.json  ← Service account key (never commit to git)
│
├── public/                       ← Static assets
└── uploads/                      ← User file uploads
```

---

## 3. Request Lifecycle (How Things Flow)

```
Client Request
     │
     ▼
app.js
  ├── express.static (public, uploads)
  ├── express.json + express.urlencoded
  ├── cors()
  ├── auditLog middleware (wraps res.json to log after response)
     │
     ▼
routes/index.js
  ├── Request timing middleware (logs duration)
  └── Mounts → /api/v1 → routes/api.js
                              │
                              ▼
                         routes/api.js
                           ├── Public: /auth → auth.routes.js
                           └── Protected (auth middleware first):
                               ├── /leads
                               ├── /tasks
                               ├── /companies
                               ├── /contacts
                               ├── /proposals
                               ├── /handovers
                               ├── /templates
                               ├── /meetings
                               ├── /dashboard
                               ├── /profile
                               ├── /notifications
                               ├── /ceo-reports
                               ├── /trash
                               ├── /search
                               ├── /audit-logs
                               └── /lead/csv.*
                                        │
                                        ▼
                                Feature Router (e.g. lead.routes.js)
                                  └── → Controller (lead.controller.js)
                                          └── → Service (lead.service.js)
                                                  └── → Model (Lead.js / Sequelize)
                                                          └── → MySQL Database
     │
     ▼ (errors bubble up via next(err))
errorHandler middleware (app.js last)
     │
     ▼
Client Response
```

---

## 4. app.js — Entry Point Rules

**Always follow this exact structure:**

```javascript
import dotenv from "dotenv";
dotenv.config();                        // MUST be first — before any other import

import express from "express";
import path from "path";
import fs from "fs";
import cors from "cors";
import { fileURLToPath } from "url";
import https from "https";
import routes from "./routes/index";
import { dbConnection } from "./models/connection";
import "./models/index";                // Load all models and associations
import swagger from "./src/common/config/swagger";
import errorHandler from "./src/common/middleware/errorHandler";
import auditLog from "./src/common/middleware/auditLog";
import seedDatabase from "./seeder/index";
import runChecklist from "./serverChecklist";

// Required for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Run pre-start checklist BEFORE anything else
runChecklist();

const app = express();
const port = process.env.PORT || 2002;

// Connect DB then seed
dbConnection().then(() => {
    seedDatabase();
});

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS — configure origin from env in production
app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    })
);

// Audit log — must come before routes
app.use(auditLog);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/", routes);
app.use("/api/documentation", swagger);

// Global error handler — MUST be last
app.use(errorHandler);

// Server startup
const isSecure = process.env.IS_SECURE === "true";

if (isSecure) {
    const options = {
        key: fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/privkey.pem`),
        cert: fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/cert.pem`),
        ca: [
            fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/cert.pem`),
            fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/fullchain.pem`),
        ],
    };
    https.createServer(options, app).listen(process.env.PORT, () => {
        console.log(`HTTPS server listening on => ${process.env.BASE_URL}:${process.env.PORT}`);
    });
} else {
    app.listen(port, "0.0.0.0", (err) => {
        if (err) return console.log("Server not connect...");
        console.log(`Listening on port: ${process.env.BASE_URL}:${process.env.PORT}`);
    });
}
```

**Rules:**
- `dotenv.config()` must be the very first line before any import that might use env vars
- `runChecklist()` runs immediately after imports — before DB, before server start
- `dbConnection().then(() => seedDatabase())` — seed only after DB is ready
- Error handler is the last `app.use()` always
- HTTPS branch reads SSL certs from `SSL_CERT_BASE_PATH` (set in .env)
- HTTP branch always binds to `0.0.0.0` for LAN/Docker access
- `__dirname` must be manually constructed in ES module files using `fileURLToPath`

---

## 5. Server Checklist (Pre-Start Validation)

Create `server/serverChecklist.js`. This runs before the server starts and aborts on any failure.

```javascript
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default function runChecklist() {
    console.log("Running Server Deployment Checklist...\n");

    const checklist = [];

    // 1. Check .env file exists
    const envPath = path.join(__dirname, ".env");
    if (!fs.existsSync(envPath)) {
        checklist.push("Missing .env file.");
    }

    // 2. Check required env keys
    const requiredEnvKeys = [
        "ENV",
        "BASE_URL",
        "CLIENT_URL",
        "IS_SECURE",
        "APP_URL_ADMIN",
        "APP_URL",
        "APP_NAME",
        "PORT",
        "SSL_CERT_BASE_PATH",
        "JWT_SECRET",
        "JWT_EXPIRES_IN",
        "NODE_ENV",
        "DB_HOST",
        "DB_PORT",
        "DB_USER",
        "DB_PASS",
        "DB_NAME",
        "DB_DIALECT",
        "MAIL_HOST",
        "MAIL_PORT",
        "MAIL_USER",
        "MAIL_PASS",
        "FIREBASE_SERVICE_ACCOUNT",
    ];

    const envContent = fs.existsSync(envPath)
        ? fs.readFileSync(envPath, "utf8").split("\n")
        : [];

    const presentKeys = envContent
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#") && line.includes("="))
        .map((line) => line.split("=")[0].trim());

    requiredEnvKeys.forEach((key) => {
        if (!presentKeys.includes(key)) {
            checklist.push(`ENV key missing: ${key}`);
        }
    });

    presentKeys.forEach((key) => {
        if (!requiredEnvKeys.includes(key)) {
            checklist.push(`Extra ENV key found (not in required list): ${key}`);
        }
    });

    // 3. Check uploads folder exists and is writable
    const uploadPath = path.join(__dirname, "uploads");
    if (!fs.existsSync(uploadPath)) {
        try {
            fs.mkdirSync(uploadPath, { recursive: true });
        } catch (err) {
            checklist.push(`Failed to create uploads folder: ${err.message}`);
        }
    }

    // 4. node_modules must exist
    if (!fs.existsSync(path.join(__dirname, "node_modules"))) {
        checklist.push("node_modules not found. Run `npm install`.");
    }

    // 5. package.json must have scripts
    const pkgPath = path.join(__dirname, "package.json");
    if (fs.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
        if (!pkg.scripts?.start) {
            checklist.push("Missing start script in package.json.");
        }
    } else {
        checklist.push("package.json not found.");
    }

    // 6. If IS_SECURE=true, verify SSL certs exist
    if (process.env.IS_SECURE === "true") {
        const sslBase = process.env.SSL_CERT_BASE_PATH;
        if (!sslBase) {
            checklist.push("IS_SECURE=true but SSL_CERT_BASE_PATH is not set.");
        } else {
            ["privkey.pem", "cert.pem", "fullchain.pem"].forEach((file) => {
                if (!fs.existsSync(path.join(sslBase, file))) {
                    checklist.push(`SSL cert missing: ${sslBase}/${file}`);
                }
            });
        }
    }

    if (checklist.length > 0) {
        console.log("\nChecklist FAILED with the following issues:\n");
        checklist.forEach((msg) => console.log(`  - ${msg}`));
        console.log("\nServer startup aborted. Fix the above issues.\n");
        process.exit(1);
    } else {
        console.log("All pre-checks passed. Starting the server...\n");
    }
}
```

**What it checks:**
- `.env` file exists
- All required env keys are present (and no extra unknown keys)
- `uploads/` folder exists or can be created
- `node_modules` present
- `package.json` has a `start` script
- SSL cert files exist when `IS_SECURE=true`

---

## 6. Database — Connection & Sync Rules

**models/connection.js:**

```javascript
import dbConfig from "../src/common/config/db.config";
import { Sequelize } from "sequelize";

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    pool: dbConfig.pool,
    logging: false,
    dialectOptions: dbConfig.dialectOptions,
    define: dbConfig.define,
});

export const dbConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log("MySQL Database connected successfully.");

        if (process.env.NODE_ENV === "development") {
            try {
                await sequelize.sync({ alter: { drop: false } });
            } catch {
                console.warn("alter sync failed — falling back to create-only sync.");
                await sequelize.sync({ force: false });
            }
        } else {
            await sequelize.sync({ force: false });
        }

        console.log("All models synced.");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

export default sequelize;
```

**src/common/config/db.config.js:**

```javascript
export default {
    HOST: process.env.DB_HOST,
    USER: process.env.DB_USER,
    PASSWORD: process.env.DB_PASS,
    DB: process.env.DB_NAME,
    dialect: process.env.DB_DIALECT || "mysql",
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
    dialectOptions: {
        charset: "utf8mb4",
    },
    define: {
        charset: "utf8mb4",
        collate: "utf8mb4_unicode_ci",
    },
};
```

**Rules:**
- Development: `alter: { drop: false }` — adds new columns without dropping existing ones
- Production: `force: false` — create tables only if they don't exist, never alter
- NEVER use `force: true` — it drops all tables
- NEVER use `alter: true` (without `drop: false`) in production — it can hit MySQL's 64-index-per-table limit
- `process.exit(1)` if DB authentication fails — do not let the server run without a DB

---

## 7. Models — Data Type Rules

**Golden Rule: Default to `DataTypes.TEXT`. Use `DataTypes.STRING` only when you have a strict, known maximum length.**

| Field Type | Use | When |
|---|---|---|
| `DataTypes.TEXT` | Names, descriptions, notes, URLs, addresses, reasons, summaries | Most text fields |
| `DataTypes.STRING(n)` | Fixed-format codes: currency (3), phone (20), status enums as strings | When length is truly fixed and small |
| `DataTypes.INTEGER` | IDs, counts, scores, whole numbers | |
| `DataTypes.DECIMAL(m, d)` | Money, percentages | |
| `DataTypes.BOOLEAN` | Flags | |
| `DataTypes.DATE` / `DataTypes.DATEONLY` | Timestamps / date-only | |
| `DataTypes.ENUM(...)` | Closed, fixed option sets | |
| `DataTypes.JSON` | Arrays, objects | |

**Why TEXT over STRING:**
- `STRING` defaults to `VARCHAR(255)` — emails, URLs, names can exceed 255 chars
- Changing `STRING` to `TEXT` later requires a migration
- `TEXT` has no length constraint and no performance difference for typical CRM data volumes
- If a field could ever hold a paragraph, URL, or formatted content — use `TEXT`

**Examples from this project:**

```javascript
// WRONG
requirementSummary: { type: DataTypes.STRING },
upworkJobUrl: { type: DataTypes.STRING },
notes: { type: DataTypes.STRING },

// CORRECT
requirementSummary: { type: DataTypes.TEXT, allowNull: true },
upworkJobUrl: { type: DataTypes.TEXT, allowNull: true },
notes: { type: DataTypes.TEXT, allowNull: true },

// OK as STRING — fixed short codes
currency: { type: DataTypes.STRING(3), allowNull: false, defaultValue: "USD" },
phone: { type: DataTypes.STRING(20), allowNull: true },
status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "New Lead" },
```

**Model file template:**

```javascript
import { DataTypes } from "sequelize";
import sequelize from "./connection";

const ModelName = sequelize.define(
    "ModelName",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        // Fields here — use TEXT by default
    },
    {
        tableName: "table_names",   // plural, snake_case
        timestamps: true,           // createdAt, updatedAt
        paranoid: true,             // deletedAt (soft delete) — add where needed
    }
);

export default ModelName;
```

---

## 8. Error Handling — The Right Pattern

**The project has a basic errorHandler. The production-grade pattern uses a custom `Exception` class.**

### utils/errorException.js

```javascript
export const HttpStatus = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    INTERNAL_SERVER_ERROR: 500,
};

export class Exception extends Error {
    constructor(message, statusCode = 500, errorCode = null) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode;
        this.name = "Exception";
    }
}

export class ValidationException extends Exception {
    constructor(message, errorCode = "VALIDATION_FAILED") {
        super(message, HttpStatus.UNPROCESSABLE_ENTITY, errorCode);
        this.name = "ValidationException";
    }
}
```

### src/common/middleware/errorHandler.js

```javascript
import { Exception, HttpStatus } from "../utils/errorException.js";

export default (err, req, res, next) => {
    const isDev = process.env.NODE_ENV !== "production";

    if (isDev) {
        console.error("ERROR:", err);
    }

    // Joi validation errors
    if (err?.error?.isJoi) {
        return res.status(HttpStatus.UNPROCESSABLE_ENTITY).json({
            success: false,
            message: err.error.details?.[0]?.message || "Validation failed",
            errorCode: "VALIDATION_FAILED",
        });
    }

    // Custom Exception-style errors
    if (err instanceof Exception) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errorCode: err.errorCode || null,
            ...(isDev && { stack: err.stack }),
        });
    }

    // Unexpected/unhandled errors
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Something went wrong. Please try again later.",
    });
};
```

### Usage in services/controllers

```javascript
import { Exception, ValidationException, HttpStatus } from "../common/utils/errorException.js";

// Throw structured errors — errorHandler catches them
throw new Exception("Lead not found", HttpStatus.NOT_FOUND, "LEAD_NOT_FOUND");
throw new ValidationException("Email is required");
throw new Exception("Not authorized", HttpStatus.FORBIDDEN, "FORBIDDEN");
```

**Rules:**
- Never `res.status(500).json(...)` directly in controllers
- Always `throw` or `next(err)` — let errorHandler handle it
- Stack traces only shown in development (`NODE_ENV !== "production"`)
- errorHandler must always be the last middleware in `app.js`

---

## 9. Routes & Middleware Stack

**routes/index.js:**

```javascript
import express from "express";
import apiRoutes from "./api";

const router = express.Router();

// Request timing — log how long each request takes
router.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.originalUrl} — ${res.statusCode} [${duration}ms]`);
    });
    next();
});

router.use("/api/v1", apiRoutes);

export default router;
```

**routes/api.js — pattern:**

```javascript
import express from "express";
import authMiddleware from "../src/common/middleware/auth";
import authRouter from "../src/auth/auth.routes";
import leadRouter from "../src/lead/lead.routes";
// ... import all routers

const router = express.Router();

// Public routes
router.use("/auth", authRouter);

// All routes below require authentication
router.use(authMiddleware);

router.use("/leads", leadRouter);
router.use("/tasks", taskRouter);
// ...

export default router;
```

**Feature module route pattern (lead.routes.js):**

```javascript
import express from "express";
import * as controller from "./lead.controller";
import roleCheck from "../common/middleware/roleCheck";

const router = express.Router();

router.get("/", controller.getLeads);
router.post("/", controller.createLead);
router.get("/:id", controller.getLeadById);
router.put("/:id", controller.updateLead);
router.delete("/:id", roleCheck("CEO"), controller.deleteLead);  // CEO only

export default router;
```

---

## 10. Seeder Pattern

**seeder/index.js rules:**
- Always idempotent — check if data exists before inserting
- Called from `dbConnection().then(() => seedDatabase())` in app.js
- Seeds: admin/default users, default templates, lookup data
- Passwords are hashed by the User model's `beforeCreate` hook (if hook is set) or manually with bcryptjs

```javascript
import { User, Template } from "../models";

const seedDatabase = async () => {
    try {
        // Always check before insert — never duplicate
        const ceoExists = await User.findOne({ where: { email: "ceo@iroid.com" } });
        if (!ceoExists) {
            await User.create({ name: "CEO Name", email: "ceo@iroid.com", password: "admin123", role: "CEO" });
            console.log("CEO seeded.");
        }

        // Seed reference data only if table is empty
        const templateCount = await Template.count();
        if (templateCount === 0) {
            await Template.bulkCreate([...defaultTemplates]);
            console.log("Templates seeded.");
        }

        console.log("Database seeding completed.");
    } catch (error) {
        console.error("Seeding error:", error.message);
        // Do NOT process.exit here — seeding failure should not kill the server
    }
};

export default seedDatabase;
```

---

## 11. Environment Variables (.env)

**server/.env — all required keys:**

```env
# Application
ENV=local
NODE_ENV=development
APP_NAME=iRoid CRM
APP_URL=http://localhost:2002
APP_URL_ADMIN=http://localhost:2002

# Server
PORT=2002
BASE_URL=http://localhost
CLIENT_URL=http://localhost:5173

# SSL (only needed when IS_SECURE=true)
IS_SECURE=false
SSL_CERT_BASE_PATH=

# Auth
JWT_SECRET=your_strong_secret_here
JWT_EXPIRES_IN=365d

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=iroid_crm
DB_DIALECT=mysql

# Mail
MAIL_HOST=
MAIL_PORT=587
MAIL_USER=
MAIL_PASS=

# Firebase — Push Notifications
# Dev: leave empty (SDK loads from src/fcm/firebase-adminsdk.json)
# Prod: set to the full JSON string of the Firebase service account
FIREBASE_SERVICE_ACCOUNT=
```

**Production .env changes:**

```env
ENV=production
NODE_ENV=production
APP_URL=https://api.yourdomain.com
APP_URL_ADMIN=https://admin.yourdomain.com
BASE_URL=https://yourdomain.com
CLIENT_URL=https://yourdomain.com
IS_SECURE=true
SSL_CERT_BASE_PATH=/etc/letsencrypt/live/yourdomain.com
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"...","private_key":"..."}
```

**Rules:**
- Never commit `.env` to git — it is in `.gitignore`
- `serverChecklist.js` validates all keys are present on startup
- All env keys must be in `requiredEnvKeys` array in `serverChecklist.js`
- Adding a new env key = add it to both `.env` AND `serverChecklist.js`

---

## 13. ES6 Modules & Babel

**This project uses ES6 `import/export` syntax, NOT CommonJS `require()`.**

**.babelrc:**

```json
{
    "presets": [
        [
            "@babel/preset-env",
            {
                "targets": { "node": "current" }
            }
        ]
    ]
}
```

**package.json scripts:**

```json
{
    "scripts": {
        "start": "node -r @babel/register app.js",
        "dev": "nodemon -r @babel/register app.js",
        "seed": "node -r @babel/register seeder/index.js"
    }
}
```

**Rules:**
- Always use `import` / `export default` / `export const`
- `__dirname` is not available in ES modules — use this pattern:
  ```javascript
  import { fileURLToPath } from "url";
  import path from "path";
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  ```
- Never mix `require()` and `import` in the same file
- Exception: dynamic requires in conditional blocks (e.g., `https`) can use `require` if needed, but prefer static imports

---

## 14. New Project Checklist

When starting a fresh Node.js + Express + Sequelize project, follow this order:

### Setup Phase

- [ ] `npm init -y`
- [ ] Install dependencies (see Section 1 stack)
- [ ] Create `.babelrc` with `@babel/preset-env`
- [ ] Create `.env` with all required keys (see Section 11)
- [ ] Add `.env` to `.gitignore`
- [ ] Create `serverChecklist.js` with all required env keys (see Section 5)

### Database Phase

- [ ] Create `src/common/config/db.config.js`
- [ ] Create `models/connection.js` with two-stage sync (alter dev, force:false prod)
- [ ] Create `models/index.js` for imports and associations
- [ ] Define models — default all text fields to `DataTypes.TEXT`

### Server Phase

- [ ] Create `app.js` following the exact structure in Section 4
  - [ ] `dotenv.config()` first
  - [ ] `runChecklist()` before everything
  - [ ] Middleware order: static → json → urlencoded → cors → auditLog
  - [ ] Routes → swagger → errorHandler (last)
  - [ ] HTTPS/HTTP conditional block at the bottom

### Error Handling Phase

- [ ] Create `src/common/utils/errorException.js` with `Exception`, `ValidationException`, `HttpStatus`
- [ ] Update `src/common/middleware/errorHandler.js` to handle `Exception` instances

### Routing Phase

- [ ] Create `routes/index.js` with request timing
- [ ] Create `routes/api.js` with public + protected route groups
- [ ] For each feature: `controller.js` + `service.js` + `routes.js` + `dtos/`

### Seeder Phase

- [ ] Create `seeder/index.js` — always idempotent, never crashes the server

### Pre-Launch Checklist

- [ ] All env keys listed in `serverChecklist.js`
- [ ] SSL cert files exist if `IS_SECURE=true`
- [ ] `uploads/` folder exists and is writable
- [ ] `node_modules` present
- [ ] Test: `npm run dev` — server starts, DB connects, seed runs
- [ ] Test: HTTPS works if `IS_SECURE=true`

---

## Quick Reference

| What | Where |
|---|---|
| Entry point | `server/app.js` |
| DB connection | `server/models/connection.js` |
| All models | `server/models/index.js` |
| Feature logic | `server/src/<feature>/<feature>.service.js` |
| API endpoints | `server/src/<feature>/<feature>.routes.js` |
| Error handling | `server/src/common/middleware/errorHandler.js` |
| Error classes | `server/src/common/utils/errorException.js` |
| Env validation | `server/serverChecklist.js` |
| Default data | `server/seeder/index.js` |
| Static files | `server/public/` |
| Uploads | `server/uploads/` |
| API docs | `http://localhost:2002/api/documentation` |
| Default login | `ceo@iroid.com` / `admin123` |
