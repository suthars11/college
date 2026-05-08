const AdminCard = ({ children, className = '', hover = true, glass = false }) => {
  return (
    <div
      className={[
        'rounded-xl border p-5 transition-all duration-200',
        glass
          ? 'bg-white/80 backdrop-blur-md border-white/50 shadow-[0_10px_25px_rgba(15,23,42,0.08)]'
          : 'bg-white border-gray-100 shadow-sm',
        hover ? 'hover:-translate-y-0.5 hover:shadow-lg' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
};

export default AdminCard;
