import { startTransition, type FormEvent } from 'react';

// React resets forms after an `action` submission; submitting manually keeps
// the user's input when the server returns a validation error.
export function submitWithoutReset(action: (formData: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => action(formData));
  };
}
