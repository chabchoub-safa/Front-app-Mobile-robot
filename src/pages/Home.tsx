import React from "react";
import {
  IonPage,
  IonContent,
  IonText,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenu,
  IonMenuButton,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import RobotModern from "./RobotModern"; // <-- importe le composant visage robot ici
import "./Home.css";

const Home: React.FC = () => {
  return (
    <>
      {/* MENU LATÉRAL À DROITE */}
      <IonMenu side="end" menuId="main-menu" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonList>
            <IonItem button routerLink="/home">
              <IonLabel>Accueil</IonLabel>
            </IonItem>
            <IonItem button routerLink="/control">
              <IonLabel>Contrôle</IonLabel>
            </IonItem>

            <IonItem button routerLink="/CreateUser">
              <IonLabel>CreateUser</IonLabel>
            </IonItem>
            <IonItem
              button
              onClick={() => {
                localStorage.removeItem("userToken");
                window.location.href = "/login";
              }}
            >
              <IonLabel style={{ color: "red" }}>Déconnexion</IonLabel>
            </IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      {/* CONTENU PRINCIPAL */}
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Accueil</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton menu="main-menu" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent fullscreen className="home-background">
          

           <RobotModern />
            
        </IonContent>
      </IonPage>
    </>
  );
};

export default Home;
