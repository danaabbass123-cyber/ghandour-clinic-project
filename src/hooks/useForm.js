import { useState } from 'react'

// Step 1: define the function
export default function useForm(initialValues, onSubmit) {

  // Step 2: the form values, loading and error grouped together
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Step 3: one onChange that handles ALL inputs (uses the input's name)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  // Step 4: submit with try...catch
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the page from reloading
    try {
      setLoading(true);
      setError(null);
      await onSubmit(values);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 5: return what the component needs
  return { values, loading, error, handleChange, handleSubmit };
}
