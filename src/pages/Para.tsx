import React, { useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonLabel, IonInput, IonList, IonButton,
  IonAlert, IonRange, IonSelect, IonSelectOption,
  IonMenu, IonMenuButton, IonButtons, IonMenuToggle
} from '@ionic/react';

import './Para.css';

const Para: React.FC = () => {
  const [wifi, setWifi] = useState('');
  const [showWifiAlert, setShowWifiAlert] = useState(false);
  const [password, setPassword] = useState('');
  const [volume, setVolume] = useState(50);
  const [speed, setSpeed] = useState(5);
  const [mission, setMission] = useState('');

  const wifiList = ['SmartHome-1', 'RobotNet', 'IoT-Room']; // simulate detected wifi networks

  const handleRestart = () => {
    alert('🔁 Redémarrage du robot en cours...');
  };

  return (
    <>
      {/* MENU LATÉRAL DROIT */}
      <IonMenu side="end" menuId="main-menu" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonList>
            <IonMenuToggle autoHide={false}>
              <IonItem button routerLink="/home">
                <IonLabel>Accueil</IonLabel>
              </IonItem>
              <IonItem button routerLink="/control">
                <IonLabel>Contrôle</IonLabel>
              </IonItem>
             
              <IonItem button routerLink="/hystorique">
                <IonLabel>Historique</IonLabel>
              </IonItem>
              <IonItem button routerLink="/para">
                <IonLabel>Paramètres</IonLabel>
              </IonItem>
              <IonItem
                button
                onClick={() => {
                  localStorage.removeItem('userToken');
                  window.location.href = '/login';
                }}
              >
                <IonLabel style={{ color: 'red' }}>Déconnexion</IonLabel>
              </IonItem>
            </IonMenuToggle>
          </IonList>
        </IonContent>
      </IonMenu>

      {/* CONTENU PRINCIPAL */}
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Paramètres</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton menu="main-menu" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent className="para-background">
          <div className="para-container">

      

            <h2 className="white-text">Paramètres du robot</h2>
            <IonItem>
              <IonLabel>Volume de la voix : {volume}%</IonLabel>
            </IonItem>
            <IonRange
              min={0} max={100}
              value={volume}
              onIonChange={e => setVolume(+e.detail.value!)}
            />

            <IonItem>
              <IonLabel>Vitesse de déplacement : {speed}</IonLabel>
            </IonItem>
            <IonRange
              min={1} max={10}
              value={speed}
              onIonChange={e => setSpeed(+e.detail.value!)}
            />

            

            <IonButton expand="block" color="light" onClick={handleRestart}>
              🔁 Redémarrer le robot
            </IonButton>

          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default Para;
