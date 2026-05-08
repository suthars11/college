const ToggleSwitch = ({ label, description, checked, onChange, darkMode = false }) => {
  return (
    <div
      className={`flex items-start justify-between gap-4 rounded-xl border p-4 transition-all duration-200 ${
        darkMode ? 'border-gray-700 bg-gray-800/70 hover:bg-gray-800' : 'border-gray-100 bg-gray-50 hover:bg-white'
      }`}
    >
      <div>
        <p className={`text-sm font-medium ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>{label}</p>
        {description ? <p className={`mt-0.5 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p> : null}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
          checked ? 'bg-blue-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};

export default ToggleSwitch;
