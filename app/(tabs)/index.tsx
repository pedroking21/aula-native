import { StyleSheet, Image, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  const handleEnviar = () => {
    Alert.alert(
      'Informações',
      `Nome: ${nome}\nSobrenome: ${sobrenome}\nCPF: ${cpf}\nTelefone: ${telefone}\nE-mail: ${email}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba Um</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image 
      style={{
        width: 100,
        height: 100
      }}
        source={require('@/assets/images/telefone.icon.png')}
      />

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{fontSize: 20, marginVertical: 5}}
        inputMode="text"
      />
      <TextInput
        placeholder="Sobrenome"
        value={sobrenome}
        onChangeText={setSobrenome}
        style={{fontSize: 20, marginVertical: 5}}
        inputMode="text"
      />
      <TextInput
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        style={{fontSize: 20, marginVertical: 5}}
        inputMode="numeric"
      />
      <TextInput
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        style={{fontSize: 20, marginVertical: 5}}
        inputMode="numeric"
      />
      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        style={{fontSize: 20, marginVertical: 5}}
        inputMode="email"
      />

      <Button 
      title="ENVIAR"
      onPress={() => { alert(nome + ' ' + sobrenome + ' ' + cpf + ' ' + telefone + ' ' + email) }} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});