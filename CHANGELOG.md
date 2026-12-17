# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router choice for Character Catalog

- **Did:** Определён роутер и схема адресов страниц для каталога персонажей (Task 2).
- **Options considered:** Роутеры: React Router и TanStack Router. Схемы адресов: query parameters (`?search=rick&page=1`) и path parameters (`/page/2/search/rick`).
- **Decision & justification:** Выбран React Router, поскольку он подходит для одностраничного приложения с вложенными макетами. Для поиска и пагинации выбраны query parameters, поскольку состояние остаётся видимым в адресе, ссылки легко копировать, а кнопки браузера «Назад» и «Вперёд» работают естественно.
- **Concepts explained:** Клиентская маршрутизация, SPA, query parameters, `Outlet`, вложенные маршруты.

## 2026-12-17 — Router and nested layout implementation

- **Did:** Настроен React Router в Data Mode (`createBrowserRouter` + `RouterProvider`). Реализован общий layout с `<Outlet />`. Header вынесен в самостоятельный переиспользуемый компонент со ссылками на Characters и About. Создана отдельная страница Not Found (404) вне общего layout с кнопкой возврата на главную страницу. Настроены маршруты `/`, `/character/:id`, `/about` и `*`. Добавлен алиас импортов `@/*`. Добавлены unit-тесты для проверки сопоставления маршрутов и отображения навигации. Удалены старый загрузочный `App.tsx` и связанный с ним тест.
- **Options considered:** Размещение Header внутри `App` или его выделение в самостоятельный компонент. Размещение 404 внутри общего layout или отдельным маршрутом.
- **Decision & justification:** Header вынесен в отдельный компонент для повторного использования на страницах приложения. Страница 404 вынесена за пределы общего layout, чтобы не отображать Header на неизвестных маршрутах.
- **Concepts explained:** React Router Data Mode, `createBrowserRouter`, `RouterProvider`, вложенные маршруты, общий layout, `Outlet`, переиспользуемые компоненты, catch-all route.
- **TODO:** Реализовать каталог персонажей и пагинацию с синхронизацией URL (Feature 3), поиск (Feature 5), master-detail представление (Feature 4), содержимое About (Feature 6), unit-тесты (Feature 8) и E2E-тесты Playwright (Feature 9).

## 2026-12-18 — Character Catalog Implementation

- **Did:** Подключены Loaders для каталога и детальной страницы. Создан API-модуль с обработкой ошибок, отменой запросов и кэшированием. Реализованы каталог, карточки, детальная страница и пагинация с синхронизацией URL. Добавлены нормализация `page`, обработка ошибок маршрутов, обновлённый Header, страница About и 404. Обновлены стили и подключён шрифт Exo 2.
- **Options considered:** Новые варианты не рассматривались. Выбор React Router Data Mode зафиксирован ранее.
- **Decision & justification:** Продолжена реализация на основе ранее выбранного Data Mode.
- **Concepts explained:** React Router Loaders, Data Mode, `useLoaderData`, `useNavigation`, `errorElement`, нормализация параметра `page`, синхронизация состояния с URL.
- **Skills used:** /review, /routing-review, /log-decision
- **TODO:** Вложенный master-detail, поиск, завершение About, unit- и E2E-тесты, coverage и деплой.
