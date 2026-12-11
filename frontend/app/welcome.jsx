
import React, { useEffect } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    StatusBar,
} from "react-native";
import { router } from "expo-router";
import COLORS from "../constants/colors";

export default function WelcomeScreen() {
    useEffect(() => {
        const timer = setTimeout(() => {
        router.replace("/home");
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
        <StatusBar
            barStyle="dark-content"
            backgroundColor={COLORS.background}
        />

        <Image
            source={require("../assets/brand-logo.png")}
            style={styles.logo}
            resizeMode="contain"
        />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F6F8F3",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },
    logo: {
        width: "100%",
        height: 390,
    },
    tagline: {
        color: "#365F45",
        fontSize: 10,
        letterSpacing: 2,
        textAlign: "center",
        marginTop: 12,
    },
});
