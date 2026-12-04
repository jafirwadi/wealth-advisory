import type { ReactNode } from "react";

type FieldProps = {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string;
  optional?: boolean;
  onDark?: boolean;
  children: ReactNode;
};

/** Label + control + inline error. The control should set aria-describedby to `${id}-error`. */
export function Field({ id, label, error, hint, optional, onDark, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional ? <span className="ml-1.5 font-normal opacity-60">(optional)</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-xs opacity-70">{hint}</p> : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className={onDark ? "mt-1.5 text-sm text-gold" : "mt-1.5 text-sm text-destructive"}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

type ConsentProps = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string | undefined;
  onDark?: boolean;
  children: ReactNode;
};

export function ConsentCheckbox({ id, checked, onChange, error, onDark, children }: ConsentProps) {
  return (
    <div>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-sm accent-(--gold-deep)"
        />
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed opacity-85">
          {children}
        </label>
      </div>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className={onDark ? "mt-1.5 text-sm text-gold" : "mt-1.5 text-sm text-destructive"}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function controlProps(id: string, error: string | undefined) {
  return {
    id,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}
