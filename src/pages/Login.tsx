import React, { useState } from 'react';
import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonCard,
  IonCardContent,
  IonIcon,
  IonLabel,
  IonLoading,
  IonToast
} from '@ionic/react';
import { eye, eyeOff } from 'ionicons/icons';
import { useHistory } from 'react-router-dom'; // Pour la navigation
import './Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const handleLogin = async () => {
    if (!email || !password) {
      setAlertMessage('Veuillez remplir tous les champs.');
      setShowAlert(true);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          setAlertMessage('Email ou mot de passe incorrect.');
        } else {
          setAlertMessage('Erreur lors de la connexion.');
        }
        setShowAlert(true);
        setLoading(false);
        return;
      }

      const data = await response.json();

      // data = { token: "...", role: "ADMIN" } ou role "USER"

      // Stocker le token (localStorage/sessionStorage selon besoin)
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);

      setLoading(false);

      // Redirection selon rôle
      if (data.role.toUpperCase() === 'ADMIN') {
        history.push('/home'); // route vers Home page admin
      } else {
        history.push('/VideoControl'); // route vers VideoControl page utilisateur
      }

    } catch (error) {
      setAlertMessage('Erreur réseau ou serveur.');
      setShowAlert(true);
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-background">
        <div className="login-wrapper">
          <IonCard className="login-card">
            <img src="../assets/img.jpg" alt="Logo" className="login-logo" />
            <IonCardContent>
              <h2 className="login-title">Connexion</h2>

              <IonLabel position="stacked">Email</IonLabel>
              <div className="input-line">
                <IonInput
                  type="email"
                  placeholder="Entrez votre email"
                  value={email}
                  onIonChange={(e) => setEmail(e.detail.value!)}
                  className="login-input"
                />
              </div>

              <IonLabel position="stacked">Mot de passe</IonLabel>
              <div className="input-line password-input-wrapper">
                <IonInput
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Entrez votre mot de passe"
                  value={password}
                  onIonChange={(e) => setPassword(e.detail.value!)}
                  className="login-input"
                />
                <IonIcon
                  icon={showPassword ? eyeOff : eye}
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </div>

              <IonButton expand="block" className="login-button" onClick={handleLogin} disabled={loading}>
                Se connecter
              </IonButton>

              <IonLoading
                isOpen={loading}
                message={'Connexion en cours...'}
                spinner="crescent"
              />
            </IonCardContent>
          </IonCard>
        </div>

        {showAlert && (
          <div className="custom-alert-overlay">
            <div className="custom-alert-box">
              <div className="custom-alert-header">Erreur</div>
              <div className="custom-alert-message">{alertMessage}</div>
              <div className="custom-alert-buttons">
                <IonButton size="small" onClick={() => setShowAlert(false)}>OK</IonButton>
              </div>
            </div>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Login;
