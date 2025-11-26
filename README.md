# 📦 ProofPack

**Your "evidence locker" for real life.**

ProofPack helps you centralize important documents (bank statements, payslips, IDs, certificates, etc.) into smart, exportable packs for visas, job applications, apartment rentals, and loan applications.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.0-2D3748?logo=prisma)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?logo=tailwind-css)

## ✨ Features

- 🔐 **Authentication**: Secure login and registration system with session management
- 📄 **Document Management**: Upload and organize important documents with automatic categorization
- 📦 **Smart Packs**: Create document packs for specific purposes (visas, jobs, apartments, loans)
- 📋 **Templates**: Use pre-built templates or create your own reusable templates
- 🔍 **Document Analysis**: Automatic text extraction and metadata detection from PDFs and images
- 📊 **Readiness Tracking**: See at a glance how complete your document packs are
- 🔗 **Secure Sharing**: Generate time-limited, revokable links to share packs
- 📥 **Export**: Download complete packs as ZIP files
- 🔔 **Reminders**: Get notified about document expiry and submission deadlines
- 📱 **Multi-channel Ingestion**: Accept documents via email and WhatsApp
- 🛡️ **Protected Routes**: Middleware-based route protection for secure access

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ProofPack/proofpack-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Configure Neon PostgreSQL**
   1. Create a free project at [https://neon.tech](https://neon.tech) and add a branch for `proofpack`.
   2. In the Neon dashboard, open **Connection Details** → **Prisma** tab and copy the connection string (it already includes the `?sslmode=require&pgbouncer=true` flags).
   3. Create a `.env` file in `proofpack-web/` and add:
      ```bash
      DATABASE_URL="postgresql://<user>:<password>@<your-neon-host>/<database>?sslmode=require&pgbouncer=true"
      FILE_STORAGE_DRIVER="local"
      ```
4. **Run database migrations**
   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

7. **Create an account or sign in**
   
   In demo mode, you can use any email/password to register or sign in

## 🏗️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [Neon PostgreSQL](https://neon.tech) via Prisma (production-ready)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **Document Processing**: 
  - `pdf-parse` for PDF text extraction
  - `tesseract.js` for OCR on images
  - `jszip` for pack exports
- **Testing**: [Vitest](https://vitest.dev/)

## 📁 Project Structure

```
proofpack-web/
├── prisma/              # Database schema and migrations
├── src/
│   ├── app/            # Next.js app router pages
│   │   ├── api/       # API routes (ingest, reminders)
│   │   ├── login/     # Login page and actions
│   │   ├── register/  # Registration page and actions
│   │   ├── logout/    # Logout API route
│   │   ├── dashboard/ # Main dashboard (protected)
│   │   └── share/     # Public sharing pages
│   ├── components/    # Reusable React components
│   ├── lib/           # Utility functions and business logic
│   │   └── auth.ts    # Authentication helpers
│   └── middleware.ts  # Route protection middleware
├── tests/             # Test files
└── public/            # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests with Vitest
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations

## 🎯 Key Features in Detail

### Document Categories
- Bank Statements
- Payslips
- Employment Letters
- Tax Documents
- School Certificates
- Identity Documents
- Utility Bills
- Business Registration
- Reference Letters
- Receipts
- Other

### Pack Templates
Pre-built templates for common use cases:
- Canada Study Visa
- UK Work Visa
- Apartment Rental
- Personal Loan Application
- And more...

### Document Analysis
Automatic extraction of:
- Issuer/bank name
- Issue date
- Validity period
- Document category
- Full text content

## 🔒 Security

- **Session-based Authentication**: Secure HTTP-only cookies for session management
- **Route Protection**: Middleware guards all protected routes
- **Password Security**: Ready for password hashing integration (bcrypt/argon2)
- **Demo Mode**: Accept any credentials for testing (production-ready structure)
- **Local Storage**: Files stored locally with secure path generation
- **Secure Tokens**: Cryptographically secure tokens for sharing
- **Time-limited Access**: Revokable and expiring share links
- **Audit Logging**: Track all critical user actions

### Authentication Flow
1. User registers/logs in → Session created with HTTP-only cookies
2. Middleware checks session on protected routes → Redirects if unauthorized
3. Dashboard loads user-specific data → Auth helpers verify user
4. User logs out → Session cookies deleted, redirected to login

## 📈 Roadmap

- [x] Session-based authentication system
- [x] Login and registration pages
- [x] Route protection middleware
- [ ] OAuth integration (Google, GitHub)
- [ ] Password hashing (bcrypt/argon2)
- [ ] Email verification
- [ ] Password reset flow
- [ ] Two-factor authentication (2FA)
- [ ] Magic link authentication
- [ ] Cloud storage integration (S3, Cloudflare R2)
- [ ] Email and WhatsApp notifications
- [ ] Mobile app
- [ ] AI-powered document verification
- [ ] Multi-language support
- [ ] Dark/light theme toggle

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

- Use the **filter** feature to quickly find documents by category, issuer, or date range
- **Save packs as templates** to reuse for similar applications
- Set **target submission dates** to get reminders
- Use the **digest view** to see all documents expiring soon

---

Built with ❤️ using Next.js
