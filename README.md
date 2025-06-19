# DGIIDataFetcher

<p align="center">
  <img src="./logo.png" 
       alt="DGIIDataFetcher Logo" 
       width="250" />
</p>

`DGIIDataFetcher` is a tool that helps automate getting info from the National Taxpayers Registry (RNC/NCF) on the Dominican Republic’s tax website (DGII), using web scraping, secure login, and efficient searches.

---

## 🛠️ Technologies Used

- [NestJS](https://nestjs.com/) – scalable backend framework (Node.js)
- [TypeORM](https://typeorm.io/) – ORM for database interaction
- [PostgreSQL](https://www.postgresql.org/) – relational database
- [Puppeteer](https://pptr.dev/) – automation through scraping
- [Docker](https://www.docker.com/) – for containerization and deployment

---

## 📁 Project Structure

```
DGIIDataFetcher/
├── src/
│   ├── ncf                  # module
│   ├── rnc                  # module
│   └── status               # module
├── .eslintignore            # Files/paths ignored by ESLint
├── .eslintrc.json           # ESLint configuration for all services
├── .gitignore               # Files/folders Git should ignore (e.g., node_modules, dist)
├── .prettierignore          # Files/paths ignored by Prettier
├── .prettierrc              # Prettier configuration for code formatting
├── package.json             # Global dependencies and scripts for the monorepo
├── tsconfig.eslint.json     # TypeScript config used by ESLint (not for compilation)
├── tsconfig.json            # Base global TypeScript config (can be extended per service)
├── docker-compose.yml       # Service orchestration (e.g., DB, Nest services) with Docker
├── .env.example             # Example file defining required environment variables
└── README.md
```

---

## 🚀 Installation & Running (Development Mode)

```bash
# Clone repository
git clone git@github.com:rihernandez/DGIIDataFetcher.git
cd DGIIDataFetcher

# Install dependencies
npm install

# Configure .env file
cp .env.example .env

# Start the service in dev mode
npm run start:dev

# To run in other modes,
# refer to the scripts section
# in the package.json file
```

---

## 🧪 Useful Scripts

```bash
# Build for production
npm run build

# Run tests
npm run test

# Run lint
npm run lint

# Run format
npm run format
```

---

## 📝 TODO

- [✔️] Implement functional scraping with Puppeteer  
- [ ] Implement CI/CD  
- [ ] Add global docker-compose  
- [✔️] Document API with Swagger  
- [ ] Add unit/integration tests  
- [ ] Add authentication using JWT

---

## 📚 Legal Notes

This project is for tecnical purpose. Scraping the DGII portal is performed responsibly over public information, respecting the site's terms of use.

---

## 👥 Credits

Developed by rihernandez