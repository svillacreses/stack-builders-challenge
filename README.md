# Hacker News Crawler

A full-stack application that crawls the first 30 stories from [Hacker News](https://news.ycombinator.com/) and provides filtering options based on title length, points, and comments.

## Features

- Scrapes the first 30 Hacker News entries.
- Extracts each story's rank, title, points, and comment count.
- Provides two filtering options:
  - **Most Discussed:** Titles with more than 5 words, sorted by comments in descending order.
  - **Top Rated:** Titles with 5 or fewer words, sorted by points in descending order.
- Tracks usage history, including timestamps, applied filters, and execution details.
- Provides a paginated usage history endpoint.
- Includes automated tests for core functionality.

## Tech Stack

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| Next.js      | Full-stack application and API      |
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

The application follows a modular structure, separating business logic from infrastructure and presentation.

```text
Frontend (Next.js)
       |
       v
API Route Handlers
       |
       v
Business Modules
  ├── Crawler
  ├── Filters
  └── Usage
       |
       v
Infrastructure
  ├── Hacker News HTTP Client
  └── PostgreSQL / Prisma
```

Scraped stories are processed in memory. Only usage information is persisted in the database.

## Project Structure

```text
hacker-news-crawler/
├── next-app/
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/
│   │   │   │   ├── filters/
│   │   │   │   └── usage/
│   │   │   └── page.tsx
│   │   ├── components/
│   │   ├── domain/
│   │   ├── infrastructure/
│   │   ├── lib/
│   │   └── modules/
│   ├── prisma/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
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

### 5. Access the application

Open:

http://localhost:3000

## API Endpoints

### POST `/api/filters`

Executes one of the available filtering operations.

**Request body:**

```json
{
  "filter": "COMMENTS"
}
```

Available filter values:

- `COMMENTS`: Titles with more than 5 words, sorted by comment count.
- `POINTS`: Titles with 5 or fewer words, sorted by points.

**Response:** An array of matching Hacker News entries.

### GET `/api/usage`

Retrieves paginated usage history.

**Query parameters:**

| Parameter    | Description                              | Default |
| ------------ | ---------------------------------------- | ------- |
| `page`       | Page number                              | 1       |
| `limit`      | Results per page (maximum 100)           | 20      |
| `filterType` | Optional filter (`COMMENTS` or `POINTS`) | All     |

Example:

```text
GET /api/usage?page=1&limit=20&filterType=COMMENTS
```

## Running Tests

Run the complete test suite:

```bash
docker compose run --rm app npm test
```

Run a specific test file:

```bash
docker compose run --rm app npm test -- crawler.parser.test.ts
```

Tests cover parsing, filtering, sorting, crawling, and usage history.

## Stopping the Application

```bash
docker compose down
```

To also remove the PostgreSQL data volume:

```bash
docker compose down -v
```

**Warning:** The second command permanently deletes the database data stored in the Docker volume.
