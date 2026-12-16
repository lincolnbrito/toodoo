import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Alert, TextInput, TouchableOpacity, View } from "react-native";

const TodoInput = () => {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);
  const [text, setText] = useState("");
  const [isPending, setIsPending] = useState(false);

  const addTodo = useMutation(api.todos.addTodo);

  const handleAddTodo = async () => {
    setIsPending(true);
    if (text.trim() !== "") {
      try {
        await addTodo({ text: text.trim() });
        setText("");
      } catch (error) {
        Alert.alert("Error", "Failed to add todo. Please try again.");
        console.error("Error adding todo:", error);
      } finally {
        setIsPending(false);
      }
    }
  };

  return (
    <View style={styles.inputSection}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Add a new todo"
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTodo}
          disabled={isPending || text.trim() === ""}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              text.trim() ? colors.gradients.primary : colors.gradients.muted
            }
            style={[styles.addButton, !text.trim() && styles.addButtonDisabled]}
          >
            <Ionicons name="add" size={24} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TodoInput;
