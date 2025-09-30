import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { RootStackParamList } from './App';

const exercises = [
    { id: 'Ex01', title: 'Bài 1' },
    { id: 'Ex02', title: 'Bài 2' },
    { id: 'Ex03', title: 'Bài 3' },
    { id: 'Ex04', title: 'Bài 4' },
    { id: 'Ex05', title: 'Bài 5+6' },
    { id: 'Ex07', title: 'Bài 7' },
    { id: 'Ex08', title: 'Bài 8' },

];

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Index'>;

export default function Index() {
    const navigation = useNavigation<NavProp>();

    return (
        <View style={styles.container}>
            <FlatList
                data={exercises}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.item}
                        onPress={() => navigation.navigate(item.id as keyof RootStackParamList)}
                    >
                        <Text style={styles.title}>{item.title}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
    item: {
        padding: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: '#fff',
        elevation: 2,
    },
    title: { fontSize: 16 },
});
