import { useId } from "react";
import styles from "./FormField.module.css";

export function Input({
  id,
  name,
  label,
  type = "text",
  placeholder,
  required = false,
  disabled = false,
  helperText,
  error,
  fullWidth = true,
  className,
  ...rest
}) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const controlName = name ?? controlId;
  const helperId = `${controlId}-helper`;
  const errorId = `${controlId}-error`;

  const describedBy = [error && errorId, helperText && helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={[styles.field, fullWidth && styles.fullWidth, className].filter(Boolean).join(" ")}>
      {label && (
        <label htmlFor={controlId} className={styles.label}>
          <span>{label}</span>
          {required && (
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        id={controlId}
        name={controlName}
        type={type}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={[styles.control, error && styles.controlError].filter(Boolean).join(" ")}
        {...rest}
      />
      {helperText && (
        <span id={helperId} className={styles.helperText}>
          {helperText}
        </span>
      )}
      {error && (
        <span id={errorId} role="alert" className={styles.errorText}>
          {error}
        </span>
      )}
    </div>
  );
}
