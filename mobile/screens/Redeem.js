import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';

export default function Redeem({ route, navigation }) {
  const { txId } = route.params;
  const [code, setCode] = useState('');

  async function redeem() {
    try {
      await axios.post(`http://10.0.2.2:3000/transactions/${txId}/redeem`, {
        codeOrQr: code
      });
      Alert.alert('Success', 'Released');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || e.message || 'Failed');
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Enter buyer code / QR token</Text>
      <TextInput
        value={code}
        onChangeText={setCode}
        style={{ borderWidth: 1, padding: 8, marginVertical: 10 }}
      />
      <Button title="Redeem" onPress={redeem} />
    </View>
  );
}
