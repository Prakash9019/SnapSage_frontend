import React from "react";
import {
  SafeAreaView,
  View,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
// import LinearGradient from "react-native-linear-gradient"; // Install: https://github.com/react-native-linear-gradient/react-native-linear-gradient
import { LinearGradient } from 'expo-linear-gradient';
export default function Sample() {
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
                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/iP7Gigwvg3/qspgs8nl_expires_30_days.png" }}
                resizeMode={"stretch"}
                style={styles.image}
            />
            <Text style={styles.text}>{"SNAPSAGE\n\n"}</Text>
        </View>
 
</LinearGradient>

        <View style={styles.column2}>
          <View style={styles.row}>
            <Text style={styles.text2}>{"+91"}</Text>
            <Text style={styles.text2}>{"Enter Phone Number"}</Text>
          </View>

          <View style={styles.view2}>
            <Text style={styles.text3}>{"Continue"}</Text>
          </View>

          <View style={styles.row2}>
            <View style={styles.box} />
            <Text style={styles.text4}>{"Or"}</Text>
            <View style={styles.box2} />
          </View>

          <TouchableOpacity
            style={styles.buttonRow}
            onPress={() => alert("Pressed!")}
          >
            <Image
              source={{
                uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/iP7Gigwvg3/2gpeiykv_expires_30_days.png",
              }}
              resizeMode={"stretch"}
              style={styles.image2}
            />
            <Text style={styles.text5}>{"Continue with Google"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonRow2}
            onPress={() => alert("Pressed!")}
          >
            <Image
              source={{
                uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/iP7Gigwvg3/4k5uas9t_expires_30_days.png",
              }}
              resizeMode={"stretch"}
              style={styles.image3}
            />
            <Text style={styles.text5}>{"Continue with Email"}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.text6}>{"Next"}</Text>

        <Text style={styles.text7}>
          {
            "By continuing, you agree to our Terms of Service  |  Privacy Policy |  Content Policy"
          }
        </Text>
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
});
