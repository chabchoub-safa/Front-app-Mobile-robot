import React, { useRef, useState, useEffect } from 'react';
import {
  IonPage,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonList,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonButtons,
  IonMenuButton,
} from '@ionic/react';
import { motion } from 'framer-motion';
import { Joystick } from 'react-joystick-component';
import mqtt from 'mqtt';
import { batteryCharging, wifi, power } from 'ionicons/icons';
import './Control.css'; // 🆕 nouveau fichier CSS séparé

const Control: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mqttClient, setMqttClient] = useState<mqtt.MqttClient | null>(null);

  const [batteryLevel, setBatteryLevel] = useState('--%');
  const [networkStatus, setNetworkStatus] = useState('---');
  const [robotStatus, setRobotStatus] = useState('---');

  useEffect(() => {
    const client = mqtt.connect('wss://broker.emqx.io:8084/mqtt', {
      clientId: 'client_' + Math.random().toString(16).substring(2, 8),
      clean: true,
      connectTimeout: 4000,
      reconnectPeriod: 1000,
    });

    client.on('connect', () => {
      console.log('✅ MQTT connecté');
      client.subscribe('robot/status');
    });

    client.on('message', (topic, message) => {
      if (topic === 'robot/status') {
        const data = JSON.parse(message.toString());
        if (data.battery) setBatteryLevel(`${data.battery}%`);
        if (data.network) setNetworkStatus(data.network);
        if (data.state) setRobotStatus(data.state);
      }
    });

    setMqttClient(client);
    return () => {
      client.end();
    };
  }, []);

  const handleJoystickMove = (event: any) => {
    const direction = event.direction;
    console.log('Direction:', direction);
    mqttClient?.publish('RobotTest', direction);
  };

  const handleJoystickStop = () => {
    console.log('Joystick relâché');
    mqttClient?.publish('RobotTest', 'stop');
  };

  const sendCaptureSignal = () => {
    if (mqttClient?.connected) {
      mqttClient.publish('RobotTest', 'capture');
      console.log('📤 Capture vidéo demandée');
    }
  };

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

      <IonPage id="main-content" className="control-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Contrôle Robot</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton menu="main-menu" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent fullscreen>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <IonCard className="control-card">
              <IonCardContent className="control-grid">
                <h1 className="control-title">🎮 Contrôle Robot</h1>

                <div className="control-main">
                  <div className="control-video">
                    <video
                      ref={videoRef}
                      className="control-stream"
                      autoPlay
                      muted
                      playsInline
                      onCanPlay={() => videoRef.current?.play()}
                    ></video>
                  </div>

                  <div className="control-status">
                    <p>
                      <IonIcon icon={batteryCharging} /> Batterie : {batteryLevel}
                    </p>
                    <p>
                      <IonIcon icon={wifi} /> Réseau : {networkStatus}
                    </p>
                    <p>
                      <IonIcon icon={power} /> Robot : {robotStatus}
                    </p>
                  </div>
                </div>

                <IonButton className="control-button" onClick={sendCaptureSignal}>
                  Envoyer Capture
                </IonButton>

                <div className="control-joystick">
                  <Joystick
                    size={100}
                    baseColor="#f0f0f0"
                    stickColor="#007bff"
                    move={handleJoystickMove}
                    stop={handleJoystickStop}
                  />
                </div>
              </IonCardContent>
            </IonCard>
          </motion.div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default Control;
