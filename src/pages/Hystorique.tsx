import React from 'react';
import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonMenu,
  IonMenuButton,
  IonButtons,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/react';
import './Hystorique .css';

const mockActions = [
  { action: 'Avancer', date: '2025-07-06 16:45' },
  { action: 'Tourner à gauche', date: '2025-07-06 16:46' },
  { action: 'Parler : "Bonjour"', date: '2025-07-06 16:47' },
  { action: 'Arrêt', date: '2025-07-06 16:49' },
  { action: 'Capture image', date: '2025-07-06 16:50' },
];

const Hystorique: React.FC = () => {
  return (
    <>
      {/* Menu latéral */}
      <IonMenu side="end" menuId="main-menu" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonList>
            <IonItem routerLink="/home"><IonLabel>Accueil</IonLabel></IonItem>
            <IonItem routerLink="/control"><IonLabel>Contrôle</IonLabel></IonItem>
            
            
            <IonItem routerLink="/hystorique"><IonLabel>Historique</IonLabel></IonItem>
            <IonItem routerLink="/para"><IonLabel>Paramètres</IonLabel></IonItem>
            <IonItem
              button
              onClick={() => {
                localStorage.removeItem('userToken');
                window.location.href = '/login';
              }}
            >
              <IonLabel style={{ color: 'red' }}>Déconnexion</IonLabel>
            </IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      {/* Page historique */}
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Historique</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton menu="main-menu" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent fullscreen className="historique-background">
          <div className="historique-container">
            <h2 className="historique-title">Actions récentes du robot</h2>
            <ul className="action-list">
              {mockActions.map((entry, index) => (
                <li key={index} className="action-item">
                  <span className="action-text">🦾 {entry.action}</span>
                  <span className="action-date">{entry.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default Hystorique;
