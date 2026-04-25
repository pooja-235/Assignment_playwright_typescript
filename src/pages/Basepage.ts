import { Page, Locator } from '@playwright/test';


//  BasePage class containing common methods for all pages
 
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  
  //  Navigate to a specific URL
   
  async navigateTo(url: string = '') {
    await this.page.goto(url);
  }

  
  //  Wait for a specific URL to appear
   
  async waitForURL(urlPattern: string | RegExp) {
    await this.page.waitForURL(urlPattern);
  }

//select from dropdown after typing in the input field
  async selectFromDropdown(locator: Locator, value: string) {
    await locator.click();
    await locator.fill(value);
    const option = this.page.locator(`text=${value}`).first();
    await option.waitFor();
    await option.click();
  }
  
//    Click on an element

  async click(locator: Locator) {
    await locator.click();
  }

  // Fill input field
   
  async fillInput(locator: Locator, value: string) {
    await locator.clear();
    await locator.fill(value);
  }

  /**
   * Select an option from a dropdown
   */
  async selectOption(locator: Locator, value: string) {
    await locator.selectOption(value);
  }

  /**
   * Get text from element
   */
  async getText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  /**
   * Check if element is enabled
   */
  async isElementEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(locator: Locator, timeout: number = 10000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `./screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Get current URL
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Reload page
   */
  async reloadPage() {
    await this.page.reload();
  }

  /**
   * Check if element exists
   */
  async elementExists(locator: Locator): Promise<boolean> {
    return (await locator.count()) > 0;
  }

  /**
   * Get input value
   */
  async getInputValue(locator: Locator): Promise<string | null> {
    return await locator.inputValue();
  }

  /**
   * Clear input field
   */
  async clearInput(locator: Locator) {
    await locator.clear();
  }

  /**
   * Press a key
   */
  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /**
   * Check element attribute value
   */
  async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
    return await locator.getAttribute(attribute);
  }

  /**
   * Wait for network idle
   */
  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for DOM ready
   */
  async waitForDOMReady() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
