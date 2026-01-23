import React from 'react';
import Label from '../../atoms/Label';
import Input from '../../atoms/Input';
import TextArea from '../../atoms/TextArea';

const FormField = ({ label, id, type, placeholder, value, onChange, required, error, isTextArea = false, maxLength }) => {
  return (
    <div className="mb-5">
      <Label htmlFor={id}>{label}</Label>
      
      {isTextArea ? (
        <TextArea
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          maxLength={maxLength}
        />
      ) : (
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
      )}

      {error && (
        <span className="text-xs text-red-500 font-bold mt-1 block">
          {error}
        </span>
      )}
    </div>
  );
};

export default FormField;