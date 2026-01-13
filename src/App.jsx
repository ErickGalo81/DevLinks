import { useState, useEffect } from 'react';
import { Profile } from './components/Profile';
import { LinkButton } from './components/LinkButton';

function App() {
  const [user, setUser] = useState({
    avatar_url: 'https://github.com/github.png',
    name: 'Carregando...',
    bio: ''
  });

  useEffect(() => {
    fetch('https://api.github.com/users/ErickGalo81') 
      .then(response => response.json())
      .then(data => setUser(data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-10 px-4">
      <div className="w-full max-w-md animate-fade-in-down">

        <Profile
          avatar={user.avatar_url}
          name={user.name || "Seu Nome"} 
          bio={user.bio || "Programador Fullstack"}
        />

        <div className="w-full px-2">
            <LinkButton href="https://www.linkedin.com/in/erickpereira9/">
                LinkedIn Profissional
            </LinkButton>

            <LinkButton href="https://github.com/ErickGalo81/ErickDev">
                Portfólio (GitHub)
            </LinkButton>

          
            
            
            <LinkButton href="https://instagram.com/erickp_pereira">
                Instagram
            </LinkButton>
        </div>

        <footer className="mt-12 text-center text-white/90 text-sm font-medium drop-shadow-sm">
           Desenvolvido por {user.name || "Erick Pereira"} 🚀
        </footer>

      </div>
    </div>
  );
}

export default App;