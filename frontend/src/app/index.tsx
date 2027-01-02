import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView } from 'react-native';

export default function App() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Unga PC Wi-Fi IP address inga podunga
  const API_URL = 'https://synonyms-finder.onrender.com/synonyms';

  const fetchSynonyms = async () => {
    if (!word.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: word }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Server connect aagala. Wi-Fi IP & Backend running ah nu check pannunga.');
    } finally {
      setLoading(false);
    }
  };

  // Pudhu Reset function
  const handleReset = () => {
    setWord('');
    setResult(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Word Booster</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a word (e.g., cancel)"
        value={word}
        onChangeText={setWord}
        autoCapitalize="none"
      />

      {/* Buttons side-by-side */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, styles.searchButton]} onPress={fetchSynonyms} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Get Synonyms</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={handleReset} disabled={loading}>
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      {result && (
        <View style={styles.resultsContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>1. Common Synonyms</Text>
            {result.common.map((item, index) => (
              <Text key={index} style={styles.item}>• {item}</Text>
            ))}
          </View>

          <View style={[styles.card, styles.advancedCard]}>
            <Text style={styles.cardTitle}>2. Advanced Synonyms</Text>
            {result.advanced.map((item, index) => (
              <Text key={index} style={styles.item}>• {item}</Text>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, paddingTop: 70, backgroundColor: '#f5f7fa' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#1f2937' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, fontSize: 16, borderWidth: 1, borderColor: '#d1d5db', marginBottom: 15 },
  buttonRow: { flexDirection: 'row', gap: 10 },
  button: { padding: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  searchButton: { flex: 2, backgroundColor: '#2563eb' },
  resetButton: { flex: 1, backgroundColor: '#e5e7eb', borderWidth: 1, borderColor: '#d1d5db' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resetButtonText: { color: '#374151', fontSize: 16, fontWeight: 'bold' },
  resultsContainer: { marginTop: 25 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#10b981' },
  advancedCard: { borderLeftColor: '#8b5cf6' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#111827' },
  item: { fontSize: 16, marginBottom: 6, color: '#374151' },
});