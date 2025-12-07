// app/login.tsx
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';
import styles from '../styles/commonStyles';

const PRESET_PASSWORD = '123456';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function validateAndSignIn() {
    // Basic validations
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your email.');
      return;
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Validation', 'Please enter a valid email address.');
      return;
    }
    if (!password) {
      Alert.alert('Validation', 'Please enter your password.');
      return;
    }

    // Check preset password (frontend-only logic)
    if (password === PRESET_PASSWORD) {
      // go to home / dashboard - replace history
      router.replace('/home'); // change this if your route is different (e.g. '/')
    } else {
      Alert.alert('Login failed', 'Password is incorrect');
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.pageContainer}
    >
      <Image
        source={require('../assets/images/register.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="rgba(255,255,255,0.8)"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        textContentType="emailAddress"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="rgba(255,255,255,0.8)"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        textContentType="password"
      />

      <Text style={styles.helperTextRight}>Forgot Password?</Text>

      <TouchableOpacity style={styles.primaryBtn} onPress={validateAndSignIn}>
        <Text style={styles.primaryBtnText}>SIGN IN</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>OR</Text>

      {/* Google sign-in - white button with small red circle logo at left */}
      <TouchableOpacity
        style={styles.googleBtn}
        onPress={() => Alert.alert('Google Sign-In', 'This is a placeholder button (no real OAuth).')}
      >
        <Text style={styles.googlePlainG}>G</Text>

        <Text style={[styles.primaryBtnText, { color: '#d23b3b', fontWeight: '500' }]}>
          LOGIN USING GOOGLE
        </Text>
      </TouchableOpacity>


      <TouchableOpacity onPress={() => router.push('/')}>
        <Text style={styles.link}>Create an account</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
