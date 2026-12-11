import React, { useState } from "react";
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

import COLORS from "../constants/colors";

const TRIP = {
    destination: "Bali",
    country: "Indonesia",
    dates: "12 – 17 January 2027",
    duration: "6 Days · 5 Nights",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000",
};

const DAYS = [
    { id: 1, date: "12", day: "MON" },
    { id: 2, date: "13", day: "TUE" },
    { id: 3, date: "14", day: "WED" },
    { id: 4, date: "15", day: "THU" },
    { id: 5, date: "16", day: "FRI" },
    { id: 6, date: "17", day: "SAT" },
];

const ACTIVITIES = [
    {
        id: "1",
        time: "09:00 AM",
        title: "Tegallalang Rice Terraces",
        category: "Sightseeing",
        duration: "2 hours",
        icon: "leaf-outline",
    },
    {
        id: "2",
        time: "12:30 PM",
        title: "Lunch at a local cafe",
        category: "Food & Dining",
        duration: "1 hour",
        icon: "restaurant-outline",
    },
    {
        id: "3",
        time: "02:30 PM",
        title: "Explore Ubud town",
        category: "Exploration",
        duration: "2 hours",
        icon: "compass-outline",
    },
];

export default function ItineraryScreen() {
    const [selectedDay, setSelectedDay] = useState(1);

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <View style={styles.screen}>
            <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            >
            {/* HEADER */}
            <View style={styles.header}>
                <View>
                <Text style={styles.heading}>My Itinerary</Text>
                <Text style={styles.subtitle}>
                    Your trips, beautifully organized.
                </Text>
                </View>

                <Pressable style={styles.iconButton}>
                <Ionicons
                    name="notifications-outline"
                    size={23}
                    color={COLORS.heading}
                />
                </Pressable>
            </View>

            {/* TRIP CARD */}
            <View style={styles.tripCard}>
                <Image source={{ uri: TRIP.image }} style={styles.tripImage} />

                <View style={styles.tripDetails}>
                <View style={styles.tripTitleRow}>
                    <View>
                    <Text style={styles.tripName}>
                        {TRIP.destination}, {TRIP.country}
                    </Text>
                    <Text style={styles.tripDates}>{TRIP.dates}</Text>
                    </View>

                    <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>Upcoming</Text>
                    </View>
                </View>

                <View style={styles.tripMeta}>
                    <Ionicons
                    name="calendar-outline"
                    size={15}
                    color={COLORS.primary}
                    />
                    <Text style={styles.metaText}>{TRIP.duration}</Text>
                </View>

                <Pressable style={styles.viewTripButton}>
                    <Text style={styles.viewTripText}>View trip details</Text>
                    <Ionicons
                    name="arrow-forward"
                    size={16}
                    color={COLORS.primary}
                    />
                </Pressable>
                </View>
            </View>

            {/* DAY SELECTOR */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Daily Schedule</Text>
                <Text style={styles.dayCount}>Day {selectedDay} of 6</Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.dayList}
            >
                {DAYS.map((day) => {
                const active = selectedDay === day.id;

                return (
                    <Pressable
                    key={day.id}
                    onPress={() => setSelectedDay(day.id)}
                    style={[styles.dayItem, active && styles.activeDayItem]}
                    >
                    <Text
                        style={[styles.dayDate, active && styles.activeDayText]}
                    >
                        {day.date}
                    </Text>

                    <Text
                        style={[styles.dayName, active && styles.activeDayText]}
                    >
                        {day.day}
                    </Text>
                    </Pressable>
                );
                })}
            </ScrollView>

            {/* ACTIVITIES */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Your Activities</Text>

                <Pressable>
                <Text style={styles.seeAll}>Edit day</Text>
                </Pressable>
            </View>

            {selectedDay === 1 ? (
                ACTIVITIES.map((activity, index) => (
                <View key={activity.id} style={styles.activityRow}>
                    <View style={styles.timeline}>
                    <View style={styles.timelineDot} />
                    {index !== ACTIVITIES.length - 1 && (
                        <View style={styles.timelineLine} />
                    )}
                    </View>

                    <View style={styles.activityCard}>
                    <View style={styles.activityIcon}>
                        <Ionicons
                        name={activity.icon}
                        size={22}
                        color={COLORS.primary}
                        />
                    </View>

                    <View style={styles.activityInfo}>
                        <Text style={styles.activityTime}>{activity.time}</Text>
                        <Text style={styles.activityTitle}>{activity.title}</Text>
                        <Text style={styles.activityMeta}>
                        {activity.category} · {activity.duration}
                        </Text>
                    </View>

                    <Ionicons
                        name="ellipsis-vertical"
                        size={19}
                        color={COLORS.muted}
                    />
                    </View>
                </View>
                ))
            ) : (
                <View style={styles.emptyDay}>
                <Ionicons
                    name="calendar-outline"
                    size={30}
                    color={COLORS.secondary}
                />
                <Text style={styles.emptyTitle}>
                    Day {selectedDay} is ready to plan
                </Text>
                <Text style={styles.emptySubtitle}>
                    Add activities to build your schedule.
                </Text>
                </View>
            )}

            {/* ADD ACTIVITY */}
            <Pressable style={styles.addButton}>
                <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
                <Text style={styles.addButtonText}>Add Activity</Text>
            </Pressable>

            {/* AI ASSISTANT */}
            <View style={styles.aiCard}>
                <View style={styles.aiIcon}>
                <Ionicons name="sparkles" size={23} color={COLORS.primary} />
                </View>

                <View style={styles.aiText}>
                <Text style={styles.aiTitle}>Smart Itinerary Assistant</Text>
                <Text style={styles.aiSubtitle}>
                    Optimize your day with AI-powered suggestions.
                </Text>
                </View>

                <Ionicons
                name="arrow-forward-circle"
                size={28}
                color={COLORS.primary}
                />
            </View>
            </ScrollView>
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
        paddingHorizontal: 22,
        paddingTop: 15,
        paddingBottom: 30,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },

    heading: {
        fontSize: 29,
        fontFamily: "serif",
        color: COLORS.heading,
        fontWeight: "700",
    },

    subtitle: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 5,
    },

    iconButton: {
        width: 43,
        height: 43,
        borderRadius: 22,
        backgroundColor: COLORS.surface,
        alignItems: "center",
        justifyContent: "center",
    },

    tripCard: {
        backgroundColor: COLORS.surface,
        borderRadius: 20,
        overflow: "hidden",
        marginBottom: 27,
    },

    tripImage: {
        width: "100%",
        height: 155,
    },

    tripDetails: {
        padding: 15,
    },

    tripTitleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },

    tripName: {
        fontSize: 19,
        fontWeight: "700",
        color: COLORS.heading,
    },

    tripDates: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 5,
    },

    statusBadge: {
        backgroundColor: COLORS.lightGreen,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
    },

    statusText: {
        fontSize: 10,
        color: COLORS.primaryDark,
        fontWeight: "600",
    },

    tripMeta: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        marginTop: 13,
    },

    metaText: {
        fontSize: 12,
        color: COLORS.text,
    },

    viewTripButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        marginTop: 14,
    },

    viewTripText: {
        color: COLORS.primary,
        fontSize: 13,
        fontWeight: "600",
    },

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.heading,
    },

    dayCount: {
        fontSize: 12,
        color: COLORS.primary,
        fontWeight: "600",
    },

    dayList: {
        gap: 11,
        paddingBottom: 22,
    },

    dayItem: {
        width: 55,
        height: 66,
        borderRadius: 15,
        backgroundColor: COLORS.surface,
        alignItems: "center",
        justifyContent: "center",
    },

    activeDayItem: {
        backgroundColor: COLORS.primary,
    },

    dayDate: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.heading,
    },

    dayName: {
        fontSize: 10,
        color: COLORS.muted,
        marginTop: 4,
    },

    activeDayText: {
        color: COLORS.white,
    },

    seeAll: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: "600",
    },

    activityRow: {
        flexDirection: "row",
        minHeight: 105,
    },

    timeline: {
        width: 22,
        alignItems: "center",
    },

    timelineDot: {
        width: 11,
        height: 11,
        borderRadius: 6,
        backgroundColor: COLORS.primary,
        marginTop: 17,
    },

    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: COLORS.lightGreen,
    },

    activityCard: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.surface,
        borderRadius: 15,
        padding: 12,
        marginBottom: 12,
        gap: 11,
    },

    activityIcon: {
        width: 43,
        height: 43,
        borderRadius: 13,
        backgroundColor: COLORS.paleGreen,
        alignItems: "center",
        justifyContent: "center",
    },

    activityInfo: {
        flex: 1,
    },

    activityTime: {
        fontSize: 10,
        color: COLORS.primary,
        fontWeight: "600",
        marginBottom: 4,
    },

    activityTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: COLORS.heading,
    },

    activityMeta: {
        fontSize: 10,
        color: COLORS.muted,
        marginTop: 5,
    },

    emptyDay: {
        backgroundColor: COLORS.surface,
        padding: 25,
        borderRadius: 16,
        alignItems: "center",
        gap: 9,
    },

    emptyTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.heading,
    },

    emptySubtitle: {
        fontSize: 11,
        color: COLORS.muted,
        textAlign: "center",
    },

    addButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 14,
        padding: 15,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 9,
        marginTop: 10,
    },

    addButtonText: {
        color: COLORS.white,
        fontWeight: "700",
        fontSize: 14,
    },

    aiCard: {
        backgroundColor: COLORS.lightGreen,
        borderRadius: 17,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginTop: 20,
    },

    aiIcon: {
        width: 43,
        height: 43,
        backgroundColor: COLORS.surface,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
    },

    aiText: {
        flex: 1,
    },

    aiTitle: {
        color: COLORS.heading,
        fontSize: 13,
        fontWeight: "700",
    },

    aiSubtitle: {
        color: COLORS.text,
        fontSize: 10,
        marginTop: 5,
        lineHeight: 15,
    },
});
