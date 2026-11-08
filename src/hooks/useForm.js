import { useState } from 'react';

/**
 * Small form helper: values, touched-aware errors, and submit handling.
 * Errors show once a field is blurred or after the first submit attempt.
 */
export default function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const allErrors = validate(values);
  const errors = Object.fromEntries(Object.entries(allErrors).filter(([k]) => submitted || touched[k]));

  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const bind = (name) => ({
    id: name,
    value: values[name],
    onChange: (e) => set(name, e.target.value),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const handleSubmit = (onValid) => (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(allErrors).length === 0) onValid(values);
  };

  return { values, errors, set, bind, handleSubmit, isValid: Object.keys(allErrors).length === 0 };
}
