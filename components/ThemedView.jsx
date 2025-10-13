import {View, useColorScheme, StyleSheet } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../constants/Colors";

const ThemedView = ({ style, safe = false, ...props }) => {
  const ColorScheme = useColorScheme();
  const theme = Colors[ColorScheme] ?? Colors.light;

  if (!safe)
    return (
      <View
        style={[
          {
            backgroundColor: theme.background,
          },
          style,
        ]}
        {...props}
      />
    );

    const insets = useSafeAreaInsets 
    return (
       <View
        style={[
          {
            backgroundColor: theme.background,
            paddingTop:insets.top,
            paddingBottom:insets.bottom,
          },
          style,
        ]}
        {...props}
      />
    )
};

export default ThemedView;

const styles = StyleSheet.create({});
