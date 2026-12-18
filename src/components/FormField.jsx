export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  as = 'input',
  rows = 3,
  options = [],
}) {
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div className="field-box">
      <label className="field-label" htmlFor={id}>
        {label}
        {required ? ' *' : ''}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={id}
          className={`field-input${error ? ' field-input--error' : ''}`}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      ) : as === 'select' ? (
        <select
          id={id}
          className={`field-input${error ? ' field-input--error' : ''}`}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className={`field-input${error ? ' field-input--error' : ''}`}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      )}

      {error && (
        <span id={describedBy} className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
