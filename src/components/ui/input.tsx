import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

function Input({
  label,
  ...props
}: Props) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}

      <input
        {...props}
        className="w-full rounded-xl border bg-background px-4 py-3 outline-none transition focus:border-primary"
      />
    </div>
  );
}

export { Input };
export default Input;