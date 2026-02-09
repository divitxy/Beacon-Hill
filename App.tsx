
import React, { useState } from 'react';
import AccordionItem from './components/AccordionItem';
import FormStep1 from './components/FormStep1';
import FormStep2 from './components/FormStep2';
import FormStep3 from './components/FormStep3';
import FormStep4 from './components/FormStep4';
import { ApplicationData } from './types';

const App: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [formData, setFormData] = useState<ApplicationData>({
    email: '',
    confirmEmail: '',
    firstName: '',
    middleName: '',
    lastName: '',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
    gender: 'Male',
    phone: '',
    preferredContact: '',
    contactViaTexts: '',
    isVerified: false,
    resumeText: '',
    mothersFullName: '',
    mothersMaidenName: '',
    fathersFullName: '',
    ssn: '',
    agreedToTerms: false,
    infoAccurate: false,
    decisionStatus: null,
    paymentMethod: '',
    authorized: false
  });
  
  const handleNextStep = () => {
    if (activeStep < 4) setActiveStep(activeStep + 1);
  };

  const handlePrevStep = () => {
    if (activeStep > 1) setActiveStep(activeStep - 1);
  };

  const renderStep = () => {
    switch (activeStep) {
      case 1: return <FormStep1 formData={formData} setFormData={setFormData} />;
      case 2: return <FormStep2 />;
      case 3: return <FormStep3 formData={formData} setFormData={setFormData} />;
      case 4: return <FormStep4 formData={formData} setFormData={setFormData} />;
      default: return null;
    }
  };

  const getStepTitle = () => {
    switch (activeStep) {
      case 4: return `MODE OF PAYMENT - Step ${activeStep} of 4`;
      default: return `Step ${activeStep} of 4`;
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background Watermark/Overlay style mimic */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
        <i className="fa-solid fa-lighthouse text-[800px]"></i>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
        
        {/* LEFT COLUMN: NAVIGATION / INSTRUCTIONS (Constant across steps) */}
        <div className="lg:col-span-4 sticky top-12">
          <div className="space-y-3">
            <AccordionItem
              title="Submit Interest Form and Resume"
              icon="fa-solid fa-file-contract"
              isActive={activeStep === 1}
              onClick={() => setActiveStep(1)}
            >
              <p>• Instructions: Fill out the form with your details, including your name, email, and resume. Ensure that your information is accurate to avoid delays.</p>
              <p>• Privacy Note: Your personal information will only be used for recruitment purposes. It will not be shared without your consent.</p>
            </AccordionItem>

            <AccordionItem
              title="Complete Identity Verification"
              icon="fa-regular fa-circle-check"
              isActive={activeStep === 2}
              onClick={() => setActiveStep(2)}
            >
              <p>• Instructions: Verify your identity by providing a valid ID or other necessary documentation. This helps us confirm your eligibility for the role.</p>
              <p>• Privacy Note: Your data is encrypted and stored securely. We adhere to strict privacy regulations to protect your identity.</p>
            </AccordionItem>

            <AccordionItem
              title="Instant Decision"
              icon="fa-regular fa-lightbulb"
              isActive={activeStep === 3}
              onClick={() => setActiveStep(3)}
            >
              <p>• Instructions: After submitting your application and verifying your identity, our system will process your application, and you’ll receive a decision promptly.</p>
              <p>• Privacy Note: Automated decisions are made based on your qualifications and role fit. Contact us if you have questions about the process.</p>
            </AccordionItem>

            <AccordionItem
              title="Set Up Direct Deposit"
              icon="fa-solid fa-building-columns"
              isActive={activeStep === 4}
              onClick={() => setActiveStep(4)}
            >
              <p>• Instructions: If hired, provide your banking information for direct deposit of your salary. Ensure accuracy to prevent payment issues.</p>
              <p>• Privacy Note: Banking details are handled securely and used only for payroll purposes.</p>
            </AccordionItem>
          </div>
        </div>

        {/* RIGHT COLUMN: THE DYNAMIC FORM (Changes based on Step) */}
        <div className="lg:col-span-8 bg-transparent min-h-[600px]">
          {/* Header & Progress Indicator */}
          <div className="mb-8">
            <div className="mb-2">
              <span className="text-[16px] font-medium text-gray-700">{getStepTitle()}</span>
            </div>
            <div className="w-full bg-gray-200 h-[10px] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#066aab] transition-all duration-700 ease-in-out" 
                style={{ width: `${(activeStep / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-transparent p-2 rounded-lg">
             {renderStep()}

             <div className="mt-8 flex flex-col items-start gap-4">
                {activeStep > 1 && (
                  <button 
                    onClick={handlePrevStep}
                    className="bg-[#066aab] text-white px-6 py-2 rounded font-bold text-[14px] hover:bg-[#05588f] transition-all min-w-[100px]"
                  >
                    Previous
                  </button>
                )}
                <button 
                  onClick={activeStep === 4 ? () => alert('Application Submitted') : handleNextStep}
                  className="bg-[#066aab] text-white px-6 py-2 rounded font-bold text-[14px] hover:bg-[#05588f] transition-all min-w-[100px]"
                >
                  {activeStep === 4 ? 'Submit' : 'Next'}
                </button>
             </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        /* Custom radio styling to match screenshot */
        input[type='radio'] {
           accent-color: #066aab;
           width: 16px;
           height: 16px;
        }
        input[type='checkbox'] {
           accent-color: #066aab;
           width: 16px;
           height: 16px;
        }
      `}</style>
    </div>
  );
};

export default App;
