import { View, Text, Pressable, StyleSheet } from 'react-native';

import { STUDENT_FULL_NAME, STUDENT_ID } from '../constants';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>{STUDENT_FULL_NAME}</Text>

        <Text style={[styles.label, styles.spaced]}>Student ID</Text>
        <Text style={styles.value}>{STUDENT_ID}</Text>

        <Text style={[styles.label, styles.spaced]}>Course</Text>
        <Text style={styles.value}>COMP3074 – Assignment 2</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Pay Calculator</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F5F7FA' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 20, elevation: 2 },
  label: { fontSize: 14, color: '#757575' },
  value: { fontSize: 20, fontWeight: '600', color: '#212121', marginTop: 4 },
  spaced: { marginTop: 18 },
  button: {
    marginTop: 24,
    backgroundColor: '#1565C0',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
