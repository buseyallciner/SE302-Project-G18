import type { Page } from '@playwright/test'

export class ExpressView {
  constructor(private readonly page: Page) {}

  async open() {
    // Keep the full assigned path and query string.
    await this.page.goto('')
  }
}
