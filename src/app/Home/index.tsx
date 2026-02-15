import {
  Alert,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./styles";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Filter } from "@/components/Filter";
import { FilterStatus } from "@/types/FilterStatus";
import { Item, ItemData } from "@/components/Item";
import { useEffect, useState } from "react";
import { ItemStorage, itemsStorage } from "@/storage/itemsStorage";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];

export function Home() {
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.PENDING);
  const [description, setDescription] = useState<string>("");
  const [items, setItems] = useState<ItemStorage[]>([]);

  async function getItemsByStatus() {
    try {
      const items = await itemsStorage.getByStatus(filter);
      setItems(items);
    } catch (error) {
      console.error(error);
      Alert.alert(
        "Erro ao buscar itens",
        "Por favor, tente novamente mais tarde",
      );
    }
  }

  async function handleAddItem() {
    if (!description.trim()) {
      Alert.alert("Adicionar", "Por favor, digite uma descrição para o item");
      return;
    }

    const newItem = {
      id: Math.random().toString(36).substring(2, 15),
      description,
      status: FilterStatus.PENDING,
    };

    await itemsStorage.addItem(newItem);
    await getItemsByStatus();

    setFilter(FilterStatus.PENDING);
    Alert.alert("Adicionado", `Item ${description} adicionado com sucesso `);
    setDescription("");
  }

  async function handleRemoveItem(id: string) {
    await itemsStorage.removeItem(id);
    await getItemsByStatus();
  }

  async function handleChangeStatus(id: string) {
    await itemsStorage.changeStatus(id);
    await getItemsByStatus();
  }

  async function handleClearItems() {
    try {
      await itemsStorage.clearItems();
      setItems([]);
    } catch (error) {
      console.error(error);
      Alert.alert(
        "Erro ao limpar itens",
        "Por favor, tente novamente mais tarde",
      );
    }
  }

  function onClear() {
    Alert.alert("Limpar", "Tem certeza que deseja limpar todos os itens?", [
      { text: "Não", style: "cancel" },
      { text: "Sim", onPress: handleClearItems },
    ]);
  }

  useEffect(() => {
    getItemsByStatus();
  }, [filter]);

  return (
    <View style={styles.container}>
      <Image source={require("@/assets/logo.png")} style={styles.logo} />

      <View style={styles.form}>
        <Input
          placeholder="O que você precisa comprar?"
          onChangeText={setDescription}
          value={description}
        />
        <Button title="Adicionar" onPress={handleAddItem} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter
              key={status}
              status={status}
              isActive={filter === status}
              onPress={() => setFilter(status)}
            />
          ))}

          <TouchableOpacity style={styles.clearButton} onPress={onClear}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => handleRemoveItem(item.id)}
              onStatus={() => handleChangeStatus(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyListText}>Nenhum item encontrado</Text>
          }
        />
      </View>
    </View>
  );
}
