import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const AccountCredentialsSection = ({ 
  formData, 
  handleInputChange, 
  errors 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: '' };
    
    let score = 0;
    if (password?.length >= 8) score++;
    if (/[A-Z]/?.test(password)) score++;
    if (/[a-z]/?.test(password)) score++;
    if (/[0-9]/?.test(password)) score++;
    if (/[^A-Za-z0-9]/?.test(password)) score++;

    const strengthMap = {
      0: { label: 'Very Weak', color: 'bg-red-500' },
      1: { label: 'Weak', color: 'bg-red-400' },
      2: { label: 'Fair', color: 'bg-yellow-500' },
      3: { label: 'Good', color: 'bg-blue-500' },
      4: { label: 'Strong', color: 'bg-green-500' },
      5: { label: 'Very Strong', color: 'bg-green-600' }
    };

    return { strength: score, ...strengthMap?.[score] };
  };

  const passwordStrength = getPasswordStrength(formData?.password);

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Account Credentials
        </h2>
        <p className="text-text-secondary">
          Create your secure account credentials
        </p>
      </div>
      <div className="space-y-6">
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Create a strong password"
            value={formData?.password}
            onChange={handleInputChange}
            error={errors?.password}
            description="Must be at least 8 characters with uppercase, lowercase, number, and special character"
            required
            className="w-full pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-text-secondary hover:text-text-primary transition-smooth"
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={20} />
          </button>
          
          {formData?.password && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">Password Strength:</span>
                <span className={`text-sm font-medium ${
                  passwordStrength?.strength >= 4 ? 'text-green-600' : 
                  passwordStrength?.strength >= 3 ? 'text-blue-600' :
                  passwordStrength?.strength >= 2 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {passwordStrength?.label}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${passwordStrength?.color}`}
                  style={{ width: `${(passwordStrength?.strength / 5) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData?.confirmPassword}
            onChange={handleInputChange}
            error={errors?.confirmPassword}
            required
            className="w-full pr-12"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-9 text-text-secondary hover:text-text-primary transition-smooth"
          >
            <Icon name={showConfirmPassword ? "EyeOff" : "Eye"} size={20} />
          </button>
        </div>

        {formData?.password && formData?.confirmPassword && (
          <div className="flex items-center space-x-2 mt-2">
            <Icon 
              name={formData?.password === formData?.confirmPassword ? "CheckCircle" : "XCircle"} 
              size={16} 
              className={formData?.password === formData?.confirmPassword ? "text-green-500" : "text-red-500"}
            />
            <span className={`text-sm ${
              formData?.password === formData?.confirmPassword ? "text-green-600" : "text-red-600"
            }`}>
              {formData?.password === formData?.confirmPassword ? "Passwords match" : "Passwords don't match"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountCredentialsSection;