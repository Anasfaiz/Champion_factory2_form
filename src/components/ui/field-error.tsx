type FieldErrorProps = { id: string; message?: string };

export const FieldError = ({ id, message }: FieldErrorProps) =>
  message ? (
    <p id={id} className="mt-1 text-sm leading-tight font-medium text-error">
      {message}
    </p>
  ) : null;

export const RequiredMark = () => (
  <span className="text-error" aria-hidden="true">
    {" "}*
  </span>
);
