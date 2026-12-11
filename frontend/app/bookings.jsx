
import React, { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
    SafeAreaView,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../constants/colors";

const FILTERS = [
    "All",
    "Hotels",
    "Flights",
    "Trains",
    "Buses",
    "Activities",
];

const BOOKINGS = [
    {
        id: "1",
        type: "Hotels",
        title: "The Bali Resort",
        subtitle: "Ubud, Bali",
        date: "12 Jan – 15 Jan 2027",
        price: "₹12,500",
        status: "Confirmed",
        icon: "bed-outline",
        reference: "HTL-BALI-2027",
    },
    {
        id: "2",
        type: "Flights",
        title: "IndiGo Airlines",
        subtitle: "Delhi → Bali",
        date: "12 Jan 2027 · 06:30 AM",
        price: "₹18,000",
        status: "Confirmed",
        icon: "airplane-outline",
        reference: "FL-IND-2027",
    },
    {
        id: "3",
        type: "Activities",
        title: "Mount Batur Sunrise Trek",
        subtitle: "Bali, Indonesia",
        date: "14 Jan 2027 · 04:00 AM",
        price: "₹2,500",
        status: "Pending",
        icon: "walk-outline",
        reference: "ACT-BATUR-01",
    },
];

export default function BookingsScreen() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredBookings =
        activeFilter === "All"
        ? BOOKINGS
        : BOOKINGS.filter((booking) => booking.type === activeFilter);

    const openBooking = (booking) => {
        Alert.alert(
        booking.title,
        `Location: ${booking.subtitle}\nDate: ${booking.date}\nPrice: ${booking.price}\nReference: ${booking.reference}\nStatus: ${booking.status}`
        );
    };

    const addBooking = () => {
        Alert.alert(
        "Add a Booking",
        "We'll build the booking form next, where you can save your reservation details."
        );
    };

    return (
        <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
            <View>
                <Text style={styles.eyebrow}>YOUR TRAVEL ORGANIZER</Text>
                <Text style={styles.heading}>My Bookings</Text>
                <Text style={styles.subtitle}>
                All your reservations, in one place.
                </Text>
            </View>

            <View style={styles.headerIcon}>
                <Ionicons
                name="ticket-outline"
                size={25}
                color={COLORS.primary}
                />
            </View>
            </View>

            <View style={styles.summaryCard}>
            <View>
                <Text style={styles.summaryLabel}>TOTAL RESERVATIONS</Text>
                <Text style={styles.summaryNumber}>{BOOKINGS.length}</Text>
                <Text style={styles.summaryCaption}>
                Across your upcoming trip
                </Text>
            </View>

            <View style={styles.summaryIcon}>
                <Ionicons
                name="briefcase-outline"
                size={35}
                color={COLORS.primary}
                />
            </View>
            </View>

            <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Reservations</Text>
            <Text style={styles.bookingCount}>
                {filteredBookings.length} found
            </Text>
            </View>

            <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
            >
            {FILTERS.map((filter) => {
                const selected = activeFilter === filter;

                return (
                <Pressable
                    key={filter}
                    onPress={() => setActiveFilter(filter)}
                    style={[
                    styles.filterButton,
                    selected && styles.activeFilter,
                    ]}
                >
                    <Text
                    style={[
                        styles.filterText,
                        selected && styles.activeFilterText,
                    ]}
                    >
                    {filter}
                    </Text>
                </Pressable>
                );
            })}
            </ScrollView>

            {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
                <Pressable
                key={booking.id}
                style={styles.bookingCard}
                onPress={() => openBooking(booking)}
                >
                <View style={styles.bookingTop}>
                    <View style={styles.bookingIcon}>
                    <Ionicons
                        name={booking.icon}
                        size={25}
                        color={COLORS.primary}
                    />
                    </View>

                    <View style={styles.bookingInfo}>
                    <Text style={styles.bookingTitle}>
                        {booking.title}
                    </Text>
                    <Text style={styles.bookingSubtitle}>
                        {booking.subtitle}
                    </Text>
                    </View>

                    <View
                    style={[
                        styles.statusBadge,
                        booking.status === "Confirmed"
                        ? styles.confirmedBadge
                        : styles.pendingBadge,
                    ]}
                    >
                    <Text
                        style={[
                        styles.statusText,
                        booking.status === "Confirmed"
                            ? styles.confirmedText
                            : styles.pendingText,
                        ]}
                    >
                        {booking.status}
                    </Text>
                    </View>
                </View>

                <View style={styles.cardDivider} />

                <View style={styles.bookingBottom}>
                    <View>
                    <View style={styles.detailRow}>
                        <Ionicons
                        name="calendar-outline"
                        size={15}
                        color={COLORS.muted}
                        />
                        <Text style={styles.detailText}>{booking.date}</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Ionicons
                        name="pricetag-outline"
                        size={15}
                        color={COLORS.muted}
                        />
                        <Text style={styles.detailText}>{booking.price}</Text>
                    </View>
                    </View>

                    <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={COLORS.muted}
                    />
                </View>
                </Pressable>
            ))
            ) : (
            <View style={styles.emptyState}>
                <Ionicons
                name="calendar-clear-outline"
                size={38}
                color={COLORS.secondary}
                />
                <Text style={styles.emptyTitle}>No bookings found</Text>
                <Text style={styles.emptyText}>
                Your {activeFilter.toLowerCase()} reservations will appear here.
                </Text>
            </View>
            )}

            <Pressable style={styles.addButton} onPress={addBooking}>
            <Ionicons name="add" size={22} color={COLORS.white} />
            <Text style={styles.addButtonText}>Add a Booking</Text>
            </Pressable>

            <View style={styles.noteCard}>
            <Ionicons
                name="information-circle-outline"
                size={20}
                color={COLORS.primary}
            />
            <Text style={styles.noteText}>
                Pack Your Bags helps you organize reservations made through
                external booking platforms. You can save and manage their details
                here.
            </Text>
            </View>
        </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingHorizontal: 22,
        paddingTop: 25,
        paddingBottom: 22,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    eyebrow: {
        fontSize: 10,
        letterSpacing: 2,
        color: COLORS.secondary,
        fontWeight: "700",
        marginBottom: 7,
    },
    heading: {
        fontSize: 32,
        fontFamily: "serif",
        fontWeight: "700",
        color: COLORS.heading,
    },
    subtitle: {
        color: COLORS.muted,
        fontSize: 13,
        marginTop: 6,
    },
    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: COLORS.lightGreen,
        justifyContent: "center",
        alignItems: "center",
    },
    summaryCard: {
        marginHorizontal: 22,
        padding: 22,
        borderRadius: 22,
        backgroundColor: COLORS.lightGreen,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    summaryLabel: {
        color: COLORS.primaryDark,
        fontSize: 10,
        letterSpacing: 1.5,
        fontWeight: "700",
    },
    summaryNumber: {
        fontSize: 36,
        fontWeight: "700",
        color: COLORS.heading,
        marginTop: 7,
    },
    summaryCaption: {
        fontSize: 12,
        color: COLORS.text,
        marginTop: 3,
    },
    summaryIcon: {
        width: 62,
        height: 62,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },
    sectionHeader: {
        marginHorizontal: 22,
        marginTop: 30,
        marginBottom: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: COLORS.heading,
        fontFamily: "serif",
    },
    bookingCount: {
        fontSize: 12,
        color: COLORS.muted,
    },
    filters: {
        paddingHorizontal: 22,
        gap: 9,
        paddingBottom: 17,
    },
    filterButton: {
        paddingHorizontal: 17,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    activeFilter: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterText: {
        fontSize: 12,
        color: COLORS.text,
        fontWeight: "600",
    },
    activeFilterText: {
        color: COLORS.white,
    },
    bookingCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: 22,
        marginBottom: 14,
        padding: 17,
        borderRadius: 19,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    bookingTop: {
        flexDirection: "row",
        alignItems: "center",
    },
    bookingIcon: {
        width: 47,
        height: 47,
        borderRadius: 15,
        backgroundColor: COLORS.paleGreen,
        justifyContent: "center",
        alignItems: "center",
    },
    bookingInfo: {
        flex: 1,
        marginLeft: 12,
    },
    bookingTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.heading,
    },
    bookingSubtitle: {
        fontSize: 11,
        color: COLORS.muted,
        marginTop: 5,
    },
    statusBadge: {
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 12,
    },
    confirmedBadge: {
        backgroundColor: "#E5F1E6",
    },
    pendingBadge: {
        backgroundColor: "#FFF1D9",
    },
    statusText: {
        fontSize: 9,
        fontWeight: "700",
    },
    confirmedText: {
        color: "#477B5A",
    },
    pendingText: {
        color: "#A87924",
    },
    cardDivider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 14,
    },
    bookingBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        marginBottom: 6,
    },
    detailText: {
        fontSize: 11,
        color: COLORS.text,
    },
    emptyState: {
        marginHorizontal: 22,
        padding: 35,
        alignItems: "center",
        backgroundColor: COLORS.white,
        borderRadius: 18,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.heading,
        marginTop: 12,
    },
    emptyText: {
        fontSize: 12,
        color: COLORS.muted,
        textAlign: "center",
        marginTop: 7,
    },
    addButton: {
        marginHorizontal: 22,
        marginTop: 10,
        padding: 16,
        borderRadius: 16,
        backgroundColor: COLORS.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    addButtonText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: "700",
    },
    noteCard: {
        marginHorizontal: 22,
        marginTop: 17,
        marginBottom: 30,
        padding: 15,
        borderRadius: 15,
        backgroundColor: COLORS.paleGreen,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    noteText: {
        flex: 1,
        fontSize: 11,
        lineHeight: 18,
        color: COLORS.text,
    },
});
