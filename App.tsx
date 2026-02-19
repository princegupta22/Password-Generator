import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';

export default function App() {
  const [length, setLength] = useState(12);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [generated, setGenerated] = useState('');

  // ===== PASSWORD STRENGTH =====
  const getStrength = () => {
    let score = 0;
    if (length >= 8) score++;
    if (includeUpper) score++;
    if (includeLower) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;

    if (score <= 2) return 'Weak';
    if (score <= 4) return 'Medium';
    return 'Strong';
  };

  // ===== GENERATE PASSWORD =====
  const generatePassword = () => {
    let pool = '';

    if (includeLower) pool += 'abcdefghijklmnopqrstuvwxyz';
    if (includeUpper) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeNumbers) pool += '0123456789';
    if (includeSymbols) pool += '!@#$%^&*()-_=+[]{}<>?/.,';

    if (!pool) {
      Alert.alert('Error', 'Select at least one option');
      return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
      password += pool[Math.floor(Math.random() * pool.length)];
    }

    setGenerated(password);
  };

  // ===== COPY =====
  const copyPassword = () => {
    if (!generated) return;
    Clipboard.setString(generated);
    Alert.alert('Copied', 'Password copied to clipboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🚀 Password Generator</Text>

      {/* LENGTH CONTROL */}
      <View style={styles.card}>
        <Text style={styles.label}>Length: {length}</Text>
        <View style={styles.row}>
          <TouchableOpacity style={styles.smallBtn} onPress={() => setLength((l) => Math.max(8, l - 1))}>
            <Text style={styles.btnText}>−</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallBtn} onPress={() => setLength((l) => Math.min(64, l + 1))}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* OPTIONS */}
      <View style={styles.card}>
        <Option label="Uppercase" value={includeUpper} onChange={setIncludeUpper} />
        <Option label="Lowercase" value={includeLower} onChange={setIncludeLower} />
        <Option label="Numbers" value={includeNumbers} onChange={setIncludeNumbers} />
        <Option label="Symbols" value={includeSymbols} onChange={setIncludeSymbols} />
      </View>

      {/* GENERATE BUTTON */}
      <TouchableOpacity style={styles.generateBtn} onPress={generatePassword}>
        <Text style={styles.generateText}>Generate Password</Text>
      </TouchableOpacity>

      {/* RESULT */}
      <View style={styles.resultBox}>
        <Text style={styles.label}>Generated Password</Text>
        <Text selectable style={styles.password}>
          {generated || 'Press Generate'}
        </Text>

        <Text style={styles.strength}>
          Strength: {getStrength()}
        </Text>

        <TouchableOpacity style={styles.copyBtn} onPress={copyPassword}>
          <Text style={styles.copyText}>📋 Copy Password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ===== OPTION COMPONENT =====
const Option = ({ label, value, onChange }: any) => (
  <View style={styles.optionRow}>
    <Text style={styles.optionText}>{label}</Text>
    <Switch value={value} onValueChange={onChange} />
  </View>
);

// ===== STYLES =====
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 16,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 14,
    marginBottom: 15,
  },
  label: {
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  smallBtn: {
    backgroundColor: '#334155',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  optionText: {
    color: '#fff',
    fontSize: 15,
  },
  generateBtn: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  generateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 14,
  },
  password: {
    color: '#22c55e',
    fontSize: 16,
    marginTop: 6,
  },
  strength: {
    marginTop: 8,
    color: '#facc15',
    fontWeight: '700',
  },
  copyBtn: {
    marginTop: 12,
    backgroundColor: '#10b981',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  copyText: {
    color: '#fff',
    fontWeight: '700',
  },
});
