### Laravel test assignment
#### Запуск:
Для упрощения запуска проекта создал Makefile. Проект можно запустить одной командой:

```bash
make up/clean
```

Это команда соберет docker контейнеры, установит зависимости composer, выполнит миграции, запустит сидеры, установит зависимости для фронтенда через npm и сбилдит фронт.
Для запуска потребуется пакет make.

По умолчанию проект будет доступен в браузере по url:

```
http://localhost:8080
```

#### Без make проект можно запустить последовательностю команд:

Поднимаем контейнеры:
```bash
docker compose up -d --build
```

Устанавливаем зависимости Laravel:
```bash
docker compose exec app composer install
```

Миграции и сидеры:
```bash
docker compose exec app php artisan migrate:fresh
docker compose exec app php artisan db:seed
```

Сборка фронтенда:
```bash
cd frontend
npm install
npm run build
```
