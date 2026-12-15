import { useTheme } from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Index = () => {
  const { toggleDarkMode } = useTheme();
  return (
    <View style={styles.container}>
      <Text>Index</Text>
      <TouchableOpacity onPress={() => toggleDarkMode()}>
        <Text>Press me</Text>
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
