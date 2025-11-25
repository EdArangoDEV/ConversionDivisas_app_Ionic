import React, { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonText } from '@ionic/react';
import './DivisApp.css';
import { h } from 'ionicons/dist/types/stencil-public-runtime';

const DivisApp: React.FC = () => {
  const [quetzales, setQuetzales] = useState<string>('');
  const [dolares, setDolares] = useState<number | null>(null);
  const [error, setError] = useState<string>('');
  const tasaCambio = 8;

  const convertir = () => {
    const cantidad = parseFloat(quetzales);
    if (isNaN(cantidad) || cantidad <= 0) {
      setError('Por favor ingresa un número mayor que cero');
      setDolares(null);
    } else {
      setError('');
      setDolares(cantidad / tasaCambio);
    }
  };

  const handleInputChange = (value: string | null) => {
    if (value === null) {
      setQuetzales('');
      return;
    }
    // Permitir solo números positivos y decimales, vacío para borrar
    if (value === '' || /^(\d+(\.\d*)?)?$/.test(value)) {
      setQuetzales(value);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>DivisApp 24000841</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div id="container">
          <IonItem style={{ alignItems: 'center'}}>
            <IonLabel position="floating" style={{ alignItems: 'center' , width: '300px'}}>Ingrese cantidad en Quetzales</IonLabel>
            <IonInput
              fill="outline"
              type="number"
              value={quetzales}
              onIonChange={e => handleInputChange(e.detail.value!)}
              inputMode="decimal"
              min="0.01"
              step="0.01"
              style={{   width: '180px', fontSize: '1rem' }}
            />
          </IonItem>
          {error && <IonText color="danger">{error}</IonText>}

          <IonButton expand="block" onClick={convertir} className="ion-margin-top">
            Convertir a Dólares
          </IonButton>

          {dolares !== null && (
            <IonText className="ion-padding-top" color="primary" style={{ display: 'block', fontSize: '1.2rem' }}>
              Equivalente en dólares: ${dolares.toFixed(2)}
            </IonText>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default DivisApp;
