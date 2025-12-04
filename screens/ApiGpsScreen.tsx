import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, SafeAreaView, ScrollView } from 'react-native';

interface User {
  id: number;
  name: string;
  email: string;
}

const ApiGpsScreen: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState<boolean>(false);
  const [errorUsers, setErrorUsers] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      setErrorUsers(null);
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data: User[] = await res.json();
      setUsers(data);
    } catch (e) {
      setErrorUsers('Error al cargar usuarios');
    } finally {
      setLoadingUsers(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <Text style={styles.header}>API REST</Text>

          <Text style={styles.sectionTitle}>Usuarios desde API pública</Text>
          {loadingUsers && <ActivityIndicator size="small" color="#2563eb" />}
          {errorUsers && <Text style={styles.error}>{errorUsers}</Text>}
          <FlatList
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.userItem}>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userEmail}>{item.email}</Text>
              </View>
            )}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  sectionText: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 8,
  },
  userItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: 13,
    color: '#4b5563',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 12,
  },
  error: {
    color: '#b91c1c',
    marginTop: 6,
    marginBottom: 4,
  },
  locationText: {
    marginTop: 10,
    fontSize: 14,
    color: '#111827',
  },
});

export default ApiGpsScreen;
