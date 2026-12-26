import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, TextInput, Linking, Alert } from 'react-native';

const PORTAIS = [
  {
    titulo: 'Conselho Federal de Psicologia (CFP)',
    subtitulo: 'Livros institucionais, biografias e cartilhas gratuitas em PDF.',
    tag: 'Oficial • PDF Grátis',
    cor: '#6C63FF',
    url: 'https://cfp.org.br',
  },
  {
    titulo: 'Referências Técnicas (CREPOP / CFP)',
    subtitulo: 'Manuais de atuação profissional em Saúde Mental, Escolar, Jurídica e Social.',
    tag: 'Prática Clínica',
    cor: '#06D6A0',
    url: 'https://cfp.org.br',
  },
  {
    titulo: 'PePSIC (Periódicos em Psicologia)',
    subtitulo: 'Maior portal de revistas científicas e artigos de Psicologia em português.',
    tag: 'Artigos Científicos',
    cor: '#FF6B6B',
    url: 'http://bvsalud.org',
  },
  {
    titulo: 'SciELO Livros & Artigos',
    subtitulo: 'Livros acadêmicos completos das editoras universitárias (SciELO Books).',
    tag: 'Livros Acadêmicos',
    cor: '#FFD166',
    url: 'https://scielo.org',
  },
  {
    titulo: 'Portal Domínio Público (MEC)',
    subtitulo: 'Obras clássicas históricas e textos livres para download gratuito.',
    tag: 'Domínio Público',
    cor: '#4ECDC4',
    url: 'http://dominiopublico.gov.br',
  },
  {
    titulo: 'Open Library (Internet Archive)',
    subtitulo: 'Biblioteca mundial com empréstimo digital gratuito de clássicos.',
    tag: 'Acervo Mundial',
    cor: '#A8DADC',
    url: 'https://openlibrary.org',
  },
];

const CLASSICOS = [
  { titulo: 'A Interpretação dos Sonhos', autor: 'Sigmund Freud', area: 'Psicanálise' },
  { titulo: 'O Homem e seus Símbolos', autor: 'Carl Jung', area: 'Psicologia Analítica' },
  { titulo: 'Escritos', autor: 'Jacques Lacan', area: 'Psicanálise' },
  { titulo: 'O Brincar e a Realidade', autor: 'Donald Winnicott', area: 'Psicanálise' },
  { titulo: 'Inveja e Gratidão', autor: 'Melanie Klein', area: 'Psicanálise' },
  { titulo: 'O Ego e os Mecanismos de Defesa', autor: 'Anna Freud', area: 'Psicanálise' },
  { titulo: 'Tornar-se Pessoa', autor: 'Carl Rogers', area: 'Humanismo (ACP)' },
  { titulo: 'Em Busca de Sentido', autor: 'Viktor Frankl', area: 'Logoterapia' },
  { titulo: 'Ciência e Comportamento Humano', autor: 'B. F. Skinner', area: 'Behaviorismo' },
  { titulo: 'Terapia Cognitiva da Depressão', autor: 'Aaron Beck', area: 'Terapia Cognitiva' },
  { titulo: 'Terapia Cognitivo-Comportamental para Borderline', autor: 'Marsha Linehan', area: 'DBT' },
  { titulo: 'A Formação Social da Mente', autor: 'Lev Vygotsky', area: 'Sócio-Histórica' },
  { titulo: 'A Epistemologia Genética', autor: 'Jean Piaget', area: 'Desenvolvimento' },
  { titulo: 'Infância e Sociedade', autor: 'Erik Erikson', area: 'Desenvolvimento' },
  { titulo: 'Imagens do Inconsciente', autor: 'Nise da Silveira', area: 'Psicologia Analítica' },
  { titulo: 'O Que é Psicologia Social', autor: 'Silvia Lane', area: 'Psicologia Social' },
];

export default function App() {
  const [aba, setAba] = useState('portais');
  const [busca, setBusca] = useState('');

  const abrirLink = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível abrir o navegador.');
    }
  };

  const buscarLivro = (livro) => {
    const query = encodeURIComponent(`${livro.titulo} ${livro.autor}`);
    Alert.alert(
      livro.titulo,
      `Autor: ${livro.autor}\nOnde você deseja procurar esta obra?`,
      [
        { text: 'Open Library (Grátis)', onPress: () => abrirLink(`https://openlibrary.org{query}`) },
        { text: 'Google Livros', onPress: () => abrirLink(`https://google.com.br{query}`) },
        { text: 'SciELO Books', onPress: () => abrirLink(`https://scielo.org{query}`) },
        { text: 'Cancelar', style: 'cancel' },
      ]
    );
  };

  const livrosFiltrados = CLASSICOS.filter(
    (l) =>
      l.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      l.autor.toLowerCase().includes(busca.toLowerCase()) ||
      l.area.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧠 Guia Psi</Text>
        <Text style={styles.subtitle}>Acervo de Livros, Manuais e Periódicos</Text>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tab, aba === 'portais' && styles.tabActive]} onPress={() => setAba('portais')}>
          <Text style={[styles.tabText, aba === 'portais' && styles.tabTextActive]}>🏛️ Portais & CFP</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, aba === 'livros' && styles.tabActive]} onPress={() => setAba('livros')}>
          <Text style={[styles.tabText, aba === 'livros' && styles.tabTextActive]}>📚 Clássicos</Text>
        </TouchableOpacity>
      </View>

      {aba === 'portais' ? (
        <ScrollView contentContainerStyle={styles.content}>
          {PORTAIS.map((item, idx) => (
            <TouchableOpacity key={idx} style={[styles.card, { borderLeftColor: item.cor }]} onPress={() => abrirLink(item.url)}>
              <View style={styles.badgeRow}>
                <Text style={[styles.badge, { color: item.cor }]}>{item.tag}</Text>
                <Text style={styles.arrow}>Abrir ↗</Text>
              </View>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardDesc}>{item.subtitulo}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por autor, livro ou abordagem..."
            placeholderTextColor="#888"
            value={busca}
            onChangeText={setBusca}
          />
          <ScrollView contentContainerStyle={styles.content}>
            {livrosFiltrados.map((livro, idx) => (
              <TouchableOpacity key={idx} style={styles.bookCard} onPress={() => buscarLivro(livro)}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookArea}>{livro.area}</Text>
                  <Text style={styles.bookTitle}>{livro.titulo}</Text>
                  <Text style={styles.bookAuthor}>{livro.autor}</Text>
                </View>
                <Text style={styles.findBtn}>Buscar 🔍</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#12121C', paddingTop: 20 },
  header: { paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#1A1A2E' },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#AAA', fontSize: 13, marginTop: 2 },
  tabBar: { flexDirection: 'row', backgroundColor: '#1A1A2E', borderBottomWidth: 1, borderBottomColor: '#2A2A40' },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabActive: { borderBottomWidth: 3, borderBottomColor: '#6C63FF' },
  tabText: { color: '#888', fontWeight: 'bold', fontSize: 14 },
  tabTextActive: { color: '#FFF' },
  content: { padding: 16, paddingBottom: 30, gap: 12 },
  card: { backgroundColor: '#1E1E30', padding: 16, borderRadius: 12, borderLeftWidth: 4 },
  badgeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  badge: { fontSize: 12, fontWeight: 'bold' },
  arrow: { color: '#AAA', fontSize: 12, fontWeight: 'bold' },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { color: '#CCC', fontSize: 13, lineHeight: 19 },
  searchInput: { backgroundColor: '#1E1E30', color: '#FFF', marginHorizontal: 16, marginTop: 14, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#2F2F4A' },
  bookCard: { backgroundColor: '#1E1E30', padding: 14, borderRadius: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bookArea: { color: '#06D6A0', fontSize: 11, fontWeight: 'bold', marginBottom: 2 },
  bookTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  bookAuthor: { color: '#BBB', fontSize: 13, marginTop: 2 },
  findBtn: { color: '#FFD166', fontWeight: 'bold', fontSize: 13, marginLeft: 10 },
});
