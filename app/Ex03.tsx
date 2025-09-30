import React, { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Ex03() {
    const [data, setData] = useState([
        'HTML',
        'CSS',
        'JavaScript',
        'Java',
    ]);

    const moreCourses = ['Python', 'PHP', 'C#'];

    const loadMore = () => {
        setData([...data, ...moreCourses]);
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.text}>{item}</Text>
                    </View>
                )}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={styles.headerText}>Danh sách Khóa học</Text>
                    </View>
                }
                ListFooterComponent={
                    <TouchableOpacity style={styles.button} onPress={loadMore}>
                        <Text style={styles.buttonText}>TẢI THÊM</Text>
                    </TouchableOpacity>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    header: {
        padding: 12,
        backgroundColor: '#f1f1f1',
        borderRadius: 6,
        marginBottom: 10,
    },
    headerText: { fontSize: 18, fontWeight: 'bold' },
    item: {
        padding: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: '#fff',
        elevation: 2,
    },
    text: { fontSize: 16 },
    button: {
        backgroundColor: '#2196F3',
        padding: 12,
        borderRadius: 4,
        marginVertical: 12,
        alignItems: 'center',
    },
    buttonText: { color: '#fff', fontWeight: 'bold' },
});
