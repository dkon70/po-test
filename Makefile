up:
	docker compose up -d --build

down:
	docker compose down

composer/install:
	docker compose exec app composer install

db/refill:
	docker compose exec app php artisan migrate:fresh --seed

front/build:
	cd frontend && npm i && npm run build
	cd ..

up/clean:
	make up
	make composer/install
	make db/refill
	make front/build
