export type FormState = {
  fieldErrors: Record<string, string[]>;
  formError?: string;
  /** Submitted non-secret values, so the form keeps them after an error. */
  values: Record<string, string>;
};

export const initialFormState: FormState = { fieldErrors: {}, values: {} };
