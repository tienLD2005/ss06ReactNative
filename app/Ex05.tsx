import React, { useState } from 'react';
import {
    SectionList,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function Ex05() {
    const DATA = [
        {
            title: 'Điện thoại',
            data: ['iPhone', 'Samsung Galaxy', 'Google Pixel'],
        },
        {
            title: 'Laptop',
            data: ['MacBook Pro', 'Dell XPS', 'Lenovo ThinkPad'],
        },
        {
            title: 'Máy tính bảng',
            data: ['iPad Pro', 'Samsung Galaxy Tab', 'Microsoft Surface'],
        },
    ];

    const [search, setSearch] = useState('');

    const filteredData = DATA.map(section => {
        const filteredItems = section.data.filter(item =>
            item.toLowerCase().includes(search.toLowerCase())
        );
        return { ...section, data: filteredItems };
    }).filter(section => section.data.length > 0);

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchBar}
                placeholder="Tìm kiếm sanr pham..."
                value={search}
                onChangeText={setSearch}
                placeholderTextColor={'#999'}
            />

            <SectionList
                sections={filteredData}
                keyExtractor={(item, index) => item + index}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.itemText}>{item}</Text>
                    </View>
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <View style={styles.header}>
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Không tìm thấy kết quả</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    searchBar: {
        backgroundColor: '#f0f0f0',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
        fontSize: 16,
    },
    header: {
        backgroundColor: '#ddd',
        padding: 8,
        borderRadius: 5,
        marginTop: 10,
    },
    headerText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    item: {
        backgroundColor: '#fff',
        padding: 10,
        marginVertical: 4,
        borderRadius: 5,
        elevation: 1,
    },
    itemText: {
        fontSize: 14,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#666',
        fontStyle: 'italic',
    },
});
