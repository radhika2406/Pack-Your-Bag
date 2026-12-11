
import React from "react";
import { View, Image, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";

export default function Header() {
    return (
        <View style={styles.container}>
        <Pressable style={styles.iconButton}>
            <Ionicons name="menu-outline" size={24} color={COLORS.heading} />
        </Pressable>

        <Pressable>
            <Image
            source={{
                uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
            }}
            style={styles.avatar}
            />
        </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },
    iconButton: {
        width: 42,
        height: 42,
        backgroundColor: COLORS.surface,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
});
