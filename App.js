import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function App() {
  const [autor, setAutor] = useState('');
  const [mensagem, setMensagem] = useState('');

  const publicarRecado = async () => {
    if (!autor.trim() || !mensagem.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos!');
      return;
    }

    try {
      const response = await fetch('https://api-mural.onrender.com/recados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ autor, mensagem }),
      });

      if (response.ok) {
        Alert.alert('Sucesso', 'Recado publicado com sucesso!');
        setAutor('');
        setMensagem('');
      } else {
        Alert.alert('Erro', 'Não foi possível publicar o recado.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro de rede: ' + error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.titulo}>Mural de Recados</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={autor}
        onChangeText={setAutor}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Escreva sua mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        multiline
      />

      <TouchableOpacity style={styles.botao} onPress={publicarRecado}>
        <Text style={styles.botaoTexto}>Publicar Recado</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  botao: {
    width: '100%',
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
