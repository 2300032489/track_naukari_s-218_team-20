import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PersonalInfoSection = ({ 
  formData, 
  handleInputChange, 
  errors 
}) => {
  const userRoleOptions = [
    { value: 'recent-graduate', label: 'Recent Graduate' },
    { value: 'experienced-professional', label: 'Experienced Professional' },
    { value: 'career-changer', label: 'Career Changer' },
    { value: 'freelancer', label: 'Freelancer' },
    { value: 'student', label: 'Student' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Personal Information
        </h2>
        <p className="text-text-secondary">
          Let's start with your basic details
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="First Name"
          type="text"
          name="firstName"
          placeholder="Enter your first name"
          value={formData?.firstName}
          onChange={handleInputChange}
          error={errors?.firstName}
          required
          className="w-full"
        />

        <Input
          label="Last Name"
          type="text"
          name="lastName"
          placeholder="Enter your last name"
          value={formData?.lastName}
          onChange={handleInputChange}
          error={errors?.lastName}
          required
          className="w-full"
        />
      </div>
      <Input
        label="Phone Number"
        type="tel"
        name="phoneNumber"
        placeholder="+91 98765 43210"
        value={formData?.phoneNumber}
        onChange={handleInputChange}
        error={errors?.phoneNumber}
        description="Enter your Indian mobile number with +91 prefix"
        required
        className="w-full"
      />
      <Input
        label="Email Address"
        type="email"
        name="email"
        placeholder="your.email@gmail.com"
        value={formData?.email}
        onChange={handleInputChange}
        error={errors?.email}
        description="Please use a Gmail address"
        required
        className="w-full"
      />
      <Input
        label="Date of Birth"
        type="date"
        name="dateOfBirth"
        value={formData?.dateOfBirth}
        onChange={handleInputChange}
        error={errors?.dateOfBirth}
        description="DD/MM/YYYY format"
        required
        className="w-full"
      />
      <Select
        label="User Role"
        options={userRoleOptions}
        value={formData?.userRole}
        onChange={(value) => handleInputChange({ target: { name: 'userRole', value } })}
        error={errors?.userRole}
        placeholder="Select your current status"
        description="Choose the option that best describes you"
        required
        className="w-full"
      />
    </div>
  );
};

export default PersonalInfoSection;
