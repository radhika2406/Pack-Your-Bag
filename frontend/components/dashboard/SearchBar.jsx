
import React from "react";
import {
    View,
    TextInput,
    StyleSheet,
    Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";

export default function SearchBar() {
    return (
        <View style={styles.container}>
        <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.heading}
        />

        <TextInput
            placeholder="Where do you want to go?"
            placeholderTextColor={COLORS.muted}
            style={styles.input}
        />

        <Pressable style={styles.micButton}>
            <Ionicons name="mic-outline" size={21} color="white" />
        </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.surface,
        borderRadius: 35,
        paddingLeft: 18,
        paddingRight: 5,
        height: 56,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    input: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: COLORS.heading,
    },
    micButton: {
        height: 46,
        width: 46,
        borderRadius: 25,
        backgroundColor: COLORS.primary,
        alignItems: "center",
        justifyContent: "center",
    },
});
