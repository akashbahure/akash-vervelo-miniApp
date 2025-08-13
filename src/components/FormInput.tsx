import { TextInput } from "@mantine/core";
import React from "react";

type FormInputProps = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  type?: string;
};

export const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
}) => {
  return (
    <TextInput
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      error={error}
      type={type}
      size="sm" 
      styles={{
        label: {
          fontWeight: 600,
          fontSize: "0.9rem",
          marginBottom: "0.25rem",
          color: "#2d3748",
          fontFamily:"sans-serif"
        },
        input: {
          padding: "0.5rem",
          border: "1px solid #d1d5db",
          borderRadius: "4px",
          backgroundColor: "#ffffff",
          fontFamily: "'Inter', sans-serif",
          "&:focus": {
            borderColor: "#1e90ff",
            boxShadow: "0 0 0 2px rgba(30, 144, 255, 0.2)",
          },
        },
        error: {
          fontSize: "0.8rem",
          color: "#dc2626",
          fontFamily: "'Inter', sans-serif",
        },
      }}
      mt="sm"
    />
  );
};