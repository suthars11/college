const SettingsLayout = ({ sidebar, children, darkMode = false }) => {
  return (
    <div
      className={`grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)] ${
        darkMode ? 'text-gray-200' : 'text-gray-900'
      }`}
    >
      <aside>{sidebar}</aside>
      <section>{children}</section>
    </div>
  );
};

export default SettingsLayout;
