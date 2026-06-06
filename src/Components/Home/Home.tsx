import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function HomeScreen() {
  const [servico, setServico] = useState<string>('Netflix');

  const gerarConta = () => {
    Alert.alert(
      'Conta Gerada',
      `Serviço: ${servico}\nUsuário: exemplo@${servico.toLowerCase()}.com\nSenha: 123456`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GERADOR DE CONTAS PREMIUM</Text>
      <Text style={styles.subtitle}>Selecione o serviço abaixo:</Text>

      <Picker
        selectedValue={servico}
        style={styles.picker}
        dropdownIconColor="#fff"
        onValueChange={(itemValue) => setServico(itemValue)}
      >
        <Picker.Item label="Netflix" value="Netflix" />
        <Picker.Item label="Canva" value="Canva" />
        <Picker.Item label="Prime Video" value="Prime" />
        <Picker.Item label="HBO" value="HBO" />
      </Picker>

      <Text style={styles.result}>Serviço selecionado: {servico}</Text>

      <TouchableOpacity style={styles.generateButton} onPress={gerarConta}>
        <Text style={styles.generateText}>GERAR CONTA</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#E50914',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  picker: {
    height: 50,
    width: '80%',
    color: '#fff',
    backgroundColor: '#222',
    marginBottom: 20,
    borderRadius: 8,
  },
  result: {
    color: '#0f0',
    marginTop: 10,
    fontSize: 16,
  },
  generateButton: {
    marginTop: 20,
    backgroundColor: '#E50914',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  generateText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
