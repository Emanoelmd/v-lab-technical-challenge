import React from 'react';
import Label from '../../atoms/Label';
import Input from '../../atoms/Input';

const FormField = ({ label, id, type, placeholder, value, onChange, required }) => {
  return (
    <div className="mb-5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};

export default FormField;