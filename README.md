# Hacker News Crawler

A full-stack application that crawls the first 30 stories from [Hacker News](https://news.ycombinator.com/) and provides flexible filtering options based on title word count, points, and comments.

## 📸 Screenshots

![Dashboard/Main Page Screenshot](./docs/scraped-data.png)
![Usage Statistics Page Screenshot](./docs/usage-stats.png)

## 🎥 Demo Video

```
Soon...
```

## Features

- ✅ Scrapes the first 30 Hacker News entries in real-time
- ✅ Extracts rank, title, points, and comment count for each story
- ✅ **Flexible filtering** based on:
  - Title word count (more than / less than or equal to X words)
  - Sorting by comments or points (ascending/descending)
- ✅ Tracks complete usage history with:
  - Timestamp of each request
  - Applied filter parameters
  - Execution time and results count
  - Success/error tracking
- ✅ Comprehensive automated test coverage
- ✅ Containerized with Docker & Docker Compose

## Tech Stack

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| Next.js      | Full-stack application              |
| React        | User interface                      |
| TypeScript   | Type safety                         |
| Tailwind CSS | Styling                             |
| Cheerio      | HTML parsing                        |
| PostgreSQL   | Usage history storage               |
| Prisma       | Database ORM                        |
| Zod          | Input validation                    |
| Vitest       | Automated testing                   |
| Docker       | Application and database containers |

## Architecture

The application follows a modular, server-centric architecture with direct service invocation.

```text
Next.js App Router
  ├── Page Components (Server Components)
  │   ├── page.tsx (Home)
  │   └── stats/page.tsx (Stats)
  │
  └── Shared Components
      └── Tables (Server Components)
            |
            v
      Business Modules (Direct calls)
        ├── Crawler Service
        │   └── Parser
        ├── Filters Service
        │   └── Utils
        └── Usage Service
            |
            v
        Infrastructure Layer
          ├── Hacker News HTTP Client
          └── Database (PostgreSQL + Prisma)
```

**Key Design Decisions:**

- ✅ **Server Components** - All data fetching happens server-side
- ✅ **Database for Usage History** - Only usage logs are persisted

Scraped stories are processed in server memory. Only usage information is persisted in the database.

## Project Structure Overview

```text
stack-builders-challenge/
├── next-app/                      # Next.js application
│   ├── src/
│   │   ├── app/                   # Next.js app router
│   │   │   ├── stats/             # Usage statistics page
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx           # Main page
│   │   │   └── error.tsx
│   │   ├── components/
│   │   │   ├── hacker-news/       # Domain-specific components
│   │   │   │   ├── EntriesTable.tsx      # Filtering & display
│   │   │   │   └── UsageTable.tsx        # History display
│   │   │   └── ui/                # Reusable UI components
│   │   │       ├── Button.tsx
│   │   │       ├── EmptyTable.tsx
│   │   │       └── SkeletonTable.tsx
│   │   ├── domain/                # Type definitions
│   │   │   ├── filter.types.ts
│   │   │   └── usage.types.ts
│   │   ├── infrastructure/        # External service clients
│   │   │   ├── http/              # HTTP clients
│   │   │   │   └── hacker-news.client.ts
│   │   │   └── database/          # Database layer
│   │   │       ├── prisma.ts
│   │   │       └── usage.repository.ts
│   │   ├── lib/                   # Utilities
│   │   │   └── validations/       # Zod schemas
│   │   │       └── usage.schema.ts
│   │   ├── modules/               # Business logic (server-only)
│   │   │   ├── crawler/           # Scraping logic
│   │   │   │   ├── crawler.service.ts
│   │   │   │   ├── crawler.parser.ts
│   │   │   │   ├── crawler.schema.ts
│   │   │   │   ├── crawler.service.test.ts
│   │   │   │   └── crawler.parser.test.ts
│   │   │   ├── filters/           # Filtering & sorting
│   │   │   │   ├── filters.service.ts
│   │   │   │   ├── filters.utils.ts
│   │   │   │   ├── filters.service.test.ts
│   │   │   │   └── filters.utils.test.ts
│   │   │   └── usage/             # Usage tracking
│   │   │       ├── usage.service.ts
│   │   │       └── usage.service.test.ts
│   │   └── generated/             # Auto-generated Prisma client
│   │       └── prisma/
│   ├── prisma/                    # Database configuration
│   │   └── schema.prisma
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── postcss.config.mts
│   ├── vitest.config.mts
│   ├── Dockerfile
│   └── .gitignore
│
├── docker-compose.yml             # Docker composition
├── .env.example                   # Environment template
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/svillacreses/stack-builders-challenge
cd stack-builders-challenge
```

### 2. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
POSTGRES_DB=hacker_news
POSTGRES_USER=crawler
POSTGRES_PASSWORD=crawler_pass
DATABASE_URL=postgresql://crawler:crawler_pass@database:5432/hacker_news
```

### 3. Build and start the application

```bash
docker compose up -d --build
```

### 4. Run database migrations

```bash
docker compose run --rm app npx prisma migrate deploy
```

Also since everything is running in docker, you can use the following command to generate prisma missing files and avoid warning messages:

```bash
npx prisma generate
```

---

#### Main Page - Filtering Parameters

The filtering system accepts the following URL query parameters:

| Parameter     | Type   | Description              | Default   | Values                                     |
| ------------- | ------ | ------------------------ | --------- | ------------------------------------------ |
| `filtered`    | string | Enable/disable filtering | `"0"`     | `"0"` (disabled), `"1"` (enabled)          |
| `word_amount` | string | Word count threshold     | undefined | Any non-negative integer (e.g., `"5"`)     |
| `comparison`  | string | Comparison operator      | undefined | `"more"` (>), `"less_equal"` (<=)          |
| `order_by`    | string | Sort field               | undefined | `"comments"`, `"points"`                   |
| `order`       | string | Sort direction           | undefined | `"asc"` (ascending), `"desc"` (descending) |

---

#### Usage Statistics Page

Usage statistics are displayed on a dedicated server-rendered page at `/stats`.

| Parameter | Type   | Description             | Default | Values               |
| --------- | ------ | ----------------------- | ------- | -------------------- |
| `page`    | number | Page number (1-indexed) | `1`     | Any positive integer |
| `limit`   | number | Results per page        | `20`    | 1-100                |

---

## How to Use

### Main Page - Browse & Filter Entries

1. **Open the application:**

   ```
   http://localhost:3000
   ```

2. **View all 30 Hacker News entries** with their:
   - Rank
   - Title
   - Points
   - Comments

3. **Apply filters** using the form controls:
   - Set word count threshold (default: 5)
   - Choose comparison (more than / less than or equal)
   - Sort by comments or points
   - Choose sort direction (ascending/descending)

4. **Click "Apply"** to filter the results
   - URL updates with filter parameters
   - Results are computed server-side
   - Page re-renders with filtered data

5. **Click "Reset"** to clear filters and see all entries

### Stats Page - View Usage History

1. **Click "Usage Stats"** in the navigation

2. **View your filtering history:**
   - All previous filter requests
   - Timestamps of each request
   - Filter parameters used
   - Results count and execution time
   - Success/error status

3. **Navigate through pages:**
   - Change page number using pagination
   - Adjust results per page (default: 20)

## Test Coverage

The test suite covers:

- ✅ **Parsing**: HTML parsing and data extraction from Hacker News
- ✅ **Filtering**: Word count filtering, comparisons, sorting logic
- ✅ **Utilities**: Word counting algorithms
- ✅ **Crawling**: End-to-end crawling workflow
- ✅ **Usage Tracking**: Logging and history recording

View results:

```bash
docker compose run --rm app npm test -- --reporter=verbose
```

## Stopping the Application

```bash
docker compose down
```

To also remove the PostgreSQL data volume:

```bash
docker compose down -v
```

**Warning:** The second command permanently deletes the database data stored in the Docker volume.

---

**Key Architectural Notes:**

- ✅ **No `/api/` routes** - All services called directly from server components
- ✅ **Server Components** - All data fetching in `EntriesTable.tsx` and `UsageTable.tsx`
- ✅ **Form-based Interaction** - Filters submitted via URL query parameters
- ✅ **Server-side Processing** - Filtering, sorting, and pagaging done server-side
- ✅ **Database for Persistence** - Only usage logs stored in PostgreSQL

---
