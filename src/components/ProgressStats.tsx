import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { api } from "@/convex/_generated/api";
import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

const ProgressStats = () => {
  const { colors } = useTheme();
  const styles = createSettingsStyles(colors);

  const todos = useQuery(api.todos.getTodos);
  const totalTodos = todos?.length ?? 0;
  const completedCount = todos?.filter((todo) => todo.isCompleted).length ?? 0;
  const activeCount = totalTodos - completedCount;

  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
      <Text style={styles.sectionTitle}>Progress Stats</Text>

      <View style={styles.statsContainer}>
        {/* TOTAL */}
        <LinearGradient
          colors={colors.gradients.background}
          style={[styles.statCard, { borderColor: colors.primary }]}
        >
          <View style={styles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={styles.statIcon}
            >
              <Ionicons name="list" size={20} color="#FFF" />
            </LinearGradient>
          </View>

          <View>
            <Text style={styles.statNumber}>{totalTodos}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </LinearGradient>

        {/* COMPLETED */}
        <LinearGradient
          colors={colors.gradients.background}
          style={[styles.statCard, { borderColor: colors.success }]}
        >
          <View style={styles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.success}
              style={styles.statIcon}
            >
              <Ionicons name="checkmark" size={20} color="#FFF" />
            </LinearGradient>
          </View>

          <View>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Complete</Text>
          </View>
        </LinearGradient>

        {/* ACTIVE */}
        <LinearGradient
          colors={colors.gradients.background}
          style={[styles.statCard, { borderColor: colors.warning }]}
        >
          <View style={styles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.warning}
              style={styles.statIcon}
            >
              <Ionicons name="time" size={20} color="#FFF" />
            </LinearGradient>
          </View>

          <View>
            <Text style={styles.statNumber}>{activeCount}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
};

export default ProgressStats;
