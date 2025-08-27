import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";

import { setItem } from "../components/AsyncStorage";

import { useNavigation } from "@react-navigation/native";
import Onboarding from "react-native-onboarding-swiper";
import LottieView from "lottie-react-native";
const { width, height } = Dimensions.get("window");

export default function onBoardingScreen() {
  const navigation = useNavigation();

  const handleDone = () => {
    setItem("onboarded", "1");
    navigation.navigate("Home");
  };

  const doneButton = ({ ...props }) => {
    return (
      <TouchableOpacity style={styles.doneButton} {...props}>
        <Text>Done</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}
        DoneButtonComponent={doneButton}
        containerStyles={{ paddingHorizontal: 15 }}
        pages={[
          {
            backgroundColor: "red",
            image: (
              <View style={styles.lottie}>
                <LottieView
                  source={require("../assents/imagem/cat.json")}
                  autoPlay
                  loop
                  style={{ width: "100%", height: "100%" }}
                />
              </View>
            ),
            title: "Bem-vindo ao APP!",
            subtitle: "Descubra uma nova forma de organizar sua rotina!",
          },
          {
            backgroundColor: "blue",
            image: (
              <View style={styles.lottie}>
                <LottieView
                  source={require("../assents/imagem/cat.json")}
                  autoPlay
                  loop
                  style={{ width: "100%", height: "100%" }}
                />
              </View>
            ),
            title: "Tudo ao seu alcance",
            subtitle: "akira workingg",
          },
        ]}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  lottie: {
    width: width * 0.9,
    height: width,
  },
  doneButton: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: "100%",
    borderBottomLeftRadius: "100%",
  },
});
