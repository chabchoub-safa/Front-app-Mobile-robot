import React, { useRef, useState, useEffect } from 'react';
import {
  IonPage,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonContent,
  IonToast,
} from '@ionic/react';
import { motion } from 'framer-motion';
import { Joystick } from 'react-joystick-component';
import mqtt from 'mqtt';
import { batteryCharging, wifi, power, logOutOutline } from 'ionicons/icons';
import './VideoControl.css';

const VideoControl: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mqttClient, setMqttClient] = useState<mqtt.MqttClient | null>(null);

  const [batteryLevel, setBatteryLevel] = useState('--%');
  const [networkStatus, setNetworkStatus] = useState('---');
  const [robotStatus, setRobotStatus] = useState('---');

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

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

  // Nouvelle fonction logout
  const handleLogout = async () => {
    try {
      // Appel API logout
      const response = await fetch('http://localhost:8080/api/auth/logout', {
        method: 'POST',
        credentials: 'include', // si besoin des cookies/session
      });

      if (response.ok) {
        localStorage.removeItem('token'); // supprime token local
        setToastMessage('Déconnexion réussie');
        setShowToast(true);
        setTimeout(() => {
          window.location.href = '/login';
        }, 1500);
      } else {
        setToastMessage('Erreur lors de la déconnexion');
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage('Erreur réseau ou serveur');
      setShowToast(true);
    }
  };

  return (
    <IonPage id="video-control-page" className="video-control-page">

      <IonContent fullscreen>
        <IonButton
                className="video-control-logout-button"
                color="danger"
                onClick={handleLogout}
                style={{ marginTop: '20px' }}
              >
                <IonIcon slot="start" icon={logOutOutline} />
                Déconnexion
              </IonButton>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <IonCard className="video-control-card">
            <IonCardContent className="video-control-grid">
              <h1 className="video-control-title">🎮 Contrôle Robot</h1>

              <div className="video-control-main">
                <div className="video-control-video">
                  <video
                    ref={videoRef}
                    className="video-control-stream"
                    autoPlay
                    muted
                    playsInline
                    onCanPlay={() => videoRef.current?.play()}
                  />
                </div>

                <div className="video-control-status">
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

              <IonButton className="video-control-button" onClick={sendCaptureSignal}>
                Envoyer Capture
              </IonButton>

              <div className="video-control-joystick">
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

        <IonToast
          isOpen={showToast}
          message={toastMessage}
          duration={1500}
          onDidDismiss={() => setShowToast(false)}
        />
      </IonContent>
    </IonPage>
  );
};

export default VideoControl;
