// app/signup.tsx
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import styles from '../styles/commonStyles';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState(''); // formatted as YYYY-MM-DD
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Date picker state
  const [showPicker, setShowPicker] = useState(false);
  const [pickerDate, setPickerDate] = useState<Date>(new Date());

  function onChangeDate(event: any, selected?: Date) {
    // On Android, event.type === 'dismissed' when cancelled
    setShowPicker(Platform.OS === 'ios'); // keep open on iOS (if you want), hide on Android
    if (selected) {
      const d = selected;
      setPickerDate(d);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      setBirthDate(`${y}-${m}-${day}`);
    }
  }

  function openDatePicker() {
    setShowPicker(true);
  }

  function onSignUp() {
    // validations
    if (!name.trim()) {
      Alert.alert('Validation', 'Please enter your name.');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your email.');
      return;
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Validation', 'Please enter a valid email address.');
      return;
    }
    if (!birthDate) {
      Alert.alert('Validation', 'Please select your birth date.');
      return;
    }
    if (!password) {
      Alert.alert('Validation', 'Please enter a password (min 6 characters).');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Validation', 'Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation', 'Password and Confirm Password do not match.');
      return;
    }

    // IMPORTANT: per your requirement — do NOT show or persist credentials.
    Alert.alert('Success', 'Registration completed successfully.');

    // Send user back to login
    router.replace('/login');
  }

  return (
    <View

      style={styles.pageContainer}
    >
      <Image
        source={require('../assets/images/register.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <TextInput
        placeholder="Name"
        placeholderTextColor="rgba(255,255,255,0.8)"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="rgba(255,255,255,0.8)"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Birth Date uses native date picker */}
      <TouchableOpacity onPress={openDatePicker}>
        <TextInput
          pointerEvents="none"
          editable={false}
          placeholder="Birth Date"
          placeholderTextColor="rgba(255,255,255,0.8)"
          style={styles.input}
          value={birthDate}
        />
      </TouchableOpacity>

      <TextInput
        placeholder="Password"
        placeholderTextColor="rgba(255,255,255,0.8)"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TextInput
        placeholder="Confirm Password"
        placeholderTextColor="rgba(255,255,255,0.8)"
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={onSignUp}>
        <Text style={styles.primaryBtnText}>SIGN UP</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace('/login')}>
        <Text style={styles.link}>Already have an account? Login Here</Text>
      </TouchableOpacity>

      {/* Native DateTimePicker (shows when showPicker is true) */}
      {showPicker && (
        <DateTimePicker
          value={pickerDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onChangeDate}
          maximumDate={new Date()} // birth date can't be in future
        />
      )}
    </View>
  );
}
