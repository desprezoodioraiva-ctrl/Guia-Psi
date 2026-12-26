import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, Linking, Alert } from 'react-native';

const PORTAIS = [
  {
    titulo: 'Livros Abertos USP',
    subtitulo: 'Catálogo de Psicologia da USP',
    tag: 'USP',
    cor: '#06D6A0',
    url: 'https://' + 'livrosabertos.abcd.' + 'usp.br/portaldelivrosUSP/pt_BR/catalog/category/psi',
  },
  {
    titulo: 'Publicações CFP',
    subtitulo: 'Livros e manuais oficiais em PDF',
    tag: 'CFP',
    cor: '#6C63FF',
    url: 'https://' + 'site.' + 'cfp.org.br/publicacoes/livros/',
  },
  {
    titulo: 'SciELO Livros',
    subtitulo: 'Obras acadêmicas em português',
    tag: 'SciELO',
    cor: '#FFD166',
    url: 'https://' + 'books.' + 'scielo.org/search/?lang=pt&index=tw&where=BOOK&q=Psicologia+&filter%5Bpublisher%5D%5B%5D=',
  },
  {
    titulo: 'InfoLivros',
    subtitulo: 'Coletânea de PDFs por tema',
    tag: 'PDFs',
    cor: '#4ECDC4',
    url: 'https://' + 'infolivros.org/livros-pdf-gratis/psicologia/',
  },
  {
    titulo: 'Livros Grátis',
    subtitulo: 'Teses e obras abertas em PDF',
    tag: 'Acervo',
    cor: '#FF6B6B',
    url: 'https://' + 'www.' + 'livrosgratis.com.br/busca/Psicologia%20/1',
  },
  {
    titulo: 'BDeBooks',
    subtitulo: 'Títulos em PDF e EPUB',
    tag: 'Digital',
    cor: '#A8DADC',
    url: 'https://' + 'https://bdebooks.com',
  },
  {
    titulo: 'WeLib',
    subtitulo: 'Biblioteca digital mundial',
    tag: 'Busca',
    cor: '#F4A261',
    url: 'https://' + 'pt.' + 'welib.gl/search?q=Psicologia+',
  },
  {
    titulo: 'Acervo Psicanálise — Drive 1',
    subtitulo: 'Pasta compartilhada de estudo',
    tag: 'Drive',
    cor: '#9B5DE5',
    url: 'https://drive.google.com/drive/mobile/folders/1ALuRj9GiDtQoq1obziswyJ5Us3omuMJE?usp=sharing',
  },
    {
    titulo: 'Acervo Psicanálise — Drive 2',
    subtitulo: 'Segunda pasta de materiais',
    tag: 'Drive',
    cor: '#00BBF9',
    url: 'https://drive.google.com/drive/mobile/folders/1ut2bwepY1eZJLv-IUKzXjpyFrdvDlO-S',
  },

  {
    titulo: 'LT Psicologia',
    subtitulo: 'Cartilhas de bem-estar gratuitas',
    tag: 'Clínica',
    cor: '#00F5D4',
    url: 'https://' + 'ltpsicologia.com.br/e-books-gratis-psicologia-e-bem-estar-lt-psicologia/',
  },
  {
    titulo: 'MeuLivro.biz',
    subtitulo: 'Catálogo online de obras',
    tag: 'Catálogo',
    cor: '#FEE440',
    url: 'https://' + 'www.' + 'meulivro.biz/categoria/psicologia/',
  },
];

export default function App() {
  const abrir = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível abrir o link.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧠 Guia Psi</Text>
        <Text style={styles.subtitle}>Acervo de Livros e Bibliotecas</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {PORTAIS.map((item, idx) => (
          <TouchableOpacity key={idx} style={[styles.card, { borderLeftColor: item.cor }]} onPress={() => abrir(item.url)}>
            <View style={styles.badgeRow}>
              <Text style={[styles.badge, { color: item.cor }]}>{item.tag}</Text>
              <Text style={styles.arrow}>Abrir ↗</Text>
            </View>
            <Text style={styles.cardTitle}>{item.titulo}</Text>
            <Text style={styles.cardDesc}>{item.subtitulo}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#12121C', paddingTop: 24 },
  header: { paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#1A1A2E', borderBottomWidth: 1, borderBottomColor: '#2A2A40' },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#AAA', fontSize: 13, marginTop: 2 },
  content: { padding: 16, paddingBottom: 110, gap: 12 },
  card: { backgroundColor: '#1E1E30', padding: 16, borderRadius: 12, borderLeftWidth: 4 },
  badgeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  badge: { fontSize: 12, fontWeight: 'bold' },
  arrow: { color: '#AAA', fontSize: 12, fontWeight: 'bold' },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { color: '#CCC', fontSize: 13 },
});
