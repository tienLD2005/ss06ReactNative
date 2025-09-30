import React, { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Ex02() {
    const [data, setData] = useState<string[]>([]);

    const addItem = () => {
        const subjects = ['HTML, CSS, JavaScript', 'Python', 'React.js'];

        const nextItem = subjects[data.length % subjects.length];
        setData([...data, nextItem]);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={addItem}>
                <Text style={styles.buttonText}>THÊM DỮ LIỆU</Text>
            </TouchableOpacity>

            <FlatList
                data={data}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.text}>{item}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Không có dữ liệu</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    button: {
        backgroundColor: '#2196F3',
        padding: 12,
        borderRadius: 4,
        marginBottom: 12,
    },
    buttonText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
    item: {
        padding: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: '#fff',
        elevation: 2,
    },
    text: { fontSize: 16 },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: 'gray',
        fontSize: 16,
    },
});
