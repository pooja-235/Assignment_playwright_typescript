import { Page, Locator ,expect} from '@playwright/test';
import { BasePage } from './Basepage';
import process from 'process';

export class PatientRegistrationPage extends BasePage {

    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly genderSelect: Locator;
    readonly organizationNameInput: Locator;
    readonly titleSelect: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly CreateAccount: Locator;
    readonly successMessage: Locator;
    readonly next: Locator;
    readonly day: Locator;
    readonly month: Locator;
    readonly year: Locator;
    readonly checkbox:Locator;

  constructor(page: Page) {
    super(page);
    // Initialize locators - adjust selectors based on actual page structure
    this.organizationNameInput = page.getByPlaceholder('Select an organization');
    this.titleSelect = page.getByPlaceholder('Select a title');
    this.firstNameInput = page.getByPlaceholder('Legal First Name');
    this.lastNameInput = page.getByPlaceholder('Legal Last Name');
    this.emailInput = page.getByPlaceholder('Email');
    this.phoneInput = page.getByPlaceholder('Phone');
    this.next = page.getByRole('button', { name: 'Next' });
    this.genderSelect = page.getByPlaceholder('Sex at Birth');
    this.day = page.getByPlaceholder('Day');
    this.month = page.getByPlaceholder('Month');
    this.year = page.getByPlaceholder('Year');
    this.passwordInput = page.locator('input[placeholder="Password"][type="password"]');
    this.confirmPasswordInput = page.locator('input[placeholder="Confirm Password"][type="password"]');
    this.checkbox = page.locator('input[type="checkbox"][data-path="consent"]');

    this.CreateAccount = page.getByRole('button', { name: 'Create Account' });
    //this.successMessage = page.locator('[class*="success"], [class*="Success"], .alert-success');
    this.successMessage = page.locator('text=Your account has been created successfully.');

  }

    async navigateToRegistration() {
    await this.navigateTo(process.env.BASE_URL) ;
  }

  
  //   async fillRegistrationForm(patientData: {
  //   firstName: string;
  //   lastName: string;
  //   email: string;
  //   phone: string;
  //   dob: string;
  //   gender: string;
  //   organizationName: string;
  //   title: string;
  //   password: string;
  //   confirmPassword: string;
  // }) {
  //   await this.selectFromDropdown(this.organizationNameInput, patientData.organizationName);
  //   await this.selectFromDropdown(this.titleSelect, patientData.title);
  //   await this.fillInput(this.firstNameInput, patientData.firstName);
  //   await this.fillInput(this.lastNameInput, patientData.lastName);
  //   await this.fillInput(this.emailInput, patientData.email);
  //   await this.fillInput(this.phoneInput, patientData.phone);
  //   await this.next.click();
  // //  await this.selectFromDropdown(this.genderSelect, patientData.gender);
  //    await this.genderSelect.click();
  //   //  const genderOption = this.page.locator(`text=${patientData.gender}`).first();
  //   //  await genderOption.waitFor();
  //   //  await genderOption.click(); 

  //   await this.selectFromDropdown(this.day, patientData.dob.split('/')[0]);
  //   await this.selectFromDropdown(this.month, patientData.dob.split('/')[1]);
  //   await this.selectFromDropdown(this.year, patientData.dob.split('/')[2]);
    
  //   await this.passwordInput.click();
  //   await this.fillInput(this.passwordInput, patientData.password);
  //   await this.confirmPasswordInput.click();
  //   await this.fillInput(this.confirmPasswordInput, patientData.confirmPassword);
  //   await this.checkbox.check();
    
  // }

  async organisationInput( organizationName: string){
    await this.selectFromDropdown(this.organizationNameInput, organizationName);
  }

    async title( title: string){
    await this.selectFromDropdown(this.titleSelect, title);
    }

  async firstName( firstName: string){
    await this.fillInput(this.firstNameInput, firstName);
  }
   async lastName( lastName: string){
    await this.fillInput(this.lastNameInput, lastName);
  }
    async email( email: string){
    await this.fillInput(this.emailInput, email);
    }
      async phone( phone: string){
    await this.fillInput(this.phoneInput, phone);
      }
      async gender( gender: string){
         await this.genderSelect.click();
         const genderOption = this.page.locator(`text=${gender}`).first();
         await genderOption.waitFor();
         await genderOption.click(); 
      }
      async dob( dateofbirth: string){
        await this.selectFromDropdown(this.day, dateofbirth.split('/')[0]);
        await this.selectFromDropdown(this.month, dateofbirth.split('/')[1]);
        await this.selectFromDropdown(this.year, dateofbirth.split('/')[2]);
      } 

      async password( password: string){
        await this.passwordInput.click();
        await this.fillInput(this.passwordInput, password);
      }
      async confirmPassword( confirmPassword: string){
        await this.confirmPasswordInput.click();
        await this.fillInput(this.confirmPasswordInput, confirmPassword);
      }

      async agreeToTerms(){
        await this.checkbox.check();
      }

      async nextButton(){
        await this.next.click();
      }

      async errorMessageForValidphone(){
        await expect(this.page.getByText('Please enter a valid phone number')).toBeVisible();
      }

      async createAccount(){
        await this.CreateAccount.click();
      }

      async getEmailValidationMessage() {
        const message = await this.page
                        .locator('input[type="email"]')
                        .evaluate((el) => (el as HTMLInputElement).validationMessage);
        console.log(message);
        expect(message).not.toBe('');
      
}

      async getPhoneValidationMessage() {
          await expect(this.page.getByText('Please enter a valid phone number')).toBeVisible();
      }

      async passwordMismatchMessage() {
          await expect(this.page.getByText('Passwords do not match')).toBeVisible();
      }
      async errorMessageForMissingFirstName(){
          await expect(this.page.getByText('First Name is required')).toBeVisible();
      }

      async errorMessageForMissingLastName(){
      await expect(this.page.getByText('Last Name is required')).toBeVisible();
}

    async errorMessageForMissingEmail(){
          await expect(this.page.getByText('Please enter a valid email address')).toBeVisible();
    }

    async invalidpasswordMessage(){
          await expect(this.page.getByText('Password must be at least 8 characters and include a number, an uppercase letter and special character')).toBeVisible();
    }

    async  validateSuccessMessage() {
         const successMessage = this.page.locator('text=Your account has been created successfully.');
        // Check visibility
          await expect(successMessage).toBeVisible();

         // Validate full text (optional but better)
           await expect(successMessage).toContainText(
              'Your account has been created successfully. Please sign in to continue.'
              );
          await this.takeScreenshot('registration-success.png');

}


}