import React from 'react';
import { View, Text, Button } from 'react-native';
import axios from 'axios';

export default function Listing({ navigation }) {
  async function buy() {
    const res = await axios.post('http://10.0.2.2:3000/transactions/create', {
      listingId: 'l1',
      buyerId: 'b1'
    });
    const tx = res.data;
    navigation.navigate('Checkout', { txId: tx.id });
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 16 }}>Used Phone — ₱500.00</Text>
      <Button title="Buy" onPress={buy} />
    </View>
  );
}
