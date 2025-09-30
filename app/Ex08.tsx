import React, { useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
    const [data, setData] = useState(
        Array.from({ length: 200 }, (_, index) => `Item ${index + 1}`)
    );
    const [isLoading, setIsLoading] = useState(false);
    const [refreshing, setRefrehing] = useState(false);

    const DATA = [
        {
            title: "A",
            data: ["An", "Anh", "Ánh", "Ân"],
        },
        {
            title: "B",
            data: ["Bình", "Binh", "Bom", "Bính"],
        },
        {
            title: "C",
            data: ["Cam", "Canh", "Chiến", "Chi"],
        },
    ];

    const initialData = [
        {
            id: Math.random(),
            title: "React Native là gì?",
            author: "John Doe",
            date: "2021-09-01",
        },
        {
            id: Math.random(),
            title: "Làm quen với Redux",
            author: "Jane Smith",
            date: "2021-09-05",
        },
        {
            id: Math.random(),
            title: "Giới thiệu về JavaScript",
            author: "Alice Johnson",
            date: "2021-09-10",
        },
        {
            id: Math.random(),
            title: "Hướng dẫn CSS Flexbox",
            author: "Bob Brown",
            date: "2021-09-12",
        },
        {
            id: Math.random(),
            title: "Học lập trình web từ đâu?",
            author: "Charlie Davis",
            date: "2021-09-15",
        },
        {
            id: Math.random(),
            title: "Học lập trình web từ đâu?",
            author: "Charlie Davis",
            date: "2021-09-15",
        },
        {
            id: Math.random(),
            title: "Học lập trình web từ đâu?",
            author: "Charlie Davis",
            date: "2021-09-15",
        },
        {
            id: Math.random(),
            title: "Học lập trình web từ đâu?",
            author: "Charlie Davis",
            date: "2021-09-15",
        },
        {
            id: Math.random(),
            title: "Học lập trình web từ đâu?",
            author: "Charlie Davis",
            date: "2021-09-15",
        },
        {
            id: Math.random(),
            title: "Học lập trình web từ đâu?",
            author: "Charlie Davis",
            date: "2021-09-15",
        },
    ];

    const [posts, setPosts] = useState(initialData);

    const handleReFresh = () => {
        setRefrehing(true);
        setTimeout(() => {
            setData(
                Array.from({ length: 100 }, (_, index) => `New Data ${index + 1}`)
            );
            setRefrehing(false);
        }, 1000);
    };

    const handleLoadMore = () => {
        const newPosts = [
            {
                id: Math.random(),
                title: "Tìm hiểu về Node.js",
                author: "David Green",
                date: "2021-09-20",
            },
            {
                id: Math.random(),
                title: "JavaScript Asynchronous Programming",
                author: "Eve White",
                date: "2021-09-22",
            },
            {
                id: Math.random(),
                title: "React vs Angular",
                author: "Frank Black",
                date: "2021-09-25",
            },
            {
                id: Math.random(),
                title: "Học lập trình Python",
                author: "Grace Blue",
                date: "2021-09-27",
            },
            {
                id: Math.random(),
                title: "Sử dụng Git hiệu quả",
                author: "Hannah Red",
                date: "2021-09-30",
            },
        ];

        setTimeout(() => {
            setPosts([...posts, ...newPosts]);
        }, 2000);
    };

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.postItem}>
                        <Text>{item.title}</Text>
                        <Text>Tác giả: {item.author}</Text>
                        <Text>Ngày đăng: {item.date}</Text>
                    </View>
                )}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Danh sách bài viết</Text>
                        <Text style={styles.postCount}>
                            Số lượng bài viết: {posts.length}
                        </Text>
                    </View>
                }
                ListFooterComponent={<ActivityIndicator size={"large"} />}
                onEndReached={handleLoadMore}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 20,
    },

    header: {
        backgroundColor: "green",
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        padding: 16,
        marginBottom: 16,
    },

    headerTitle: {
        fontSize: 20,
        color: "#fff",
        fontWeight: 700,
    },
    postCount: {
        color: "#fff",
    },
    postItem: {
        backgroundColor: "#fff",
        borderRadius: 8,
        borderWidth: 1,
        marginBottom: 16,
        borderColor: "#dadada",
        padding: 16,
    },
});