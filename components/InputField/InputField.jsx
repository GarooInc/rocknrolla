import { useState } from 'react';

const InputField = ({
  label,
  secondaryLabel,
  name,
  type = "text",
  required,
  value,
  onChange,
  onBlur,
  checkError,
  currency,
  onCurrencyChange,
  currencyLabel = "Moneda"
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="inputtype">
      <div className="flex gap-2 justify-start items-center">
        {label && <label className="labelform" htmlFor={name}>{label}
        {required && <span className="text-red-500 ml-1">*</span>}
        </label>}
        {secondaryLabel && focused && (
          <span className="text-xs text-gray-500">{secondaryLabel}</span>
        )}
      </div>
      <div className={currency !== undefined ? "flex gap-2 items-stretch" : undefined}>
        {currency !== undefined && (
          <select
            className="inputfield !w-auto shrink-0"
            aria-label={currencyLabel}
            name={`${name}_moneda`}
            value={currency}
            onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          >
            <option value="GTQ">Q</option>
            <option value="USD">$</option>
          </select>
        )}
        <input
          className="inputfield"
          type={type}
          id={name}
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            onBlur && onBlur(e);
          }}
        />
      </div>
      {checkError && (
        <div className="text-red-600 text-xs mt-1">{checkError}</div>
      )}
    </div>
  );
};

export default InputField;
