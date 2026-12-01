
import { DOCUMENT } from '@angular/common';
import {
  Injectable,
  computed,
  inject,
  signal,
} from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  private readonly storageKey = 'helpdesk-lab.theme';

  private readonly currentTheme = signal<Theme>(
    this.loadTheme()
  );

  readonly theme = this.currentTheme.asReadonly();

  readonly isDark = computed(
    () => this.theme() === 'dark'
  );

  constructor() {
    this.applyTheme(this.theme());
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    this.applyTheme(theme);
    this.saveTheme(theme);
  }

  toggleTheme(): void {
    this.setTheme(
      this.isDark() ? 'light' : 'dark'
    );
  }

  private applyTheme(theme: Theme): void {
    this.document.documentElement.setAttribute(
      'data-theme',
      theme
    );
  }

  private loadTheme(): Theme {
    try {
      const savedTheme =
        this.document.defaultView?.localStorage.getItem(
          this.storageKey
        );

      if (
        savedTheme === 'light' ||
        savedTheme === 'dark'
      ) {
        return savedTheme;
      }
    } catch {
      // O armazenamento pode estar indisponível.
    }

    return 'light';
  }

  private saveTheme(theme: Theme): void {
    try {
      this.document.defaultView?.localStorage.setItem(
        this.storageKey,
        theme
      );
    } catch {
      // A alternância continua funcionando sem persistência.
    }
  }
}
