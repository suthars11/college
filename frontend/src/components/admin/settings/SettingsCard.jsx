const SettingsCard = ({ title, subtitle, children, darkMode = false }) => {
  return (
    <div
      className={`rounded-xl border p-5 shadow-md transition-all duration-200 sm:p-6 ${
        darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-white'
      }`}
    >
      <div className="mb-5">
        <h3 className={`text-lg font-semibold ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>{title}</h3>
        {subtitle ? (
          <p className={`mt-1 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
};

export default SettingsCard;
