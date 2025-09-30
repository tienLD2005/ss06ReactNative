import React, { useState } from 'react';
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Ex04() {
    const initialData = [
        'John Doe',
        'Jane Smith',
        'Samuel Johnson',
        'Emily Davis',
        'Michael Brown',
    ];

    const moreData = [
        'Sarah Wilson',
        'David Taylor',
        'James Anderson',
        'Mary Thomas',
        'Robert Lee',
    ];

    const [data, setData] = useState(initialData);
    const [refreshing, setRefreshing] = useState(false);

    const loadMore = () => {
        setData([...data, ...moreData]);
    };

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setData(initialData);
            setRefreshing(false);
        }, 1500);
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text>{item}</Text>
                    </View>
                )}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListFooterComponent={() => (
                    <TouchableOpacity style={styles.button} onPress={loadMore}>
                        <Text style={styles.buttonText}>TẢI THÊM</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 40,
    },
    item: {
        backgroundColor: '#fff',
        padding: 15,
        marginVertical: 5,
        marginHorizontal: 10,
        borderRadius: 8,
    },
    button: {
        backgroundColor: '#2196F3',
        padding: 12,
        borderRadius: 5,
        alignItems: 'center',
        margin: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
