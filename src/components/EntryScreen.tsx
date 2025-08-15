import React, { useState, useEffect } from 'react';

interface EntryScreenProps {
  onEnter: () => void;
}

export const EntryScreen: React.FC<EntryScreenProps> = ({ onEnter }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [matrixRain, setMatrixRain] = useState<string[]>([]);

  // Caractères Matrix pour la pluie
  const matrixChars = ['0', '1', 'ア', 'イ', 'ウ', 'エ', 'オ', 'カ', 'キ', 'ク', 'ケ', 'コ', 'サ', 'シ', 'ス', 'セ', 'ソ'];

  // Animation de glitch périodique
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  // Génération de la pluie Matrix au hover
  useEffect(() => {
    if (isHovered) {
      const rainInterval = setInterval(() => {
        setMatrixRain(prev => {
          const newRain = [...prev];
          // Ajouter de nouveaux caractères
          for (let i = 0; i < 3; i++) {
            newRain.push(matrixChars[Math.floor(Math.random() * matrixChars.length)]);
          }
          // Limiter le nombre de caractères
          return newRain.slice(-20);
        });
      }, 100);

      return () => {
        clearInterval(rainInterval);
        setMatrixRain([]);
      };
    }
  }, [isHovered, matrixChars]);

  const handleClick = () => {
    setIsClicked(true);
    // Animation de transition Matrix avant d'entrer
    setTimeout(() => {
      onEnter();
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden">
      {/* Effet de transition Matrix lors du clic */}
      {isClicked && (
        <>
          {/* Pluie de code Matrix */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute text-green-400 font-mono text-sm opacity-80 animate-matrix-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`
                }}
              >
                {matrixChars[Math.floor(Math.random() * matrixChars.length)]}
              </div>
            ))}
          </div>
          
          {/* Effet de scan horizontal */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-full h-1 bg-green-400/60 animate-scan-transition" />
          </div>
          
          {/* Effet de dissolution */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-400/10 to-transparent animate-matrix-dissolve pointer-events-none" />
        </>
      )}

      {/* Bouton ENTRER avec style Matrix */}
      <div className="relative z-10">
        <button
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          disabled={isClicked}
          className={`
            relative group px-10 py-4
            bg-black border-2 border-green-400/50
            text-green-400 font-mono font-bold text-xl tracking-[0.3em]
            transition-all duration-300 ease-out
            hover:border-green-400 hover:text-white
            hover:shadow-2xl hover:shadow-green-400/50
            active:scale-95
            ${isClicked ? 'animate-matrix-button-exit scale-110' : ''}
            ${isHovered ? 'bg-green-400/5 scale-105 matrix-glow-button' : 'scale-100'}
            ${glitchActive ? 'matrix-glitch-button' : ''}
          `}
          style={{
            clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
            filter: isHovered 
              ? 'drop-shadow(0 0 20px rgba(0,255,65,0.8)) drop-shadow(0 0 40px rgba(0,255,65,0.4))' 
              : 'drop-shadow(0 0 10px rgba(0,255,65,0.4))'
          }}
        >
          {/* Effet de scan interne animé */}
          <div className={`
            absolute inset-0 bg-gradient-to-r from-transparent via-green-400/20 to-transparent
            transform -skew-x-12 transition-transform duration-700
            ${isHovered ? 'translate-x-full animate-scan-sweep' : '-translate-x-full'}
          `} />
          
          {/* Coins lumineux avec animation */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-green-400/80 
                         transition-all duration-300 group-hover:border-green-400 animate-corner-pulse" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-green-400/80
                         transition-all duration-300 group-hover:border-green-400 animate-corner-pulse"
               style={{ animationDelay: '0.1s' }} />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-green-400/80
                         transition-all duration-300 group-hover:border-green-400 animate-corner-pulse"
               style={{ animationDelay: '0.2s' }} />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-green-400/80
                         transition-all duration-300 group-hover:border-green-400 animate-corner-pulse"
               style={{ animationDelay: '0.3s' }} />
          
          {/* Texte avec effet de glow Matrix */}
          <span className={`
            relative z-10 transition-all duration-300
            ${isHovered ? 'matrix-text-glow' : ''}
            ${glitchActive ? 'animate-text-glitch' : ''}
          `}>
            ENTRER
          </span>
          
          {/* Particules Matrix au hover */}
          {isHovered && matrixRain.map((char, i) => (
            <div
              key={i}
              className="absolute text-green-400/60 font-mono text-xs animate-particle-float pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.1}s`
              }}
            >
              {char}
            </div>
          ))}
          
          {/* Aura du bouton avec pulsation */}
          <div className={`
            absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
            w-40 h-20 bg-green-400/5 rounded-full blur-xl
            transition-all duration-300 pointer-events-none
            ${isHovered ? 'scale-150 opacity-100 animate-aura-pulse' : 'scale-100 opacity-30'}
          `} />
          
          {/* Lignes d'énergie latérales */}
          {isHovered && (
            <>
              <div className="absolute left-0 top-1/2 w-8 h-0.5 bg-green-400/60 transform -translate-x-full -translate-y-1/2 animate-energy-line" />
              <div className="absolute right-0 top-1/2 w-8 h-0.5 bg-green-400/60 transform translate-x-full -translate-y-1/2 animate-energy-line" 
                   style={{ animationDelay: '0.2s' }} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};