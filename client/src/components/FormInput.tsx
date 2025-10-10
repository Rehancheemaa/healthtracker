import React, { InputHTMLAttributes, forwardRef } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerClass?: string;
  labelClass?: string;
  inputClass?: string;
  errorClass?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({
    label,
    error,
    id,
    className = '',
    containerClass = 'mb-5',
    labelClass = 'block text-sm font-medium text-gray-700 mb-1',
    inputClass = 'block w-full rounded-md shadow-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm border-gray-300',
    errorClass = 'mt-1 text-sm text-red-600',
    startIcon,
    endIcon,
    ...props
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = Boolean(error);
    const inputStyles = `appearance-none border ${
      hasError
        ? 'border-red-300 text-red-900 placeholder-red-300 focus:outline-none focus:ring-red-500 focus:border-red-500'
        : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500'
    } ${inputClass} ${startIcon ? 'pl-10' : ''} ${endIcon ? 'pr-10' : ''}`;

    return (
      <div className={containerClass}>
        {label && (
          <label htmlFor={inputId} className={labelClass}>
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <div className="relative rounded-md shadow-sm">
          {startIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">{startIcon}</span>
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={inputStyles}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={hasError ? `${inputId}-error` : undefined}
            {...props}
          />
          {endIcon && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">{endIcon}</span>
            </div>
          )}
        </div>
        {hasError && (
          <p className={errorClass} id={`${inputId}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

export default FormInput;