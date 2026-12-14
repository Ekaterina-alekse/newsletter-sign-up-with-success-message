# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

| Desktop version | Mobile version |
|-----------------|----------------|
| ![Desktop](./screenshots/desktop.png) | ![Mobile](./screenshots/mobile.png) |

### Links
 
[GitHub Pages Link](https://ekaterina-alekse.github.io/newsletter-sign-up-with-success-message/)

## My process

### Built with

- Semantic HTML5 markup
- BEM Methodology (Block, Element, Modifier)
- CSS Custom Properties (Variables)
- Flexbox layouts
- Mobile-first approach & modern fluid typography (`clamp()`)
- Vanilla JavaScript for form validation and DOM manipulation

### What I learned

During this project, I significantly reinforced my skills in separating application states using the BEM methodology. Instead of rendering a single container with mixed entities, I separated the subscription process into two independent screens (`.signup-card` and `.success-message`), making the codebase scalable and modular.

I'm proud of implementing fluid responsive typography without relying on massive media queries:

```css
body {
    min-block-size: 100dvh;
    font-family: Roboto, sans-serif;
    font-size: clamp(0.875rem, 0.6vw + 0.74rem, 1rem);
}
```

I also improved the accessibility (a11y) of dynamic error notifications for screen readers using `aria-describedby` and `aria-live`:

```html
<input class="form__input" placeholder="email@company.com" id="email" name="email" type="email" aria-describedby="email-error" required />
<span class="form__error" aria-live="polite" id="email-error"></span>
```

### Continued development

In future projects, I want to focus deeper on advanced web accessibility standards (WCAG 2.2), keyboard-only navigation workflows, and writing production-ready regular expressions for complex data validation schemas.

### AI Collaboration

I collaborated with an AI assistant to conduct a thorough code review.

- **Tools used:** Gemini.
- **Workflow:** The assistant helped me optimize my initial HTML structure into a clean BEM architecture, resolve fluid container alignment bugs on desktop viewports, and audit accessibility bindings (`aria-*` tags).
- **Outcome:** What worked exceptionally well was debugging edge-case CSS layout shifts when switching states (`display: none`), leading to robust, bug-free centering.

## Author

- GitHub: [Ekaterina-alekse](https://github.com/Ekaterina-alekse)
- Frontend Mentor: [@Ekaterina-alekse](https://www.frontendmentor.io/profile/Ekaterina-alekse)

# Frontend Mentor - Форма подписки на рассылку с уведомлением об успешной отправке

Это решение для [челленджа по созданию формы подписки на Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Челленджи Frontend Mentor помогают улучшить навыки кодинга путем создания реалистичных интерфейсов по профессиональным дизайн-макетам.

## Содержание

- [Обзор](#обзор)
  - [Техническое задание](#техническое-задание)
  - [Скриншот](#скриншот)
  - [Ссылки](#ссылки)
- [Мой процесс](#мой-процесс)
  - [Стек технологий](#стек-технологий)
  - [Чему я научилась](#чему-я-научилась)
  - [Дальнейшее развитие](#дальнейшее-развитие)
  - [Интеграция с ИИ](#интеграция-с-ии)
- [Автор](#автор)

## Обзор

### Техническое задание

Пользователи должны иметь возможность:

- Ввести свой email и отправить форму.
- Увидеть окно успешной отправки со своим email после успешной валидации.
- Получить сообщение об ошибке, если:
  - Поле ввода оставлено пустым.
  - Email-адрес введен в неверном формате.
- Видеть адаптивный интерфейс, оптимизированный под размеры экрана их устройства.
- Видеть интерактивные состояния (hover, focus) для всех кликабельных элементов.

### Скриншот

| Десктопная версия | Мобильная версия |
|-----------------|----------------|
| ![Desktop](./screenshots/desktop.png) | ![Mobile](./screenshots/mobile.png) |

### Ссылки

[Ссылка на GitHub Pages](https://ekaterina-alekse.github.io/newsletter-sign-up-with-success-message/)

## Мой процесс

### Стек технологий

- Семантическая разметка HTML5
- Методология БЭМ (Блок, Элемент, Модификатор)
- Кастомные CSS-переменные
- Модульная сетка Flexbox
- Подход Mobile-first и плавная адаптивная типографика (`clamp()`)
- Чистый JavaScript (Vanilla JS) для валидации и манипуляций с DOM

### Чему я научилась

В ходе выполнения этого проекта я закрепила навык четкого разделения состояний приложения по методологии БЭМ. Вместо создания единого контейнера со смешанным кодом, я разделила интерфейс на два независимых экрана (`.signup-card` и `.success-message`), что сделало стили масштабируемыми и чистыми.

Я довольна реализацией плавной адаптивности шрифтов без написания громоздких медиавыражений:

```css
body {
    min-block-size: 100dvh;
    font-family: Roboto, sans-serif;
    font-size: clamp(0.875rem, 0.6vw + 0.74rem, 1rem);
}
```

Также я улучшила доступность (a11y) динамических уведомлений об ошибках для скринридеров с помощью связки атрибутов `aria-describedby` и `aria-live`:

```html
<input class="form__input" placeholder="email@company.com" id="email" name="email" type="email" aria-describedby="email-error" required />
<span class="form__error" aria-live="polite" id="email-error"></span>
```

### Дальнейшее развитие

В будущих проектах я планирую глубже сфокусироваться на современных стандартах веб-доступности (WCAG 2.2), детальной настройке навигации по сайту исключительно с клавиатуры, а также написании более комплексных регулярных выражений для валидации данных на клиенте.

### Интеграция с ИИ

В процессе разработки я активно взаимодействовала с ИИ-ассистентом для проведения код-ревью.

- **Использованные инструменты:** Gemini.
- **Как это помогло:** ИИ помог оптимизировать начальную разметку, убрать лишнюю вложенность контейнеров, настроить точное абсолютное позиционирование для блоков ошибок и отловить баги с выравниванием десктопной карточки по центру экрана.
- **Результат:** Удалось избежать скачков верстки при динамическом скрытии/отображении элементов через `display: none` и утилитарный класс `.is-hidden`.

## Автор

- GitHub: [Ekaterina-alekse](https://github.com/Ekaterina-alekse)
- Frontend Mentor: [@Ekaterina-alekse](https://www.frontendmentor.io/profile/Ekaterina-alekse)

