# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — Feature 2: поиск и выбор единиц измерения

- **Did:** Реализованы контролируемые поля города и единиц измерения в `SearchBar`, отправка формы кнопкой и клавишей Enter, передача результата в `App`, а также разделение Search area и Results area с базовыми стилями.
- **Options considered:** Хранить состояние поиска в `App` и передавать значения и обработчики через props; хранить состояние в `SearchBar` и передавать результат через callback `onSearch`; вынести состояние в отдельный hook или context. Критерии: место использования данных, тестируемость и объём будущих изменений при добавлении запроса погоды. Чтение: `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Состояние `city` и `units` оставлено внутри `SearchBar`, потому что эти значения используются непосредственно в форме и не нужны другим компонентам до отправки. Данные передаются в `App` через `onSearch`, чтобы родительский компонент мог получить результат отправки и в дальнейшем использовать его для запроса погоды.
- **Concepts explained:** Контролируемые поля React, `useState`, callback props, `preventDefault`, отправка формы через `onSubmit` и обработка пустого или пробельного ввода через `trim()`.
- **TODO:** Реализовать Feature 3: запрос погоды, состояния loading/error и обработку результата через `useEffect`.

## 2026-12-10 — Feature 3: fetching weather data

- **Did / Options considered:** Реализованы API-функции Open-Meteo, custom hook `useWeatherSearch`, `WeatherState` и отображение текущей погоды. Рассматривались запросы непосредственно в `App`, только custom hook, а также разделение на две API-функции и один custom hook.
- **Decision & justification:** Выбран Open-Meteo, потому что API не требует ключа, предоставляет отдельный Geocoding API для поиска города и API погоды для получения текущих данных по координатам.
- **Decision & justification:** Выбран discriminated union, потому что состояния `idle`, `loading`, `success` и `error` взаимоисключающие.
- **Decision & justification:** Выбраны две API-функции `geocodeCity` и `fetchCurrentWeather` для HTTP-запросов и нормализации ответов, один custom hook `useWeatherSearch` для управления состоянием и запросами через `useEffect`, а `App` связывает hook с компонентами.
- **Decision & justification:** DTO Open-Meteo и модели приложения разделены, а преобразование ответов выполняется на уровне API-функций, чтобы custom hook не зависел от структуры внешнего API.
- **Status:** Unresolved — not the student's call — отдельное решение о стратегии обработки ошибок и защите от устаревших ответов не принималось.
- **TODO:** Покрыть API-функции и custom hook тестами в рамках Feature 8.
- **Skills used:** `/log-decision`

## 2026-12-11 — Feature 4: saved locations

- **Did:** Реализованы коллекция `SavedLocation`, reducer для добавления, удаления и refetch, индивидуальные статусы локаций и отображение списка.
- **Options considered:** `useState` и `useReducer` для управления коллекцией и независимыми состояниями элементов.
- **Decision & justification:** Выбран `useReducer`, потому что он централизованно управляет коллекцией и actions, делает обновления предсказуемыми и упрощает контроль независимых статусов загрузки каждой локации.
- **TODO:** Покрыть reducer и компоненты тестами в рамках Feature 8.
- **Skills used:** `/log-decision`

## 2026-12-11 — Feature 5: localStorage persistence

- **Did:** Реализованы `useLocalStorage` с операциями чтения и записи, восстановление списка через lazy initializer `useReducer`, сохранение изменений через `useEffect` и проверка данных с помощью `isSavedLocations`.
- **Options considered:** Hook, который возвращает значение и setter; hook с операциями чтения и записи; hook, который полностью владеет состоянием коллекции.
- **Decision & justification:** `useReducer` остаётся единственным источником состояния, а `useLocalStorage` предоставляет только операции чтения и записи, чтобы разделить управление состоянием и браузерное хранение.
- **TODO:** Покрыть `useLocalStorage`, validator и сценарии восстановления и сохранения списка тестами в рамках Feature 8.
- **Skills used:** `/log-decision`, `/review`

## 2026-12-12 — Feature 3: уточнение обработки ошибок

- **Did:** Уточнена стратегия обработки ошибок и защиты от устаревших запросов.
- **Decision & justification:** Ошибки API обрабатываются через `try/catch` и состояние `error`, устаревшие запросы отменяются через `AbortController` с проверкой `signal.aborted`, а ошибки рендеринга обрабатываются отдельным `ErrorBoundary`.
- **TODO:** Покрыть эти сценарии тестами в рамках Feature 8.

## 2026-12-12 — Feature 6: effect cleanup

- **Did:** Поиск погоды и индивидуальный refetch локаций выполняются через `useEffect`; cleanup отменяет запросы, а устаревшие ответы не обновляют состояние.
- **Decision & justification:** Для защиты от устаревших запросов используются `AbortController` и проверка `signal.aborted`, чтобы отменённый ответ не изменял состояние.
- **TODO:** Покрыть сценарии cleanup и устаревших ответов тестами в рамках Feature 8.

## 2026-12-12 — Feature 7: размещение Error Boundary

- **Did:** Подтверждено размещение `ErrorBoundary` вокруг Results area.
- **Options considered:** Boundary вокруг всего Dashboard; Boundary только вокруг Results area; отдельные Boundary для `CurrentWeather` и `SavedLocations`.
- **Decision & justification:** Выбрано размещение вокруг Results area, потому что при ошибке отображения результатов поиск должен оставаться доступным, а отдельные Boundary для `CurrentWeather` и `SavedLocations` пока избыточны.
- **TODO:** Покрыть выбранное размещение и recovery тестами в рамках Feature 8.

## 2026-12-12 — Feature 8: testing strategy

- **Did:** Определён scope тестирования компонентов, reducer, custom hooks и сетевых функций, включая `SavedLocations`, `SavedLocationItem`, `useSavedLocationRefresh`, `isSavedLocations`, `fetchWithNetworkError`, отмену запросов и защиту от устаревших ответов.
- **Options considered:** `vi.spyOn(globalThis, 'fetch')` и MSW для мокирования сетевых запросов.
- **Decision & justification:** Выбран `vi.spyOn(globalThis, 'fetch')`, потому что он не требует дополнительной инфраструктуры и позволяет полностью контролировать сетевые ответы.
- **TODO:** Начать с небольшой группы поведенческих тестов и затем расширить покрытие до требований Feature 8.

## 2026-12-12 — Feature 8: unit tests

- **Did:** Feature 8 завершена: добавлены тесты в 15 файлах, все 90 тестов проходят, покрытие превышает требования задания.
- **Decision & justification:** Новых архитектурных решений не принималось; использованы ранее зафиксированные scope тестирования и `vi.spyOn(globalThis, 'fetch')` для мокирования сети.
- **TODO:** Выполнить финальные `lint`, `format`, `build`, `test` и `coverage`, проверить приложение, выполнить deployment и подготовить PR.
- **Skills used:** `/review`, `/test-ideas`, `/log-decision`

## 2026-12-13 — Weather descriptions and styling

- **Did:** Добавлено преобразование погодных кодов Open-Meteo в текстовые описания для текущей и сохранённой погоды; для неизвестного кода предусмотрено описание `Unknown weather`.
- **Did:** Обновлены тесты отображения и добавлены тесты преобразования погодных кодов.
- **Did:** Увеличен внутренний отступ карточек сохранённых локаций.
- **TODO:** Нет.

## 2026-12-13 — UI styling and update time

- **Did:** В текущей погоде и сохранённых локациях отображается время последнего обновления; при неудачном refetch сохраняется время последнего успешного обновления.
- **Did:** Обновлены общие стили, добавлена палитра Aqua Splash `#85CED1` и подключён шрифт Handlee для заголовков.
- **Did:** Добавлены тесты форматирования времени и обновлены тесты отображения погоды.
- **Skills used:** `/log-decision`

## 2026-12-16 — Geocoding not-found message

- **Did:** Исправлена обработка ответа Geocoding API без `results`: вместо сообщения о некорректном ответе пользователь получает подсказку проверить написание города.
- **Decision & justification:** Сообщение «город не найден» выбрано, потому что оно информативнее и подсказывает пользователю, что делать дальше.
- **Did:** Обновлены тесты сервиса геокодирования, hook-а поиска и приложения.
- **Skills used:** `/log-decision`
