import { createHomeStyles } from "@/assets/styles/home.styles";
import { useTheme } from "@/hooks/useTheme";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  const { toggleDarkMode, colors } = useTheme();

  const styles = createHomeStyles(colors);

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableOpacity onPress={() => toggleDarkMode()}>
        <Text>Toggle Mode</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Index;
