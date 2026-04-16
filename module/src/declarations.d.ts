declare module "hostApp/Button" {
  import React from "react";
  interface ButtonProps {
    label: string;
    onClick?: () => void;
    variant?: "primary" | "danger" | "ghost";
    disabled?: boolean;
  }
  const Button: React.FC<ButtonProps>;
  export default Button;
}

declare module "hostApp/useLocalStorage" {
  function useLocalStorage<T>(key: string, initialValue: T): readonly [T, (value: T) => void];
  export default useLocalStorage;
}

declare module "hostApp/formatDate" {
  export function formatDate(date: Date): string;
  export function isOverdue(date: Date): boolean;
}