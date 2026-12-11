
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import COLORS from "../constants/colors";

export default function RootLayout() {
    return (
        <>
        <StatusBar style="dark" backgroundColor={COLORS.background} />
        <Stack
            screenOptions={{
            headerShown: false,
            contentStyle: {
                backgroundColor: COLORS.background,
            },
            animation: "fade",
            }}
        />
        </>
    );
}
