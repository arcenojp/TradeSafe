import React from 'react';
import { View, Text, Button } from 'react-native';
import axios from 'axios';

export default function Checkout({ route, navigation }) {
  const { txId } = route.params;

  async function pay() {
    await axios.post(`http://10.0.2.2:3000/transactions/${txId}/pay`);
    navigation.navigate('Escrow', { txId });
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Checkout</Text>
      <Button title="Pay (Sandbox)" onPress={pay} />
    </View>
  );
}
