import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { login, logout, registerUser } from "../firebase/authentication";
export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={{ padding: 20 }}>
      <Text>Email:</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />
      <Text>Password:</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />
      <Button title="Login" onPress={() => login(email, password)} />
      <View style={{ marginTop: 30 }}></View>
      <Button onPress={logout} title="logout"></Button>
    </View>
  );
}
