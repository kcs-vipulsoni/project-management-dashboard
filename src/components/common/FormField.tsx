import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
}

function FormField({
  label,
  children,
}: FormFieldProps) {
  return (
    <div className="form-field">
      <label>{label}</label>
      {children}
    </div>
  );
}

export default FormField;