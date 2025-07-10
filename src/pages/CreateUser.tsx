import React, { useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonInput, IonItem, IonLabel, IonButton, IonToast,
  IonMenu, IonList, IonMenuButton, IonButtons
} from '@ionic/react';
import { motion } from 'framer-motion';
import './CreateUser.css';

const CreateUser: React.FC = () => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [motdepasse, setMotdepasse] = useState('');
  const [confirm, setConfirm] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  const handleCreate = async () => {
    const cleanNom = nom.trim();
    const cleanPrenom = prenom.trim();
    const cleanEmail = email.trim();
    const cleanPassword = motdepasse.trim();
    const cleanConfirm = confirm.trim();

    if (!cleanNom || !cleanPrenom || !cleanEmail || !cleanPassword || cleanPassword !== cleanConfirm) {
      alert('⚠️ Veuillez remplir tous les champs correctement.');
      return;
    }

    const userData = {
      nom: cleanNom,
      prenom: cleanPrenom,
      email: cleanEmail,
      password: cleanPassword,
    };

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        setToastOpen(true);
        setNom('');
        setPrenom('');
        setEmail('');
        setMotdepasse('');
        setConfirm('');
      } else {
        const error = await response.json();
        alert('❌ Erreur : ' + (error.message || 'Erreur serveur'));
      }
    } catch (error) {
      alert('❌ Email déjà existant ou serveur indisponible.');
      console.error(error);
    }
  };

  return (
    <>
      {/* ✅ MENU EN DEHORS DE IONPAGE */}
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
              <IonLabel>Créer Utilisateur</IonLabel>
            </IonItem>
            <IonItem
  button
  onClick={() => {
    localStorage.removeItem("token"); // ou sessionStorage.removeItem("token")
    window.location.href = "/login";
  }}
>
  <IonLabel style={{ color: "red" }}>Déconnexion</IonLabel>
</IonItem>

           
          </IonList>
        </IonContent>
      </IonMenu>

      {/* ✅ CONTENU PRINCIPAL */}
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Créer un utilisateur</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton menu="main-menu" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent className="create-background">
          <motion.div
            className="create-container"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="title">👤 Ajouter un utilisateur</h2>

            <IonItem >
              <IonLabel position="stacked" >Nom</IonLabel>
              <IonInput className='espace' value={nom} onIonChange={e => setNom(e.detail.value!)} />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Prénom</IonLabel>
              <IonInput className='espace' value={prenom} onIonChange={e => setPrenom(e.detail.value!)} />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Email</IonLabel>
              <IonInput className='espace' type="email" value={email} onIonChange={e => setEmail(e.detail.value!)} />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Mot de passe</IonLabel>
              <IonInput className='espace' type="password" value={motdepasse} onIonChange={e => setMotdepasse(e.detail.value!)} />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Confirmer le mot de passe</IonLabel>
              <IonInput className='espace' type="password" value={confirm} onIonChange={e => setConfirm(e.detail.value!)} />
            </IonItem>

            <IonButton expand="block" className="create-button" onClick={handleCreate}>
              ✅ Créer l'utilisateur
            </IonButton>

            <IonToast
              isOpen={toastOpen}
              message="Utilisateur créé avec succès !"
              duration={2000}
              color="success"
              onDidDismiss={() => setToastOpen(false)}
            />
          </motion.div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default CreateUser;
