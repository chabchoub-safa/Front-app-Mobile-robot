import React, { useRef, useState, useEffect } from 'react';
import {
  IonPage,
  IonContent,
  IonButton,
  IonText,
  
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenu,
  IonMenuButton,
  IonList,      // ✅ ajouté
  IonItem,      // ✅ ajouté
  IonLabel   
} from '@ionic/react';
import './Camera.css';


const Camera: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    // Démarrer la caméra
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error('Erreur d’accès à la caméra :', err);
      });
  }, []);

  const captureImage = () => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL('image/png');
      console.log('📸 Image capturée :', imageData);
      alert('Image capturée ! (voir console)');
    }
  };

  const toggleVideoRecording = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    if (!stream) return;

    if (!isRecording) {
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (e) => {
        chunks.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const videoURL = URL.createObjectURL(blob);
        console.log('🎬 Vidéo enregistrée :', videoURL);
        alert('Vidéo enregistrée ! (voir console)');
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } else {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    }
  };

  return (
    <>
          {/* ✅ MENU LATÉRAL À DROITE */}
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
                <IonItem button routerLink="/camera">
                  <IonLabel>Caméra</IonLabel>
                </IonItem>
                <IonItem button routerLink="/localisation">
                  <IonLabel>Localisation</IonLabel>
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
            // 👉 Efface les infos de session si besoin
            localStorage.removeItem('userToken'); // ou autre clé
            // 👉 Redirige vers la page login
            window.location.href = '/login';
          }}
        >
          <IonLabel style={{ color: 'red' }}>Déconnexion</IonLabel>
        </IonItem>
              </IonList>
            </IonContent>
          </IonMenu>
    
          {/* ✅ CONTENU PRINCIPAL */}
          <IonPage id="main-content">
            <IonHeader>
              <IonToolbar>
                <IonTitle>Camera</IonTitle>
                <IonButtons slot="end">
                  <IonMenuButton menu="main-menu" />
                </IonButtons>
              </IonToolbar>
            </IonHeader>
  
     
      <IonContent fullscreen className="camera-background">
        <div className="camera-container">
          <h2 className="camera-title">Caméra en temps réel</h2>

          <video ref={videoRef} autoPlay playsInline className="camera-preview" />

          <div className="camera-buttons">
            <IonButton color="bleu" onClick={captureImage}>
              📸 Capturer Image
            </IonButton>
            <IonButton color="bleu" onClick={toggleVideoRecording}>
              {isRecording ? '⏹️ Stop Vidéo' : '🎬 Enregistrer Vidéo'}
            </IonButton>
          </div>

          <IonText className="camera-note">

          </IonText>
        </div>
      </IonContent>
      
    </IonPage>
     </>
  );
};

export default Camera;
