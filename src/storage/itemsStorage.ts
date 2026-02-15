import { ItemData } from "@/components/Item";
import { FilterStatus } from "@/types/FilterStatus";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ITEMS_STORAGE_KEY = "@buy:items";

export interface ItemStorage {
  id: string;
  description: string;
  status: FilterStatus;
}

async function getItems(): Promise<ItemStorage[]> {
  try {
    const items = await AsyncStorage.getItem(ITEMS_STORAGE_KEY);
    return items ? JSON.parse(items) : [];  
  } catch (error) {
    console.error(error);
    throw new Error("GET_ITEMS: " + error);
  }
}

async function getByStatus(status: FilterStatus): Promise<ItemStorage[]> {
  try {
    const items = await getItems();
    return items.filter((item: ItemData) => item.status === status);
  } catch (error) {
    console.error(error);
    throw new Error("GET_BY_STATUS: " + error);
  }
}

async function saveItem(items: ItemStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error(error);
    throw new Error("SAVE_ITEM: " + error);
  }
}

async function addItem(item: ItemStorage): Promise<ItemStorage[]> {
  const items = await getItems();
  const updatedItems = [...items, item];
  await saveItem(updatedItems);
  return updatedItems;
}

async function removeItem(id: string): Promise<void> {
  const items = await getItems();
  const updatedItems = items.filter((item: ItemStorage) => item.id !== id);
  await saveItem(updatedItems);
}

async function clearItems(): Promise<void> {
  await saveItem([]);
}

async function changeStatus(id: string): Promise<void> {
  const items = await getItems();
  const updatedItems = items.map((item: ItemStorage) => 
    item.id === id 
    ? { 
      ...item, 
      status: item.status === FilterStatus.PENDING ? FilterStatus.DONE : FilterStatus.PENDING,
      } 
    : item
  );
  await saveItem(updatedItems);
}

export const itemsStorage = {
  getItems,
  getByStatus,
  addItem,
  removeItem,
  clearItems,
  changeStatus,
};