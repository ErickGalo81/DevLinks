export function Profile({ avatar, name, bio }) {
  return (
    <div className="flex flex-col items-center mb-8">
      <div className="p-1 bg-white rounded-full shadow-xl mb-4">
        <img
          src={avatar}
          alt={name}
          className="w-28 h-28 rounded-full object-cover border-4 border-white"
        />
      </div>
      
      <h1 className="text-3xl font-bold text-white drop-shadow-md mb-1">
        {name}
      </h1>
      
      <p className="text-white/90 font-medium text-sm bg-white/20 px-4 py-1 rounded-full backdrop-blur-md">
        {bio}
      </p>
    </div>
  );
}