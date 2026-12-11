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
