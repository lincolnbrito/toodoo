import { createHomeStyles } from "@/assets/styles/home.styles";
import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import TodoInput from "@/components/TodoInput";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  FlatList,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Todo = Doc<"todos">;

type TodoItemProps = {
  item: Todo;
  handleToggle: (id: Id<"todos">) => Promise<void>;
  handleDelete: (id: Id<"todos">) => Promise<void>;
  handleEdit: (id: Id<"todos">) => void;
  handleCancelEdit: () => void;
  handleSave: (id: Id<"todos">, text: string) => Promise<void>;
  isEditing?: boolean;
};

const TodoItem = ({
  item,
  handleToggle,
  handleDelete,
  handleEdit,
  handleCancelEdit,
  handleSave,
  isEditing = false,
}: TodoItemProps) => {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);
  const [isPending, setIsPending] = useState(false);
  const [text, setText] = useState(item.text);

  const onSave = async () => {
    setIsPending(true);
    await handleSave(item._id, text);
    setIsPending(false);
  };

  const onCancel = () => {
    setText(item.text);
    handleCancelEdit();
  };

  const onToggle = async () => {
    setIsPending(true);
    await handleToggle(item._id);
    setIsPending(false);
  };

  return (
    <View style={styles.todoItemWrapper}>
      <LinearGradient
        colors={colors.gradients.surface}
        style={styles.todoItem}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity
          style={styles.checkbox}
          activeOpacity={0.7}
          onPress={onToggle}
          disabled={isPending}
        >
          <LinearGradient
            colors={
              item.isCompleted
                ? colors.gradients.success
                : colors.gradients.muted
            }
            style={[
              styles.checkboxInner,
              {
                borderColor: item.isCompleted ? "transparent" : colors.border,
              },
            ]}
          >
            {item.isCompleted && (
              <Ionicons name="checkmark" size={18} color="#FFF" />
            )}
          </LinearGradient>
        </TouchableOpacity>

        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              style={styles.editInput}
              value={text}
              onChangeText={setText}
              autoFocus
              placeholder="Edit your todo..."
              placeholderTextColor={colors.textMuted}
              readOnly={isPending}
            />
            <View style={styles.editButtons}>
              <TouchableOpacity
                onPress={onSave}
                activeOpacity={0.8}
                disabled={text === item.text}
                style={{ opacity: text === item.text ? 0.1 : 1 }}
              >
                <LinearGradient
                  colors={colors.gradients.success}
                  style={styles.editButton}
                >
                  <Ionicons name="checkmark" size={16} color="#FFF" />
                  <Text style={styles.editButtonText}>Save</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity onPress={onCancel} activeOpacity={0.8}>
                <LinearGradient
                  colors={colors.gradients.muted}
                  style={styles.editButton}
                >
                  <Ionicons name="checkmark" size={16} color="#FFF" />
                  <Text style={styles.editButtonText}>Cancel</Text>
                </LinearGradient>
              </TouchableOpacity>
              {isPending && <Text style={styles.editButtonText}>Aguarde</Text>}
            </View>
          </View>
        ) : (
          <View style={styles.todoTextContainer}>
            <Text
              style={[
                styles.todoText,
                item.isCompleted && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                  opacity: 0.6,
                },
              ]}
            >
              {item.text}
            </Text>

            <View style={styles.todoActions}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleEdit(item._id)}
              >
                <LinearGradient
                  colors={colors.gradients.warning}
                  style={styles.actionButton}
                >
                  <Ionicons name="pencil" size={18} color="#FFF" />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setIsPending(true);
                  handleDelete(item._id);
                  setIsPending(false);
                }}
              >
                <LinearGradient
                  colors={colors.gradients.danger}
                  style={styles.actionButton}
                >
                  <Ionicons name="trash" size={18} color="#FFF" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </LinearGradient>
    </View>
  );
};

const Index = () => {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);

  const [editingId, setEditingId] = useState<Id<"todos"> | null>(null);

  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  const handleToggleTodo = async (id: Id<"todos">) => {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.log("Error toggling todo", error);
      Alert.alert("Error", "Failed to toggle todo");
    }
  };

  const handleDeleteTodo = async (id: Id<"todos">) => {
    Alert.alert("Delete Todo", "Are you sure youn want to delete this todo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteTodo({ id }),
      },
    ]);
  };

  const handleSaveTodo = async (id: Id<"todos">, text: string) => {
    try {
      await updateTodo({ id, text: text.trim() });
      setEditingId(null);
    } catch (error) {
      console.log("Error save todo", error);
      Alert.alert("Error", "Failed to save todo");
    }
  };

  const todos = useQuery(api.todos.getTodos);
  const isLoading = todos === undefined;

  if (isLoading) return <LoadingSpinner />;

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={styles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <Header />
        <TodoInput />
        <FlatList
          data={todos}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              handleToggle={handleToggleTodo}
              handleDelete={handleDeleteTodo}
              handleEdit={(id) => setEditingId(id)}
              handleCancelEdit={() => setEditingId(null)}
              handleSave={handleSaveTodo}
              isEditing={editingId === item._id}
            />
          )}
          keyExtractor={(item) => item._id}
          style={styles.todoList}
          contentContainerStyle={styles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Index;
