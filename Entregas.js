import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, Image } from 'react-native';
import { getEntregas, aceitarEntrega } from '../services/api';

export default function Entregas() {
  const [lista, setLista] = useState([]);

  const atualizarLista = async () => {
    const dados = await getEntregas();
    setLista(dados);
  };

  useEffect(() => {
    atualizarLista();
  }, []);

  const aceitar = (id) => {
    aceitarEntrega(id);
    atualizarLista();
  };

  return (
    <View style={{ flex:1, padding:20 }}>
      <FlatList
        data={lista}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom:10, padding:10, borderWidth:1, borderRadius:8 }}>
            <Image source={require('../assets/icon_entrega.png')} style={{width:40,height:40}} />
            <Text>Retirada: {item.retirada}</Text>
            <Text>Entrega: {item.entrega}</Text>
            <Text>Km: {item.km}</Text>
            <Text>Valor: R$ {item.valor}</Text>
            <Button title="Aceitar Entrega" onPress={() => aceitar(item.id)} />
          </View>
        )}
      />
    </View>
  );
}