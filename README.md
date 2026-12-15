# SF_Test_kab — Awesome Kanban Board

Учебный проект SkillFactory по разработке интерфейса канбан-доски на React и TypeScript.

## Возможности приложения

- Четыре списка задач: Backlog, Ready, In progress и Finished.
- Добавление новых задач в Backlog.
- Перемещение задач между соседними списками.
- Просмотр задачи на отдельной странице по адресу `/tasks/:id`.
- Редактирование описания задачи.
- Сохранение задач и их описаний в localStorage.
- Счётчики задач Backlog и Finished в футере.
- Выпадающее меню пользователя.
- Адаптивное отображение на мобильных устройствах.

## Технологии

- React 18
- TypeScript
- Create React App
- React Router
- CSS
- localStorage
- Jest и React Testing Library

## Установка и запуск

Требуется Node.js и npm.

Установите зависимости:

```bash
npm install
```

Запустите приложение:

```bash
npm start
```

Приложение откроется по адресу http://localhost:3000.

## Тестирование

Запуск тестов:

```bash
npm test
```

Однократный запуск всех тестов:

```bash
npm test -- --watchAll=false
```

## Production-сборка

```bash
npm run build
```

## Структура проекта

```
public/
  index.html
src/
  components/
    Column.tsx
    Footer.tsx
    Header.tsx
    TaskCard.tsx
  data/
    initialData.ts
  hooks/
    useLocalStorage.ts
  pages/
    BoardPage.tsx
    TaskPage.tsx
  types.ts
  App.tsx
  index.css
  index.tsx
  setupTests.ts
  App.test.tsx
```

## Git-ветки

- `main` — основная ветка проекта.
- `setup/react-typescript-project` — первоначальная настройка React и TypeScript.
- `feature/kanban-board-layout` — компоненты и интерфейс канбан-доски.
- `feature/task-management` — управление задачами и localStorage.
- `feature/responsive-layout` — адаптивная вёрстка.
- `test/kanban-components` — тесты, настройки проверки и документация.

Для проверки при push и создании pull request настроен GitHub Actions.
