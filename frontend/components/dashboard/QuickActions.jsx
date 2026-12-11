
import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";

const ACTIONS = [
    { icon: "sparkles-outline", label: "AI Itinerary" },
    { icon: "navigate-outline", label: "Smart Route" },
    { icon: "wallet-outline", label: "Budget Plan" },
    { icon: "map-outline", label: "Travel Guide" },
];

export default function QuickActions() {
    return (
        <View style={styles.container}>
        {ACTIONS.map((action) => (
            <Pressable key={action.label} style={styles.action}>
            <View style={styles.iconBox}>
                <Ionicons
                name={action.icon}
                size={25}
                color={COLORS.primary}
                />
            </View>
            <Text style={styles.label}>{action.label}</Text>
            </Pressable>
        ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 17,
    },
    action: {
        alignItems: "center",
        width: "23%",
    },
    iconBox: {
        width: 61,
        height: 61,
        backgroundColor: COLORS.surface,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 6,
    },
    label: {
        fontSize: 11,
        color: COLORS.text,
        marginTop: 9,
        textAlign: "center",
    },
});
