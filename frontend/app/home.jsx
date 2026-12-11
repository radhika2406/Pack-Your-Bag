
import React from "react";
import {
    View,
    Text,
    ScrollView,
    Image,
    StyleSheet,
    Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import COLORS from "../constants/colors";
import DESTINATIONS from "../constants/destinations";

import Header from "../components/dashboard/Header";
import SearchBar from "../components/dashboard/SearchBar";
import DestinationCard from "../components/dashboard/DestinationCard";
import QuickActions from "../components/dashboard/QuickActions";
import AssistantBanner from "../components/dashboard/AssistantBanner";

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <View style={styles.screen}>

            <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            >

            {/* HERO SECTION */}
            <View style={styles.heroSection}>

                {/* BACKGROUND IMAGE */}
                <Image
                source={{
                    uri: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
                }}
                style={styles.heroBackground}
                resizeMode="cover"
                />

                {/* LIGHT OVERLAY */}
                <View
                style={styles.heroOverlay}
                pointerEvents="none"
                />

                {/* HEADER: MENU + PROFILE */}
                <View style={styles.headerContainer}>
                <Header />
                </View>

                {/* WELCOME HEADING */}
                <View style={styles.welcome}>
                <Text style={styles.heading}>
                    Your Journey,
                </Text>

                <Text style={styles.greenHeading}>
                    Intelligently{"\n"}Planned.
                </Text>
                </View>

                {/* SEARCH BAR */}
                <View style={styles.searchContainer}>
                <SearchBar />
                </View>

            </View>

            {/* CONTENT BELOW HERO */}
            <View style={styles.mainContent}>

                {/* DESTINATIONS */}
                <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Inspiring Destinations
                </Text>

                <Pressable>
                    <Text style={styles.seeAll}>
                    See all
                    </Text>
                </Pressable>
                </View>

                <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.destinationList}
                >
                {DESTINATIONS.map((item) => (
                    <DestinationCard
                    key={item.id}
                    item={item}
                    />
                ))}
                </ScrollView>

                {/* QUICK ACTIONS */}
                <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Quick Actions
                </Text>
                </View>

                <QuickActions />

                {/* AI ASSISTANT */}
                <AssistantBanner />

            </View>

            </ScrollView>

            {/* BOTTOM NAVIGATION */}
            <View style={styles.bottomNav}>

            <Pressable style={styles.navItem}>
                <Ionicons
                name="home"
                size={22}
                color={COLORS.primary}
                />
                <Text style={styles.activeNavText}>
                Home
                </Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => router.push("/itinerary")}>
                <Ionicons
                name="calendar-outline"
                size={22}
                color={COLORS.muted}
                />
                <Text style={styles.navText}>
                Itinerary
                </Text>
            </Pressable>

            <Pressable
                style={styles.navItem}
                onPress={() => router.push("/bookings")}
                >
                <Ionicons
                name="bookmark-outline"
                size={22}
                color={COLORS.muted}
                />
                <Text style={styles.navText}>
                Bookings
                </Text>
            </Pressable>

            <Pressable style={styles.navItem}>
                <Ionicons
                name="person-outline"
                size={22}
                color={COLORS.muted}
                />
                <Text style={styles.navText}>
                Profile
                </Text>
            </Pressable>

            </View>

        </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    screen: {
        flex: 1,
    },

    scrollContent: {
        paddingBottom: 20,
    },

    // HERO SECTION
    heroSection: {
        height: 390,
        marginBottom: 10,
        position: "relative",
        backgroundColor: "#EAF0E8",
    },

    heroBackground: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        opacity: 0.7,
    },

    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(246, 248, 243, 0.42)",
        zIndex: 1,
    },

    // HEADER
    headerContainer: {
        position: "absolute",
        top: 10,
        left: 22,
        right: 22,
        zIndex: 5,
        elevation: 5,
    },

    // WELCOME TEXT
    welcome: {
        position: "relative",
        zIndex: 2,
        paddingHorizontal: 24,
        marginTop: 95,
    },

    heading: {
        fontSize: 36,
        fontFamily: "serif",
        fontWeight: "700",
        color: "#25352B",
        lineHeight: 44,
        textShadowColor: "rgba(255,255,255,0.35)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },

        greenHeading: {
        fontSize: 36,
        fontFamily: "serif",
        fontWeight: "700",
        color: "#305c40",
        lineHeight: 43,
        textShadowColor: "rgba(255,255,255,0.35)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },

    // SEARCH BAR
    searchContainer: {
        position: "absolute",
        left: 22,
        right: 22,
        bottom: 20,
        zIndex: 6,
        elevation: 6,
    },

    // MAIN CONTENT
    mainContent: {
        paddingHorizontal: 22,
    },

    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 15,
        marginBottom: 15,
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: COLORS.heading,
    },

    seeAll: {
        fontSize: 12,
        color: COLORS.primary,
    },

    destinationList: {
        marginRight: -22,
    },

    // BOTTOM NAVIGATION
    bottomNav: {
        height: 67,
        backgroundColor: COLORS.surface,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },

    navItem: {
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
    },

    navText: {
        fontSize: 10,
        color: COLORS.muted,
        marginTop: 4,
    },

    activeNavText: {
        fontSize: 10,
        color: COLORS.primary,
        fontWeight: "700",
        marginTop: 4,
    },

});
