import React, { useState, useEffect } from 'react';
import { View, Text, Button, Image } from 'react-native';
import moment from 'moment';

export default function Dashboard({ navigation }) {
  const [km, setKm] = useState(0);
  const [tempo, setTempo] = useState(0);
  const [valor, setValor] = useState(0);
  const [jornadaAtiva, setJornadaAtiva] = useState(false);

  useEffect(() => {
    let timer;
    if (jornadaAtiva) {
      timer = setInterval(() => {
        setTempo(prev => prev + 1);
        setKm(prev => prev + 0.1);
        setValor(prev => prev + 1.5);
      }, 60000);
    }
    return () => clearInterval(timer);
  }, [jornadaAtiva]);

  return (
    <View style={{ flex:1, padding:20 }}>
      <Image source={require('../assets/icon_dashboard.png')} style={{width:50,height:50}} />
      <Text style={{ fontSize:20 }}>Jornada: {jornadaAtiva ? "Ativa" : "Inativa"}</Text>
      <Text style={{ fontSize:18 }}>Km rodados: {km.toFixed(2)}</Text>
      <Text style={{ fontSize:18 }}>Tempo: {moment.utc(tempo*60000).format("HH:mm")}</Text>
      <Text style={{ fontSize:18 }}>Valor: R$ {valor.toFixed(2)}</Text>
      <Button title={jornadaAtiva ? "Encerrar Jornada" : "Iniciar Jornada"} onPress={() => setJornadaAtiva(!jornadaAtiva)} />
      <Button title="Ver Entregas" onPress={() => navigation.navigate('Entregas')} />
    </View>
  );
}