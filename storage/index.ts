import AsyncStorage from '@react-native-async-storage/async-storage';

export async function guardar(clave: string, valor: any) {
  try {
    await AsyncStorage.setItem(clave, JSON.stringify(valor));
  } catch (e) {
    console.error('Error al guardar:', e);
  }
}

export async function cargar(clave: string) {
  try {
    const valor = await AsyncStorage.getItem(clave);
    return valor ? JSON.parse(valor) : null;
  } catch (e) {
    console.error('Error al cargar:', e);
    return null;
  }
}

export async function eliminar(clave: string) {
  try {
    await AsyncStorage.removeItem(clave);
  } catch (e) {
    console.error('Error al eliminar:', e);
  }
}