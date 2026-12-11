
import React from "react";
import {
    View,
    Text,
    ImageBackground,
    StyleSheet,
    Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";

export default function DestinationCard({ item }) {
    return (
        <Pressable style={styles.container}>
        <ImageBackground
            source={{ uri: item.image }}
            style={styles.image}
            imageStyle={styles.imageRadius}
        >
            <View style={styles.overlay}>
            <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.country}>{item.country}</Text>
            </View>

            <View style={styles.arrow}>
                <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
            </View>
            </View>
        </ImageBackground>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 148,
        height: 184,
        marginRight: 12,
        borderRadius: 19,
        overflow: "hidden",
    },
    image: {
        flex: 1,
        justifyContent: "flex-end",
    },
    imageRadius: {
        borderRadius: 19,
    },
    overlay: {
        backgroundColor: "rgba(0,0,0,0.30)",
        padding: 13,
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
    },
    name: {
        color: COLORS.white,
        fontSize: 17,
        fontWeight: "700",
    },
    country: {
        color: COLORS.white,
        fontSize: 11,
        marginTop: 3,
    },
    arrow: {
        width: 27,
        height: 27,
        borderRadius: 15,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },
});
