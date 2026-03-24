import { useState } from 'react';
import * as Contacts from 'expo-contacts';
import { StyleSheet, Text, View, Button, FlatList, Alert } from 'react-native';

export default function App() {

  const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        setContacts(data);
      } else {
        Alert.alert("Warning", "No contacts found.");
      }
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Text>
            {item.name}{"  "}{item.phoneNumbers[0].number}
          </Text>
        )}
      />
      <View style={styles.buttonContainer}>
        <Button title="Get Contacts" onPress={getContacts} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 50,
  },

  buttonContainer: {
    padding: 20,
    marginBottom: 50,
  },
});