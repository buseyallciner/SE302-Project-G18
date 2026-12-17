import { test as base } from '@playwright/test'
import { ExpressView } from '../pages/ExpressView'

export const test = base.extend<{ expressView: ExpressView }>({
  expressView: async ({ page, baseURL }, use) => {
    if (!baseURL) {
      throw new Error('Set BASE_URL in .env or GitHub Actions.')
    }
    await use(new ExpressView(page))
  },
})

export { expect } from '@playwright/test'
