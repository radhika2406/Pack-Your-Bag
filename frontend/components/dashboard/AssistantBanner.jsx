
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";

export default function AssistantBanner() {
    return (
        <View style={styles.container}>
        <View style={styles.iconCircle}>
            <Ionicons name="sparkles" size={27} color={COLORS.primary} />
        </View>

        <View style={styles.content}>
            <Text style={styles.title}>Let AI craft your perfect trip</Text>
            <Text style={styles.subtitle}>
            Personalized. Optimized. Unforgettable.
            </Text>
        </View>

        <View style={styles.robot}>
            <Ionicons name="chatbubble-ellipses" size={27} color={COLORS.primary} />
        </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.paleGreen,
        borderRadius: 22,
        padding: 17,
        flexDirection: "row",
        alignItems: "center",
        marginTop: 25,
        marginBottom: 15,
    },
    iconCircle: {
        width: 43,
        height: 43,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        alignItems: "center",
        justifyContent: "center",
    },
    content: {
        flex: 1,
        marginLeft: 12,
    },
    title: {
        fontSize: 13,
        fontWeight: "700",
        color: COLORS.heading,
    },
    subtitle: {
        fontSize: 10,
        color: COLORS.muted,
        marginTop: 5,
    },
    robot: {
        width: 42,
        height: 42,
        backgroundColor: COLORS.white,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
    },
});
