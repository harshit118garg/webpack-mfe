import React from "react";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "danger" | "ghost";
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = "primary", disabled = false }) => {
  const styles: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: "#6366f1", color: "#fff" },
    danger: { backgroundColor: "#ef4444", color: "#fff" },
    ghost: { backgroundColor: "transparent", border: "1px solid #6366f1", color: "#6366f1" },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "8px 16px",
        borderRadius: "6px",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        fontWeight: 600,
        ...styles[variant],
      }}
    >
      {label}
    </button>
  );
};

export default Button;
