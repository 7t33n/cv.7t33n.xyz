export interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header class="header" role="banner">
      <div class="header__container">
        <div class="header__logo">
          <a href="/">
            <img src="./assets/logo.svg" alt={title} />
          </a>
        </div>

        <div class="header__right">
          <input
            class="header__theme-radio"
            type="radio"
            name="theme"
            value="auto"
            id="theme-auto"
            checked
            aria-label="Theme: Auto"
          />
          <input
            class="header__theme-radio"
            type="radio"
            name="theme"
            value="light"
            id="theme-light"
            aria-label="Theme: Light"
          />
          <input
            class="header__theme-radio"
            type="radio"
            name="theme"
            value="dark"
            id="theme-dark"
            aria-label="Theme: Dark"
          />
          <details class="header__theme">
            <summary class="header__theme-toggle" aria-label="Theme selector">
              <svg
                class="header__theme-icon"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" />
                <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
              </svg>
            </summary>
            <div class="header__theme-panel">
              <label
                class="header__theme-option header__theme-option--auto"
                for="theme-auto"
              >
                Auto
              </label>
              <label
                class="header__theme-option header__theme-option--light"
                for="theme-light"
              >
                Light
              </label>
              <label
                class="header__theme-option header__theme-option--dark"
                for="theme-dark"
              >
                Dark
              </label>
            </div>
          </details>
          <nav class="header__lang" aria-label="Language selector">
            <a
              class="header__lang-item"
              href="/index.html"
              aria-label="English Version"
            >
              EN
            </a>
            <a
              class="header__lang-item"
              href="/ru.html"
              aria-label="Russian Version"
            >
              RU
            </a>
          </nav>

          <div class="header__links">
            <a
              class="header__link"
              href="https://github.com/7t33n/cv.7t33n.xyz"
              aria-label="GitHub repository (opens in new tab)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                class="header__link-icon header__link-icon--github"
                src="./assets/github.svg"
                alt=""
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
