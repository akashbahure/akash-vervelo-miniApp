import { Button } from "@mantine/core";
import type React from "react";
import { useNavigate } from "@tanstack/react-router";

type SubmitButtonProps = {
  label: string;
  to?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  label,
  to,
  type = "submit",
  onClick,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) onClick();
    if (to) navigate({ to });
  };

  return (
    <Button
      type={type}
      fullWidth
      mt="sm"
      radius="sm"
      size="sm"
      variant="filled"
      color="#1e90ff" 
      styles={{
        root: {
          fontWeight: 400,
          fontSize: "0.9rem",
          borderRadius:"12px",
          padding:"6px",
          letterSpacing: "0.5px",
          fontFamily: "'Inter', sans-serif",
          backgroundColor: "blue",
          border: "1px solid black",
          "&:hover": {
            backgroundColor: "#1c86ee",
            borderColor: "#1c86ee",
            transform: "translateY(-1px)",
          },
        },
      }}
      onClick={handleClick}
    >
      {label}
    </Button>
  );
};