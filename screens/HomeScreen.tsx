import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Item } from '../navigation/RootNavigator';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [items, setItems] = useState<Item[]>([
    { id: '1', name: 'Coca-Cola 600ml', price: 25, category: 'Bebidas' },
    { id: '2', name: 'Sabritas 45g', price: 18, category: 'Snacks' },
  ]);
  const [currentName, setCurrentName] = useState('');
  const [currentPriceText, setCurrentPriceText] = useState('');
  const [currentCategory, setCurrentCategory] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!currentName.trim()) {
      Alert.alert('Validación', 'El nombre no puede estar vacío');
      return;
    }

    const parsedPrice = Number(currentPriceText.replace(',', '.'));
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      Alert.alert('Validación', 'Ingresa un precio válido mayor que 0');
      return;
    }

    if (editingId) {
      setItems((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: currentName.trim(),
                price: parsedPrice,
                category: currentCategory.trim(),
              }
            : p,
        ),
      );
    } else {
      const newItem: Item = {
        id: Date.now().toString(),
        name: currentName.trim(),
        price: parsedPrice,
        category: currentCategory.trim(),
      };
      setItems((prev) => [newItem, ...prev]);
    }

    setCurrentName('');
    setCurrentPriceText('');
    setCurrentCategory('');
    setEditingId(null);
  };

  const startEdit = (item: Item) => {
    setEditingId(item.id);
    setCurrentName(item.name);
    setCurrentPriceText(String(item.price));
    setCurrentCategory(item.category);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const renderItem = ({ item }: { item: Item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Detail', { item })}
    >
      <View style={styles.itemHeader}>
        <Text style={styles.title}>{item.name}</Text>
        <View style={styles.itemActions}>
          <TouchableOpacity onPress={() => startEdit(item)}>
            <Text style={styles.actionText}>Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => removeItem(item.id)}>
            <Text style={[styles.actionText, styles.deleteText]}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.description}>
        ${item.price.toFixed(2)} MXN · {item.category || 'Sin categoría'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Tienda Yoss - Inventario</Text>

        <View style={styles.form}>
          <Text style={styles.formTitle}>{editingId ? 'Editar producto' : 'Agregar producto'}</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre del producto"
            value={currentName}
            onChangeText={setCurrentName}
          />
          <TextInput
            style={styles.input}
            placeholder="Precio (MXN)"
            keyboardType="numeric"
            value={currentPriceText}
            onChangeText={setCurrentPriceText}
          />
          <TextInput
            style={[styles.input, styles.inputMultiline]}
            placeholder="Categoría (por ejemplo: Bebidas, Snacks)"
            value={currentCategory}
            onChangeText={setCurrentCategory}
            multiline
          />
          <PrimaryButton label={editingId ? 'Guardar cambios' : 'Agregar producto'} onPress={handleSave} />
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
        <PrimaryButton
          label="Ver API"
          onPress={() => navigation.navigate('Api')}
        />
        <PrimaryButton
          label="Buscar tienda en Maps"
          onPress={() => navigation.navigate('Gps')}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9fafb',
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  form: {
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 8,
    backgroundColor: '#f9fafb',
  },
  inputMultiline: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  listContent: {
    paddingBottom: 16,
  },
  item: {
    padding: 12,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    marginTop: 4,
  },
  itemActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionText: {
    fontSize: 13,
    color: '#2563eb',
  },
  deleteText: {
    color: '#b91c1c',
  },
});

export default HomeScreen;
