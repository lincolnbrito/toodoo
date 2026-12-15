import { useTheme } from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Index = () => {
  const { toggleDarkMode } = useTheme();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => toggleDarkMode()}>
        <Text>Toggle Mode</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Index;
