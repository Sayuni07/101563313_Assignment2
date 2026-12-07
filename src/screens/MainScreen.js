import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';

import {
  parseNumber,
  validateInputs,
  calculatePay,
  formatMoney,
} from '../utils/payCalculator';

export default function MainScreen({ navigation }) {
  // Input state (kept as strings because TextInput works with text)
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // Output state
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    Keyboard.dismiss();
    const validationErrors = validateInputs(hours, rate, taxRate);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setResult(null);
      return;
    }

    setResult(calculatePay(parseNumber(hours), parseNumber(rate), parseNumber(taxRate)));
  };

  const handleClear = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setErrors({});
    setResult(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Enter your hours and rates</Text>

        <LabeledInput
          label="Number of hours worked"
          value={hours}
          onChangeText={setHours}
          placeholder="e.g. 45"
          error={errors.hours}
        />
        <LabeledInput
          label="Hourly rate ($)"
          value={rate}
          onChangeText={setRate}
          placeholder="e.g. 20"
          error={errors.rate}
        />
        <LabeledInput
          label="Tax rate (%)"
          value={taxRate}
          onChangeText={setTaxRate}
          placeholder="e.g. 13"
          error={errors.tax}
        />

        <View style={styles.buttonRow}>
          <Pressable
            style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]}
            onPress={handleCalculate}
          >
            <Text style={styles.buttonText}>Calculate</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
            onPress={handleClear}
          >
            <Text style={[styles.buttonText, styles.secondaryText]}>Clear</Text>
          </Pressable>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Results</Text>
            <ResultRow label="Pay" value={formatMoney(result.pay)} />
            <ResultRow label="Overtime pay" value={formatMoney(result.overtimePay)} />
            <ResultRow label="Total pay" value={formatMoney(result.totalPay)} bold />
            <ResultRow label="Tax" value={formatMoney(result.tax)} />
          </View>
        )}

        <Pressable
          style={({ pressed }) => [styles.aboutLink, pressed && styles.pressed]}
          onPress={() => navigation.navigate('About')}
        >
          <Text style={styles.aboutLinkText}>About this app</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function LabeledInput({ label, value, onChangeText, placeholder, error }) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9E9E9E"
        keyboardType="decimal-pad"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

function ResultRow({ label, value, bold }) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.resultValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 20, fontWeight: '600', color: '#212121', marginBottom: 16 },
  inputGroup: { marginBottom: 14 },
  label: { fontSize: 15, color: '#424242', marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#212121',
  },
  inputError: { borderColor: '#D32F2F' },
  errorText: { color: '#D32F2F', fontSize: 13, marginTop: 4 },
  buttonRow: { flexDirection: 'row', gap: 12, marginTop: 6 },
  button: { flex: 1, paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  primary: { backgroundColor: '#1565C0' },
  secondary: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#1565C0' },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#1565C0' },
  resultCard: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    elevation: 2,
  },
  resultTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10, color: '#1565C0' },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  resultLabel: { fontSize: 16, color: '#424242' },
  resultValue: { fontSize: 16, color: '#212121' },
  bold: { fontWeight: '700' },
  aboutLink: { marginTop: 24, alignSelf: 'center', padding: 8 },
  aboutLinkText: { color: '#1565C0', fontSize: 15, textDecorationLine: 'underline' },
});
