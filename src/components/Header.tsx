import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

const Header = () => {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);

  const todos = useQuery(api.todos.getTodos);
  const completedCount = todos?.filter((todo) => todo.isCompleted).length ?? 0;
  const totalCount = todos?.length ?? 0;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <View style={styles.header}>
      <View style={styles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={styles.iconContainer}
        >
          <Ionicons name="checkmark-done" size={32} color="#ffffff" />
        </LinearGradient>
        <View style={styles.titleTextContainer}>
          <Text style={styles.title}>TooDoo</Text>
          <Text
            style={styles.subtitle}
          >{`${completedCount} of ${totalCount} tasks completed`}</Text>
        </View>
      </View>

      {totalCount > 0 && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <LinearGradient
                colors={colors.gradients.success}
                style={[styles.progressFill, { width: `${progress}%` }]}
              />
            </View>
            <Text style={styles.progressText}>{`${Math.round(
              progress,
            )}%`}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default Header;
