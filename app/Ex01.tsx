import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const employees = [
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
    { id: '3', name: 'Samuel Johnson' },
    { id: '4', name: 'Emily Davis' },
    { id: '5', name: 'Michael Brown' },
    { id: '6', name: 'Sarah Wilson' },
    { id: '7', name: 'David Taylor' },
    { id: '8', name: 'James Anderson' },
    { id: '9', name: 'Mary Thomas' },
    { id: '10', name: 'Robert Lee' },
];

export default function Ex01() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>List Employee</Text>
            <FlatList
                data={employees}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.name}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        marginTop: 20,
        backgroundColor: '#f9f9f9',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 12,
    },
    item: {
        padding: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
    },
    name: {
        fontSize: 16,
    },
});
