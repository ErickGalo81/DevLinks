export function LinkButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      className="
        block w-full p-4 mb-3 text-center 
        bg-white/80 backdrop-blur-sm
        rounded-2xl 
        text-slate-700 font-semibold
        shadow-sm border border-white/50
        transition-all duration-300
        
        
        hover:-translate-y-1 hover:shadow-lg hover:bg-white
        hover:text-pink-600
      "
    >
      {children}
    </a>
  );
}