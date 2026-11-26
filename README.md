## Start everything

docker compose up -d --build

## Sync with database

docker compose run --rm app npx prisma migrate deploy
