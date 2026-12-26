import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, Linking, Alert } from 'react-native';

const PORTAIS = [
  {
    titulo: 'Livros Abertos USP',
    subtitulo: 'Catálogo de Psicologia da USP',
    tag: 'USP',
    cor: '#06D6A0',
    url: 'https://usp.br',
  },
  {
    titulo: 'Publicações CFP',
    subtitulo: 'Livros e manuais oficiais em PDF',
    tag: 'CFP',
    cor: '#6C63FF',
    url: 'https://cfp.org.br',
  },
  {
    titulo: 'SciELO Livros',
    subtitulo: 'Obras acadêmicas em português',
    tag: 'SciELO',
    cor: '#FFD166',
    url: 'https://scielo.org',
  },
  {
    titulo: 'InfoLivros',
    subtitulo: 'Coletânea de PDFs por tema',
    tag: 'PDFs',
    cor: '#4ECDC4',
    url: 'https://infolivros.org',
  },
  {
    titulo: 'Livros Grátis',
    subtitulo: 'Teses e obras abertas em PDF',
    tag: 'Acervo',
    cor: '#FF6B6B',
    url: 'https://livrosgratis.com.br',
  },
  {
    titulo: 'BDeBooks',
    subtitulo: 'Títulos em PDF e EPUB',
    tag: 'Digital',
    cor: '#A8DADC',
    url: 'https://bdebooks.com',
  },
  {
    titulo: 'WeLib',
    subtitulo: 'Biblioteca digital mundial',
    tag: 'Busca',
    cor: '#F4A261',
    url: 'https://welib.gl+',
  },
  {
    titulo: 'Acervo Psicanálise — Drive 1',
    subtitulo: 'Pasta compartilhada de estudo',
    tag: 'Drive',
    cor: '#9B5DE5',
    url: 'https://google.com',
  },
  {
    titulo: 'Acervo Psicanálise — Drive 2',
    subtitulo: 'Segunda pasta de materiais',
    tag: 'Drive',
    cor: '#00BBF9',
    url: 'https://google.com',
  },
  {
    titulo: 'LT Psicologia',
    subtitulo: 'Cartilhas de bem-estar gratuitas',
    tag: 'Clínica',
    cor: '#00F5D4',
    url: 'https://ltpsicologia.com.br',
  },
  {
    titulo: 'MeuLivro.biz',
    subtitulo: 'Catálogo online de obras',
    tag: 'Catálogo',
    cor: '#FEE440',
    url: 'https://meulivro.biz',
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
  container: { flex: 1, backgroundColor: '#12121C', paddingTop: 20 },
  header: { paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#1A1A2E', borderBottomWidth: 1, borderBottomColor: '#2A2A40' },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#AAA', fontSize: 13, marginTop: 2 },
  content: { padding: 16, paddingBottom: 30, gap: 12 },
  card: { backgroundColor: '#1E1E30', padding: 16, borderRadius: 12, borderLeftWidth: 4 },
  badgeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  badge: { fontSize: 12, fontWeight: 'bold' },
  arrow: { color: '#AAA', fontSize: 12, fontWeight: 'bold' },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { color: '#CCC', fontSize: 13 },
});
