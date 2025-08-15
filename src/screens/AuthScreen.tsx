import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  StyleSheet
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import axiosClient from "../api/axiosClient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

WebBrowser.maybeCompleteAuthSession();

interface AuthScreenProps {
  onLogin: (token: string) => void;
}

type AuthMode = "main" | "otp" | "email";

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [otpSession, setOtpSession] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [authMode, setAuthMode] = useState<AuthMode>("main");

  const GOOGLE_ANDROID_CLIENT_ID = "YOUR_ANDROID_CLIENT_ID";
  const GOOGLE_IOS_CLIENT_ID = "YOUR_IOS_CLIENT_ID";
  const GOOGLE_WEB_CLIENT_ID = "YOUR_WEB_CLIENT_ID";

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: GOOGLE_IOS_CLIENT_ID,
    webClientId: GOOGLE_WEB_CLIENT_ID
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      if (authentication?.idToken) {
        handleGoogleLogin(authentication.idToken);
      } else {
        Alert.alert("Error", "Google authentication failed.");
      }
    }
  }, [response]);

  const saveToken = async (token: string) => {
    try {
      await AsyncStorage.setItem("token", token);
      axiosClient.defaults.headers.common["x-auth-token"] = token;
      onLogin(token);
    } catch {
      Alert.alert("Error", "Failed to save token.");
    }
  };

  const handleSendOtp = async () => {
    try {
      const res = await axiosClient.post("/auth/send-otp", { mobileNumber });
      setOtpSession(res.data.session);
      setAuthMode("otp");
      Alert.alert("Success", "OTP sent!");
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.msg || "Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await axiosClient.post("/auth/verify-otp", {
        session: otpSession,
        code: otp,
        mobileNumber
      });
      saveToken(res.data.token);
      Alert.alert("Success", "Login successful!");
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.msg || "Invalid OTP");
    }
  };

  const handleEmailLogin = async () => {
    try {
      const res = await axiosClient.post("/auth/login-email", {
        email,
        password
      });
      saveToken(res.data.token);
      Alert.alert("Success", "Login successful!");
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.msg || "Invalid credentials");
    }
  };

  const handleGoogleLogin = async (idToken: string) => {
    try {
      const res = await axiosClient.post("/auth/login-google", { token: idToken });
      saveToken(res.data.token);
      Alert.alert("Success", "Google login successful!");
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.msg || "Google login failed");
    }
  };

  const renderAuthForm = () => {
    switch (authMode) {
      case "main":
        return (
          <>
            <View style={styles.row}>
              <Text style={styles.text2}>{"+91"}</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Phone Number"
                value={mobileNumber}
                onChangeText={setMobileNumber}
                keyboardType="phone-pad"
              />
            </View>

            <TouchableOpacity style={styles.view2} onPress={handleSendOtp}>
              <Text style={styles.text3}>{"Continue"}</Text>
            </TouchableOpacity>

            <View style={styles.row2}>
              <View style={styles.box} />
              <Text style={styles.text4}>{"Or"}</Text>
              <View style={styles.box2} />
            </View>

            <TouchableOpacity style={styles.buttonRow} onPress={() => promptAsync()}>
              <Image
                source={{
                  uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/iP7Gigwvg3/2gpeiykv_expires_30_days.png"
                }}
                resizeMode={"stretch"}
                style={styles.image2}
              />
              <Text style={styles.text5}>{"Continue with Google"}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonRow2} onPress={() => setAuthMode("email")}>
              <Image
                source={{
                  uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/iP7Gigwvg3/4k5uas9t_expires_30_days.png"
                }}
                resizeMode={"stretch"}
                style={styles.image3}
              />
              <Text style={styles.text5}>{"Continue with Email"}</Text>
            </TouchableOpacity>
          </>
        );

      case "otp":
        return (
          <View style={styles.column2}>
            <Text style={styles.text5}>Enter OTP</Text>
            <Text>An OTP has been sent to {mobileNumber}.</Text>
            <TextInput
              style={styles.input}
              placeholder="OTP"
              value={otp}
              onChangeText={setOtp}
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.view2} onPress={handleVerifyOtp}>
              <Text style={styles.text3}>{"Verify OTP"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setAuthMode("main")}>
              <Text style={{ textAlign: "center", marginTop: 20, color: "blue" }}>Back</Text>
            </TouchableOpacity>
          </View>
        );

      case "email":
        return (
          <View style={styles.column2}>
            <Text style={styles.text5}>Continue with Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <TouchableOpacity style={styles.view2} onPress={handleEmailLogin}>
              <Text style={styles.text3}>{"Sign In"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setAuthMode("main")}>
              <Text style={{ textAlign: "center", marginTop: 20, color: "blue" }}>Back</Text>
            </TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          colors={["#B9CFFF", "#FFFFFF"]}
          style={styles.view}
        >
          <View style={styles.column}>
            <Image
              source={{
                uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/iP7Gigwvg3/qspgs8nl_expires_30_days.png"
              }}
              resizeMode={"stretch"}
              style={styles.image}
            />
            <Text style={styles.text}>{"SNAPSAGE\n\n"}</Text>
          </View>
        </LinearGradient>

        <View style={styles.column2}>
          {renderAuthForm()}
          <Text style={styles.text7}>
            {"By continuing, you agree to our Terms of Service  |  Privacy Policy |  Content Policy"}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  box: { width: 127, height: 1, backgroundColor: "#EDF1F3", marginRight: 16 },
  box2: { height: 1, flex: 1, backgroundColor: "#EDF1F3" },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#EFF0F6",
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 20,
    marginBottom: 13,
    shadowColor: "#F3F5F999",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: -3 },
    shadowRadius: 6,
    elevation: 6,
  },
  buttonRow2: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#EFF0F6",
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 22,
    shadowColor: "#F3F5F999",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: -3 },
    shadowRadius: 6,
    elevation: 6,
  },
  column: { alignItems: "center" },
  column2: { marginBottom: 29, marginHorizontal: 14 },
  image: { width: 150, height: 151, marginBottom: 20 },
  image2: { borderRadius: 10, width: 18, height: 18, marginRight: 10 },
  image3: { borderRadius: 10, width: 20, height: 15, marginRight: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderColor: "#0000001A",
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 18,
    paddingLeft: 20,
    paddingRight: 93,
    marginBottom: 16,
    shadowColor: "#00000008",
    shadowOpacity: 0.0,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    elevation: 20,
  },
  row2: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 31,
    marginHorizontal: 18,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
  },
  text: { color: "#000000", fontSize: 48, fontWeight: "bold" },
  text2: { color: "#000000", fontSize: 16, fontWeight: "bold" },
  text3: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  text4: {
    color: "#6C7278",
    fontSize: 12,
    fontWeight: "bold",
    marginRight: 16,
  },
  text5: { color: "#1A1C1E", fontSize: 14, fontWeight: "bold" },
  text6: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 21,
  },
  text7: {
    color: "#000000",
    fontSize: 8,
    textAlign: "center",
    marginBottom: 33,
    width: 190,
    alignSelf: "center",
  },
  view: {
    alignItems: "center",
    borderRadius: 30,
    paddingTop: 75,
    paddingBottom: 46,
    marginTop: 27,
    marginBottom: 23,
  },
  view2: {
    alignItems: "center",
    backgroundColor: "#2C5FDD",
    borderRadius: 10,
    paddingTop: 15,
    paddingBottom: 26,
    marginBottom: 36,
  },
  input: {
    flex: 1,
    borderColor: "#0000001A",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 16,
    color: "#000000"
  }
  
});

