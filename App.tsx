import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="67"
        onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi trabajo')}
      />
    </View>
  );
}