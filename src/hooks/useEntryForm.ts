import { useState, type ChangeEvent, type FormEvent } from "react";
import { validStaffService } from "../services/validStaffService";

export function useEntryForm(onSubmit: (data: any) => void) {
  const [formData, setFormData] = useState({ name: "", department: "", role: "" });
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { isValid, messages } = validStaffService(formData);

    if (!isValid) {
      const firstError = Object.values(messages)[0];
      setError(firstError as string);
      return;
    }

    setError("");
    onSubmit(formData);
    setFormData({ name: "", department: "", role: "" });
  };

  return { formData, error, handleChange, handleSubmit };
}
