interface InputProps {
  placeholder: string;
  onChange: (value: string) => void;
}

export function CustomInput({ placeholder, onChange }: Readonly<InputProps>) {
  return <input placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />;
}
