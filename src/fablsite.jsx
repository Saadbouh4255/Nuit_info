import React, { useState, useEffect } from 'react';
import './fabl.css';

const BadLogin = () => {
  // --- ÉTATS (STATES) ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [keys, setKeys] = useState([]);

  // --- LOGIQUE DU MOT DE PASSE ---
  
  // Liste des caractères pour le clavier virtuel
  const allChars = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%?".split('');

  // Fonction pour mélanger le clavier (Shuffle)
  const shuffleKeys = () => {
    const shuffled = [...allChars].sort(() => Math.random() - 0.5);
    setKeys(shuffled);
  };

  // Au chargement de la page, on mélange une première fois
  useEffect(() => {
    shuffleKeys();
  }, []);

  // Quand on clique sur une touche du clavier virtuel
  const handleVirtualKey = (char) => {
    setPassword((prev) => prev + char);
    shuffleKeys(); // DIABOLIQUE : On remélange TOUT le clavier après chaque clic
  };


  // --- LOGIQUE DE L'EMAIL (CORRIGÉE) ---

  // 1. Gère uniquement la mise à jour du texte
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  // 2. Gère la détection du CapsLock (La correction est ici)
  // On utilise onKeyUp car 'getModifierState' est garanti d'exister sur les événements clavier
  const handleKeyUp = (e) => {
    const isCaps = e.getModifierState("CapsLock");
    setCapsLockActive(isCaps);

    if (!isCaps) {
      // PUNITION : Si Caps Lock est éteint, on vide le champ !
      setEmail(""); 
    }
  };


  // --- LOGIQUE DE SOUMISSION ---

  // Le bouton piège (Reset)
  const handleFakeLogin = () => {
    alert("❌ ERREUR SYSTÈME : Formulaire réinitialisé avec succès.\n(Astuce : Ce n'était pas le bon bouton)");
    setEmail("");
    setPassword("");
    setCapsLockActive(false);
  };

  // La vraie soumission (Cachée)
  const handleRealLogin = (e) => {
    e.preventDefault();
    if(password.length < 5) {
      alert("Mot de passe trop court. Veuillez souffrir davantage.");
    } else {
      alert(`Connexion réussie !\nEmail: ${email}\nPass: ${password}`);
    }
  };

  return (
    <div className="login-container">
      <h2 style={{ transform: 'rotate(1deg)' }}>AUTH_ENTIFICATION</h2>
      
      <form onSubmit={handleRealLogin}>
        
        {/* --- CHAMP EMAIL --- */}
        <div style={{ marginBottom: '25px' }}>
          <label>COURRIEL (EN HURLANT S.V.P) :</label>
          <input 
            type="text" 
            className="input-email"
            value={email}
            onChange={handleEmailChange} // Saisie
            onKeyUp={handleKeyUp}        // Vérification CapsLock
            placeholder="ACTIVEZ CAPS-LOCK POUR ÉCRIRE"
            style={{ 
              borderColor: capsLockActive ? 'green' : 'red',
              backgroundColor: capsLockActive ? 'white' : '#ffe6e6'
            }}
          />
          {!capsLockActive && (
            <p className="warning-text">⚠️ ALERTE : VERROUILLAGE MAJUSCULE REQUIS</p>
          )}
        </div>

        {/* --- CHAMP MOT DE PASSE --- */}
        <div>
          <label>MOT DE PASSE (SÉCURISÉ) :</label>
          {/* ReadOnly empêche d'utiliser le vrai clavier */}
          <input 
            type="text" 
            value={password}
            readOnly 
            placeholder="Utilisez le clavier ci-dessous"
            style={{ 
              width: '95%', 
              padding: '10px', 
              background: '#ddd', 
              cursor: 'not-allowed',
              border: '2px solid #999'
            }}
          />
          
          {/* Grille du clavier virtuel */}
          <div className="virtual-keyboard">
            {keys.map((char, index) => (
              <button 
                key={index} 
                type="button" 
                className="key-btn"
                onClick={() => handleVirtualKey(char)}
              >
                {char}
              </button>
            ))}
          </div>
          <small style={{ fontSize: '10px', color: '#666' }}>
            Pour votre sécurité, les touches changent de place aléatoirement.
          </small>
        </div>

        {/* --- BOUTONS PIÈGES --- */}
        
        {/* Le gros bouton vert (qui efface tout) */}
        <button type="button" className="fake-primary-btn" onClick={handleFakeLogin}>
          SE CONNECTER
        </button>

        {/* Le vrai bouton caché dans le texte légal */}
        <div style={{ marginTop: '20px', fontSize: '10px', color: '#555', lineHeight: '1.5' }}>
          En cliquant sur le bouton vert ci-dessus, vous acceptez de supprimer votre compte. 
          Si vous souhaitez réellement accéder à l'espace membre, vous devez confirmer que vous n'êtes pas un robot en 
          <button 
            type="submit" 
            style={{ 
              background:'none', 
              border:'none', 
              textDecoration:'underline', 
              cursor:'pointer', 
              fontSize:'10px', 
              color: 'blue',
              padding: '0 2px'
            }}>
             cliquant ici
          </button>
          immédiatement.
        </div>

      </form>
    </div>
  );
};

export default BadLogin;