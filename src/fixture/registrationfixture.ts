import {test as base, Page } from '@playwright/test';
import { PatientRegistrationPage } from '../../src/pages/RegistrationPage';
import { DataGenerator } from '../../src/utils/DataGenerator'; 

export interface PatientData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  organizationName: string;
  title: string;
  password: string;
  confirmPassword: string;
}

type MyFixtures = {
    PatientData:PatientData;
  PatientRegistrationPage: PatientRegistrationPage;
   invalidEmail: string;
  invalidPhone: string;
//  DataGenerator: DataGenerator;
};

export const test=base.extend<MyFixtures>({
    PatientRegistrationPage: async ({ page }, use) => { 
        const patientRegistrationPage = new PatientRegistrationPage(page);
        await use(patientRegistrationPage);
    },
    PatientData : async ({ }, use) => {
        const data = DataGenerator.generatePatientData();
        await use(data);
    },

      invalidEmail: async ({}, use) => {
    await use(DataGenerator.generateInvalidEmail());
  },

  invalidPhone: async ({}, use) => {
    await use(DataGenerator.generateInvalidPhone());
  },

})


export { expect } from '@playwright/test';


