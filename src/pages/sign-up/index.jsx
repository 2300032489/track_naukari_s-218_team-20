import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Checkbox';
import FormHeader from './components/FormHeader';
import PersonalInfoSection from './components/PersonalInfoSection';
import AccountCredentialsSection from './components/AccountCredentialsSection';
import ProgressIndicator from './components/ProgressIndicator';

const SignUp = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    dateOfBirth: '',
    userRole: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^\+91\s?[6-9]\d{4}\s?\d{5}$/;
    return phoneRegex.test(phone);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasMinLength = password?.length >= 8;

    return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar && hasMinLength;
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData?.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData?.phoneNumber?.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!validatePhoneNumber(formData?.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid Indian phone number (+91 format)';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please enter a valid Gmail address';
    }

    if (!formData?.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      if (age < 16) {
        newErrors.dateOfBirth = 'You must be at least 16 years old';
      }
    }

    if (!formData?.userRole) {
      newErrors.userRole = 'Please select your user role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData?.password)) {
      newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
    }

    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePreviousStep = () => {
    setCurrentStep(1);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateStep2()) {
      return;
    }

    setIsLoading(true);

    try {
      // Mock API call - simulate registration
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock successful registration
      const userData = {
        id: Date.now(),
        name: `${formData?.firstName} ${formData?.lastName}`,
        email: formData?.email,
        phone: formData?.phoneNumber,
        role: formData?.userRole,
        dateOfBirth: formData?.dateOfBirth,
        registeredAt: new Date()?.toISOString()
      };

      // Store user data in localStorage (mock authentication)
      localStorage.setItem('jobTracker_user', JSON.stringify(userData));
      localStorage.setItem('jobTracker_isAuthenticated', 'true');

      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <FormHeader />

        <div className="bg-card rounded-xl shadow-elevated p-8 border border-border">
          <ProgressIndicator currentStep={currentStep} totalSteps={2} />

          <form onSubmit={handleSubmit} className="space-y-8">
            {currentStep === 1 ? (
              <PersonalInfoSection
                formData={formData}
                handleInputChange={handleInputChange}
                errors={errors}
              />
            ) : (
              <AccountCredentialsSection
                formData={formData}
                handleInputChange={handleInputChange}
                errors={errors}
              />
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <Checkbox
                  label="I agree to the Terms of Service and Privacy Policy"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e?.target?.checked)}
                  error={errors?.terms}
                  required
                />
              </div>
            )}

            {errors?.submit && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-red-600 text-sm">{errors?.submit}</p>
              </div>
            )}

            <div className="flex justify-between pt-6">
              {currentStep === 1 ? (
                <div className="flex-1 flex justify-end">
                  <Button
                    type="button"
                    variant="default"
                    onClick={handleNextStep}
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="px-8"
                  >
                    Continue
                  </Button>
                </div>
              ) : (
                <div className="flex-1 flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePreviousStep}
                    iconName="ArrowLeft"
                    iconPosition="left"
                  >
                    Back
                  </Button>

                  <Button
                    type="submit"
                    variant="default"
                    loading={isLoading}
                    iconName="UserPlus"
                    iconPosition="left"
                    className="px-8"
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-text-secondary">
            By creating an account, you agree to our{' '}
            <a href="#" className="text-primary hover:text-primary/80 font-medium">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary hover:text-primary/80 font-medium">
              Privacy Policy
            </a>
          </p>
        </div>

        {/* Sign In Link - NEW */}
        <div className="mt-6 text-center">
          <p className="text-sm text-text-secondary">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-primary hover:text-primary/80 font-medium underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;