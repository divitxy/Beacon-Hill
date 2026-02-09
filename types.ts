
export interface StepContent {
  id: number;
  title: string;
  icon: string;
  instructions: string;
  privacyNote: string;
}

export interface ApplicationData {
  // Step 1
  email: string;
  confirmEmail: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  gender: string;
  phone: string;
  preferredContact: string;
  contactViaTexts: string;

  // Step 2 & 3
  isVerified: boolean;
  resumeText: string;
  mothersFullName: string;
  mothersMaidenName: string;
  fathersFullName: string;
  ssn: string;
  agreedToTerms: boolean;
  infoAccurate: boolean;

  // Step 4
  decisionStatus: 'pending' | 'accepted' | 'rejected' | null;
  paymentMethod: string;
  authorized: boolean;
}
