import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.nome}>✨ Nina Eshilley ✨</Text>
      <Text style={styles.profissao}>Mestra em Desenvolvimento de Sistemas e K-pop 🎶</Text>

      <View style={[styles.secao, {backgroundColor: '#FDE2FF'}]}>
        <Text style={styles.tituloSecao}>🎓 Educação</Text>
        <Text style={styles.texto}>
          - Ensino Médio Completo - Escola XYZ (sobreviveu aos trabalhos de grupo 🫠){'\n'}
          - Curso de Desenvolvimento de Sistemas - Escola ABC (aprendeu a controlar arrays e banco de dados sem chorar 😎)
        </Text>
      </View>

      <View style={[styles.secao, {backgroundColor: '#FFD6F0'}]}>
        <Text style={styles.tituloSecao}>💼 Experiência</Text>
        <Text style={styles.texto}>
          - Projetos em React Native: transformando ideias confusas em apps funcionais 📱{'\n'}
          - Criadora de currículos digitais e fofos (sim, até este é meu projeto 😂){'\n'}
          - Testadora oficial de doramas e manhwas (super importante para análise de UX emocional 🫶)
        </Text>
      </View>

      <View style={[styles.secao, {backgroundColor: '#EFD6FF'}]}>
        <Text style={styles.tituloSecao}>🛠 Habilidades</Text>
        <Text style={styles.texto}>
          - Java, JavaScript e React Native (porque código também pode ser kawaii) 💻{'\n'}
          - SQL e bancos de dados (consegue debugar qualquer query problemática 😏){'\n'}
          - Multitarefas: ouvir K-pop e estudar ao mesmo tempo (perfeita coordenação mental 💪){'\n'}
          - Sobrevivência em manhwas de vingança e reencarnação (resiliência extrema 🐉)
        </Text>
      </View>

      <View style={[styles.secao, {backgroundColor: '#FBD6FF'}]}>
        <Text style={styles.tituloSecao}>📞 Contato</Text>
        <Text style={styles.texto}>
          Email: nina@example.com (respondo com gifs de Stray Kids 🥰){'\n'}
          Telefone: (00) 12345-6789 (aceito ligações e recomendações de doramas) 📞
        </Text>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  nome: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#FF69B4',
    textAlign: 'center',
  },
  profissao: {
    fontSize: 18,
    marginBottom: 20,
    color: '#C71585',
    textAlign: 'center',
  },
  secao: {
    width: '90%',
    marginBottom: 20,
    padding: 20,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  tituloSecao: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#FF69B4',
    textAlign: 'center',
  },
  texto: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    textAlign: 'center',
  },
});
