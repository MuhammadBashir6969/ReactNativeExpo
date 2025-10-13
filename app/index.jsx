import { StyleSheet, Text } from "react-native";
import Logo from "../assets/Images/logo_light.png";
import img from "../assets/Images/download.png";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import { Image } from "react-native";
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/Spacer";
import ThemedText from "../components/ThemedText";
import Profile from "./(dashboard)/profile";
import Login from "./(auth)/login";

const Home = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedLogo style={styles.img} />
      <Image source={img} style={styles.img} />
      <Text style={[styles.Title, { color: "blue" }]}>The Number 1</Text>
      <Spacer height={10} />
      <ThemedText>Team in the world</ThemedText>
      <Spacer />
      <ThemedText style={{ fontWeight: "bold" }} title>
        World Champions!
      </ThemedText>
      

      <Link href="./login" style={styles.link}>
        <ThemedText>Login </ThemedText>
      </Link>

      <Link href="./register" style={styles.link}>
        <ThemedText>Register</ThemedText>
      </Link>

      <Link href="./profile" style={styles.link}>
        <ThemedText>Profile</ThemedText>
      </Link>
    </ThemedView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  Title: {
    fontWeight: "bold",
    fontSize: 18,
  },

  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
  },
});
