.PHONY: build.packages database.seed install lint lint.fix prisma.format prisma.generate prisma.migrate.dev prisma.migrate.deploy prisma.reset run run.api run.web run.website run.worker services.start services.stop typecheck dev services.up services.down db.generate db.sync db.plan db.migrate db.verify api.dev production.validate production.build production.start production.stop production.logs production.migrate production.migrations.verify production.health production.worker.restart production.rebuild

LOG = @node -e "console.log('\x1b[32m>>> ' + process.argv[1] + '\x1b[0m')"

ifeq ($(OS),Windows_NT)
DEV = node scripts/dev-windows.mjs
else
DEV = pnpm run dev
endif

PRODUCTION_ENV ?= .env.production
PRODUCTION_COMPOSE = docker compose --env-file $(PRODUCTION_ENV) -f compose.production.yml

build.packages:
	$(LOG) "Building packages"
	pnpm build:packages

database.seed:
	$(LOG) "Seeding the database"
	cd apps/api && pnpm run database:seed

install:
	$(LOG) "Installing dependencies"
	pnpm install

lint:
	$(LOG) "Linting all apps"
	pnpm run lint

lint.fix:
	$(LOG) "Linting and fixing all apps"
	pnpm run lint:fix

prisma.format:
	$(LOG) "Formatting Prisma files"
	cd apps/api && pnpm run prisma:format

prisma.generate:
	$(LOG) "Generating Prisma contract"
	cd apps/api && pnpm run prisma:generate

prisma.migrate.dev:
	$(LOG) "Planning and applying development migrations"
	cd apps/api && pnpm run prisma:migrate:dev

prisma.migrate.deploy:
	$(LOG) "Deploying existing migrations"
	cd apps/api && pnpm run prisma:migrate:deploy

prisma.reset:
	$(LOG) "Resetting the local database"
	cd apps/api && pnpm run prisma:reset

run:
	$(LOG) "Starting web, API, and background worker with Turborepo"
	$(DEV)

run.api:
	$(LOG) "Starting API app"
	pnpm run dev --filter @puffinpal/api

run.web:
	$(LOG) "Starting Web app"
	pnpm run dev --filter @puffinpal/web

run.website:
	$(LOG) "Starting marketing website"
	pnpm run dev --filter @puffinpal/website

run.worker:
	$(LOG) "Starting BullMQ background worker"
	cd apps/api && pnpm run dev:worker

services.start:
	$(LOG) "Starting local services"
	cd services && docker compose -p puffinpal up -d

services.stop:
	$(LOG) "Stopping local services"
	cd services && docker compose -p puffinpal down

typecheck:
	$(LOG) "Running type checks"
	pnpm run typecheck

# Start infrastructure first, then keep the application processes attached.
dev: services.start run

# Compatibility with the previous PuffinPal targets.
services.up: services.start
services.down: services.stop
db.generate: prisma.generate
db.sync:
	cd apps/api && pnpm run prisma:sync
db.plan:
	cd apps/api && pnpm run prisma:plan
db.migrate:
	cd apps/api && pnpm exec prisma db migrate --advance-ref db
db.verify:
	cd apps/api && pnpm run prisma:verify
api.dev: run.api

production.validate:
	$(PRODUCTION_COMPOSE) config --quiet

production.build:
	$(PRODUCTION_COMPOSE) build api worker web migrate

production.start:
	$(PRODUCTION_COMPOSE) up -d

production.stop:
	$(PRODUCTION_COMPOSE) down

production.logs:
	$(PRODUCTION_COMPOSE) logs -f --tail=150

production.migrate:
	$(PRODUCTION_COMPOSE) --profile tools run --rm migrate

production.migrations.verify:
	$(PRODUCTION_COMPOSE) --profile tools run --rm migrate pnpm run prisma:verify

production.health:
	$(PRODUCTION_COMPOSE) ps

production.worker.restart:
	$(PRODUCTION_COMPOSE) restart worker

production.rebuild:
	$(if $(SERVICE),,$(error Usage: make production.rebuild SERVICE=api))
	$(PRODUCTION_COMPOSE) up -d --build --no-deps $(SERVICE)
