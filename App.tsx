import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus ')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus pendientes')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu foto')} />
    </View>
  );
}
