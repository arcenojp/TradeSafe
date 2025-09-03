import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import axios from 'axios';

export default function Escrow({ route, navigation }) {
  const { txId } = route.params;
  const [tx, setTx] = useState(null);

  useEffect(() => {
    axios.get(`http://10.0.2.2:3000/transactions/${txId}`)
      .then(r => setTx(r.data))
      .catch(() => {});
  }, []);

  if (!tx) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 16 }}>Escrow Status: {tx.status}</Text>
      <Text>Release Code: {tx.code}</Text>
      <Text>QR Token: {tx.qrToken}</Text>
      <Button
        title="Seller: Redeem code"
        onPress={() => navigation.navigate('Redeem', { txId })}
      />
    </View>
  );
}
