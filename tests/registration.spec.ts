//import { test, expect } from '@playwright/test';
import { test, expect } from '../src/fixture/registrationfixture';
import { DataGenerator } from '../src/utils/DataGenerator';
import testData from '../src/data/testData.json';
import { PatientRegistrationPage } from '../src/pages/RegistrationPage';


test.describe('Patient Registration Tests', () => {

    test('validate successful patient registration datageneraotr', async ({ PatientRegistrationPage, PatientData }) => {
  
            await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(PatientData.organizationName);
            await PatientRegistrationPage.title(PatientData.title);
            await PatientRegistrationPage.firstName(PatientData.firstName);
            await PatientRegistrationPage.lastName(PatientData.lastName);
            await PatientRegistrationPage.email(PatientData.email);
            await PatientRegistrationPage.phone(PatientData.phone);
            await PatientRegistrationPage.next.click();
            await PatientRegistrationPage.gender(PatientData.gender);
            await PatientRegistrationPage.dob(PatientData.dob);
            await PatientRegistrationPage.password(PatientData.password);
            await PatientRegistrationPage.confirmPassword(PatientData.confirmPassword);
            await PatientRegistrationPage.agreeToTerms();
            await PatientRegistrationPage.createAccount();
            await PatientRegistrationPage.validateSuccessMessage();
            
    });

        test('bountry test scenario from json', async ({ PatientRegistrationPage }) => {
            await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(testData.boundaryTestCases[0].organizationName);
            await PatientRegistrationPage.title(testData.boundaryTestCases[0].title);
            await PatientRegistrationPage.firstName(testData.boundaryTestCases[0].firstName);
            await PatientRegistrationPage.lastName(testData.boundaryTestCases[0].lastName);
            await PatientRegistrationPage.email(testData.boundaryTestCases[0].email);
            await PatientRegistrationPage.phone(testData.boundaryTestCases[0].phone);
            await PatientRegistrationPage.next.click();
            await PatientRegistrationPage.gender(testData.boundaryTestCases[0].gender);
            await PatientRegistrationPage.dob(testData.boundaryTestCases[0].dob);
            await PatientRegistrationPage.password(testData.boundaryTestCases[0].password);
            await PatientRegistrationPage.confirmPassword(testData.boundaryTestCases[0].confirmPassword);
            await PatientRegistrationPage.agreeToTerms();
            await PatientRegistrationPage.createAccount();
    });
});


test.describe('Negative scenario', () => {
    test('validate patient registration with invalid email', async ({ PatientRegistrationPage ,PatientData,invalidEmail   }) => {
         await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(PatientData.organizationName);
            await PatientRegistrationPage.title(PatientData.title);
            await PatientRegistrationPage.firstName(PatientData.firstName);
            await PatientRegistrationPage.lastName(PatientData.lastName);
            await PatientRegistrationPage.email(invalidEmail);
            await PatientRegistrationPage.nextButton();
            await PatientRegistrationPage.getEmailValidationMessage();
    });

    test('validate patient registration with invalid phone', async ({ PatientRegistrationPage ,PatientData,invalidPhone   }) => {
         await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(PatientData.organizationName);
            await PatientRegistrationPage.title(PatientData.title);
            await PatientRegistrationPage.firstName(PatientData.firstName);
            await PatientRegistrationPage.lastName(PatientData.lastName);
            await PatientRegistrationPage.email(PatientData.email);
            await PatientRegistrationPage.phone(invalidPhone);
            await PatientRegistrationPage.nextButton();
            await PatientRegistrationPage.getPhoneValidationMessage();
    });

    test('validate patient registration with missing required fields', async ({ PatientRegistrationPage ,PatientData}) => {
         await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(PatientData.organizationName);
            await PatientRegistrationPage.title(PatientData.title);
            await PatientRegistrationPage.nextButton();
            await PatientRegistrationPage.errorMessageForMissingFirstName();
            await PatientRegistrationPage.errorMessageForMissingLastName();
            await PatientRegistrationPage.errorMessageForMissingEmail();    

    });

    test('validate patient registration with password mismatch', async ({ PatientRegistrationPage,PatientData }) => {
          await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(PatientData.organizationName);
            await PatientRegistrationPage.title(PatientData.title);
            await PatientRegistrationPage.firstName(PatientData.firstName);
            await PatientRegistrationPage.lastName(PatientData.lastName);
            await PatientRegistrationPage.email(PatientData.email);
            await PatientRegistrationPage.phone(PatientData.phone);
            await PatientRegistrationPage.next.click();
            await PatientRegistrationPage.gender(PatientData.gender);
            await PatientRegistrationPage.dob(PatientData.dob);
            await PatientRegistrationPage.password(PatientData.password);
            await PatientRegistrationPage.confirmPassword(PatientData.email);
            await PatientRegistrationPage.agreeToTerms();
            await PatientRegistrationPage.createAccount();
            await PatientRegistrationPage.passwordMismatchMessage();
    });

    
    test('validate patient registration with invalid password criteria', async ({ PatientRegistrationPage,PatientData }) => {
          await PatientRegistrationPage.navigateToRegistration();
            await PatientRegistrationPage.organisationInput(PatientData.organizationName);
            await PatientRegistrationPage.title(PatientData.title);
            await PatientRegistrationPage.firstName(PatientData.firstName);
            await PatientRegistrationPage.lastName(PatientData.lastName);
            await PatientRegistrationPage.email(PatientData.email);
            await PatientRegistrationPage.phone(PatientData.phone);
            await PatientRegistrationPage.next.click();
            await PatientRegistrationPage.gender(PatientData.gender);
            await PatientRegistrationPage.dob(PatientData.dob);
            await PatientRegistrationPage.password(PatientData.firstName);  //Intentionally using first name as password to cause mismatch
            await PatientRegistrationPage.confirmPassword(PatientData.email);
            await PatientRegistrationPage.agreeToTerms();
            await PatientRegistrationPage.createAccount();
            await PatientRegistrationPage.invalidpasswordMessage();
    });
});






