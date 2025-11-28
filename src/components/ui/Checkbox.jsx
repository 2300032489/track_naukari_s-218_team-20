import React from 'react';
import { cn } from '../../utils/cn';

export const Checkbox = ({ 
  label, 
  checked, 
  onChange, 
  error, 
  required = false,
  className = '',
  ...props 
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-start">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          required={required}
          className={cn(
            "h-4 w-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 cursor-pointer mt-0.5",
            error && "border-red-500",
            className
          )}
          {...props}
        />
        <label className="ml-3 text-sm text-text-primary cursor-pointer select-none">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      </div>
      {error && (
        <p className="text-sm text-red-600 ml-7">{error}</p>
      )}
    </div>
  );
};

export default Checkbox;