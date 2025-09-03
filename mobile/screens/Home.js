import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Home({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Communities — Sample</Text>
      <Button title="View Listing" onPress={() => navigation.navigate('Listing')} />
    </View>
  );
}
