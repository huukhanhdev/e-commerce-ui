import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function InputField({ label, error, helperText, className = '', ...props }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-medium text-[#474747]">
          {label}
          {props.required && <span className="text-[#dc2626] ml-1">*</span>}
        </label>
      )}
      <input
        className={`px-4 py-3 border rounded-lg transition-all focus:outline-none ${
          error
            ? 'border-[#dc2626] focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/10'
            : 'border-[#e5e7eb] focus:border-[#0A9E4B] focus:ring-2 focus:ring-[#0A9E4B]/10'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-sm text-[#dc2626]">{error}</span>}
      {helperText && !error && <span className="text-sm text-[#9a9a9a]">{helperText}</span>}
    </div>
  );
}
