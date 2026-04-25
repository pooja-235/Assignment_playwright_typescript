import { faker } from '@faker-js/faker';

/**
 * Utility class for generating test data using Faker
 */
export class DataGenerator {
  
  //  Generate random patient data
   
  static generatePatientData() {
    const dob = faker.date.birthdate({ min: 18, max: 80, mode: 'age' });
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const formattedDob = `${dob.getDate().toString().padStart(2, '0')}/${
    months[dob.getMonth()]
    }/${dob.getFullYear()}`;
    const password = this.generateSecurePassword();
    const ukPhone = faker.string.numeric(9); // remaining digits
    const phoneNumber = `07${ukPhone}`;
    
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      phone: phoneNumber,
      dob: formattedDob,
      organizationName: faker.helpers.arrayElement(['Maissara Al-Rikabi', 'Michael Coupe', 'PRIORY HOSPITAL NORTH LONDON','Solihull Health Check Clinic']),
      gender: faker.helpers.arrayElement(['Male', 'Female', 'Other']),
      title: faker.helpers.arrayElement(['Mr.', 'Ms.', 'Prof.', 'Nurse', 'Dr.', 'Mrs.', 'Miss']),
      password: password,
      confirmPassword: password,
    };
  }

  /**
   * Generate multiple patient records
   */
  static generateMultiplePatients(count: number) {
    const patients = [];
    for (let i = 0; i < count; i++) {
      patients.push(this.generatePatientData());
    }
    return patients;
  }

  /**
   * Generate invalid email
   */
  static generateInvalidEmail() {
    return faker.helpers.arrayElement([
      'invalid.email',
      '@example.com',
      'test@',
      'test@.com',
    ]);
  }

  /**
   * Generate invalid phone
   */
  static generateInvalidPhone() {
    return faker.helpers.arrayElement(['123','12987','08162234']);
  }

  /**
   * Generate valid email
   */
  static generateValidEmail() {
    return faker.internet.email();
  }

  /**
   * Generate valid phone
   */
  static generateValidPhone() {
    return faker.phone.number('+44 7### ######');
  }

  /**
   * Generate patient with specific data (for boundary testing)
   */
  static generatePatientWithSpecificData(overrides: any = {}) {
    return {
      ...this.generatePatientData(),
      ...overrides,
    };
  }

  /**
   * Generate patient with very long names
   */
  static generatePatientWithLongNames() {
    return this.generatePatientWithSpecificData({
      firstName: 'A'.repeat(100),
      lastName: 'B'.repeat(100),
    });
  }

  /**
   * Generate patient with special characters
   */
  static generatePatientWithSpecialCharacters() {
    return this.generatePatientWithSpecificData({
      firstName: "O'Brien-Smith",
      lastName: "Müller-Martínez",
    });
  }

  /**
   * Generate patient with minimum age
   */
  static generateMinorPatient() {
    const dob = faker.date.birthdate({ min: 1, max: 17, mode: 'age' });
    return this.generatePatientWithSpecificData({
      dob: dob.toISOString().split('T')[0],
    });
  }

  /**
   * Generate patient with maximum age
   */
  static generateSeniorPatient() {
    const dob = faker.date.birthdate({ min: 100, max: 120, mode: 'age' });
    return this.generatePatientWithSpecificData({
      dob: dob.toISOString().split('T')[0],
    });
  }

  /**
   * Generate unique email
   */
  static generateUniqueEmail() {
    return `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`;
  }

  /**
   * Generate secure password with uppercase, lowercase, number, and special character
   */
  static generateSecurePassword() {
    const upperCase = faker.string.alpha({ length: 1, casing: 'upper' });
    const lowerCase = faker.string.alpha({ length: 4, casing: 'lower' });
    const number = faker.number.int({ min: 0, max: 9 }).toString();
    const specialChar = faker.helpers.arrayElement(['!', '@', '#', '$', '%']);
    const randomChars = faker.string.alphanumeric(3);
    
    const password = upperCase + lowerCase + number + specialChar + randomChars;
    return password.split('').sort(() => 0.5 - Math.random()).join('');
  } 
}
