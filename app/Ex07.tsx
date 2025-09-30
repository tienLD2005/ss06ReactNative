import React, { useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
}

export default function Ex07() {
    const initialData: Product[] = [
        {
            id: '1',
            name: 'iPhone 13',
            price: 799,
            description: 'Điện thoại thông minh Apple iPhone 13. Màn hình 6.1 inch, camera 12MP, bộ nhớ 128GB.',
        },
        {
            id: '2',
            name: 'Samsung Galaxy S21',
            price: 999,
            description: 'Điện thoại cao cấp Samsung Galaxy S21. Màn hình 6.2 inch, camera 64MP, bộ nhớ 128GB.',
        },
        {
            id: '3',
            name: 'MacBook Pro',
            price: 1299,
            description: 'Máy tính xách tay Apple MacBook Pro. Màn hình Retina 13 inch, vi xử lý M1, 256GB SSD.',
        },
        {
            id: '4',
            name: 'Dell XPS 13',
            price: 1099,
            description: 'Laptop Dell XPS 13 với thiết kế mỏng nhẹ. Màn hình 13 inch, vi xử lý Intel Core i7, 512GB SSD.',
        },
    ];

    const [products, setProducts] = useState<Product[]>(initialData);
    const [loadingMore, setLoadingMore] = useState(false);

    const loadMoreData = () => {
        if (loadingMore) return;
        setLoadingMore(true);

        setTimeout(() => {
            const moreData: Product[] = [
                { id: '5', name: 'Lenovo ThinkPad X1', price: 1199, description: 'Laptop Lenovo ThinkPad X1 Carbon. Màn hình 14 inch, Intel i7, 16GB RAM.' },
                { id: '6', name: 'iPad Pro', price: 999, description: 'Máy tính bảng Apple iPad Pro. Màn hình 11 inch, chip M1, bộ nhớ 128GB.' },
                { id: '7', name: 'Sony WH-1000XM4', price: 349, description: 'Tai nghe chống ồn Sony WH-1000XM4. Pin 30 giờ, Bluetooth 5.0.' },
                { id: '8', name: 'Apple Watch Series 7', price: 399, description: 'Đồng hồ thông minh Apple Watch Series 7. Màn hình Retina Always-On, chống nước.' },
                { id: '9', name: 'Kindle Paperwhite', price: 129, description: 'Máy đọc sách Kindle Paperwhite. Màn hình 6.8 inch, chống nước, pin 10 tuần.' },
                { id: '10', name: 'GoPro Hero 10', price: 499, description: 'Camera hành trình GoPro Hero 10. Quay 5.3K60, chống nước 10m.' },
                { id: '11', name: 'Nintendo Switch', price: 299, description: 'Máy chơi game cầm tay Nintendo Switch. Joy-Con tháo rời, hỗ trợ TV.' },
                { id: '12', name: 'PlayStation 5', price: 499, description: 'Máy chơi game Sony PlayStation 5. SSD siêu nhanh, tay cầm DualSense.' },
                { id: '13', name: 'Xbox Series X', price: 499, description: 'Máy chơi game Microsoft Xbox Series X. Hỗ trợ 4K, tốc độ 120fps.' },
                { id: '14', name: 'AirPods Pro', price: 249, description: 'Tai nghe không dây Apple AirPods Pro. Chống ồn chủ động, Spatial Audio.' },
                { id: '15', name: 'Logitech MX Master 3', price: 99, description: 'Chuột không dây Logitech MX Master 3. Pin 70 ngày, cảm biến 4000 DPI.' },
                { id: '16', name: 'Razer BlackWidow V3', price: 139, description: 'Bàn phím cơ Razer BlackWidow V3. Switch Green, RGB Chroma.' },
                { id: '17', name: 'LG OLED CX', price: 1499, description: 'TV LG OLED CX 55 inch. Hỗ trợ 4K, Dolby Vision, HDMI 2.1.' },
                { id: '18', name: 'Bose SoundLink Revolve+', price: 299, description: 'Loa Bluetooth Bose SoundLink Revolve+. Âm thanh 360 độ, chống nước.' },
                { id: '19', name: 'DJI Mavic Air 2', price: 799, description: 'Flycam DJI Mavic Air 2. Quay 4K60, thời gian bay 34 phút.' },
                { id: '20', name: 'Canon EOS R5', price: 3899, description: 'Máy ảnh mirrorless Canon EOS R5. Quay 8K, cảm biến 45MP.' },
                { id: '21', name: 'Nikon Z6 II', price: 1999, description: 'Máy ảnh mirrorless Nikon Z6 II. Quay 4K60, cảm biến 24.5MP.' },
                { id: '22', name: 'Fitbit Charge 5', price: 179, description: 'Vòng đeo tay thông minh Fitbit Charge 5. Đo nhịp tim, GPS tích hợp.' },
                { id: '23', name: 'Samsung Galaxy Tab S7', price: 649, description: 'Máy tính bảng Samsung Galaxy Tab S7. Màn hình 11 inch, bút S Pen.' },
                { id: '24', name: 'Asus ROG Phone 5', price: 999, description: 'Điện thoại gaming Asus ROG Phone 5. Snapdragon 888, màn hình 144Hz.' },
            ];
            setProducts(prev => [...prev, ...moreData]);
            setLoadingMore(false);
        }, 2000);
    };

    const ListHeader = () => (
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Danh sách sản phẩm</Text>
            <Text style={styles.headerSubtitle}>Số lượng sản phẩm: {products.length}</Text>
        </View>
    );

    const ListFooter = () =>
        loadingMore ? (
            <View style={styles.footer}>
                <ActivityIndicator size="small" color="#0000ff" />
                <Text style={styles.footerText}>Đang tải thêm...</Text>
            </View>
        ) : null;

    return (
        <FlatList
            data={products}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.price}>${item.price}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                </View>
            )}
            ListHeaderComponent={ListHeader}
            ListFooterComponent={ListFooter}
            onEndReached={loadMoreData}
            onEndReachedThreshold={0.5}
        />
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#2e7d32',
        padding: 15,
        borderRadius: 6,
        margin: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#fff',
        marginTop: 4,
    },
    card: {
        backgroundColor: '#fff',
        padding: 12,
        marginHorizontal: 10,
        marginVertical: 6,
        borderRadius: 6,
        elevation: 2,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    price: {
        color: 'green',
        fontSize: 14,
        marginVertical: 4,
    },
    description: {
        fontSize: 13,
        color: '#555',
    },
    footer: {
        padding: 10,
        alignItems: 'center',
    },
    footerText: {
        marginTop: 4,
        fontSize: 12,
        color: '#333',
    },
});
