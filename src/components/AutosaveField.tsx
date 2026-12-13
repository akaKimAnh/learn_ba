import { useState } from "react";

export function AutosaveField({
  label,
  value,
  save,
  rows,
  maxLength,
}: {
  label: string;
  value: string;
  save: (next: string) => void;
  rows?: number;
  maxLength?: number;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const shared = {
    value: editing ?? value,
    maxLength,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setEditing(event.target.value);
      save(event.target.value);
    },
    onBlur: () => setEditing(null),
  };
  return (
    <label>
      {label}
      {rows ? <textarea {...shared} rows={rows} /> : <input {...shared} />}
    </label>
  );
}
