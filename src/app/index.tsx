import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Inicio() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>GERADOR DE CONTAS MDH</Text>
      <Text style={styles.subtitle}>Bem-vindo! Escolha uma opção abaixo:</Text>

      <Link href="/home" asChild>
        <TouchableOpacity style={styles.buttonHome}>
          <Text style={styles.buttonText}>ESCOLHER SERVIÇO</Text>
        </TouchableOpacity>
      </Link>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { color: '#E50914', fontSize: 28, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  subtitle: { color: '#fff', fontSize: 18, marginBottom: 40, textAlign: 'center' },
  buttonHome: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
    backgroundColor: '#E50914',
  },
  buttonDev: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
    backgroundColor: '#444',
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
