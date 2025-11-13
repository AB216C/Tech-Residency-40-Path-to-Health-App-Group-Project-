import { useEffect, useState, useCallback } from "react";
import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import { StyleSheet, View, Text } from "react-native";
import JournalEntries from "../../components/JournalEntries";
import Spacer from "../../components/Spacer";
import { useFocusEffect } from '@react-navigation/native';
import Constants from 'expo-constants';

const EXPO_PUBLIC_API_URL = Constants.expoConfig.extra.apiUrl;

const Journal = () => {
    const [entries, setEntries] = useState([]);

    const fetchEntries = async () => {
        const response = await fetch(`${EXPO_PUBLIC_API_URL}/v1/entries`, { method: 'GET' })

        if (!response.ok) {
            throw new Error("Error fetching entries");
        }

        const entryList = await response.json();
        setEntries(entryList);
    }

    useEffect(() => {
        fetchEntries();
    }, [])

    useFocusEffect(
        useCallback(() => {
            fetchEntries();
        }, [])
    );

    const groupByDate = (entries) => {
        const groups = {};
        entries.forEach((entry) => {
            const date = new Date(entry.captured_at + "Z");
            const entryDate = date.toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            });
            if (!groups[entryDate]) groups[entryDate] = [];
            groups[entryDate].push(entry);
        });

        return groups;
    };

    const groupedEntries = groupByDate(entries);
    const dates = Object.keys(groupedEntries);
    const sortedDates = dates.reverse();

    return (
        <ThemedView safe='true' style={styles.fullScreenContainer}>
            <ThemedText title='true'>Journal</ThemedText>

            <Spacer />

            {entries && entries.length > 0 ? 
                <View style={styles.container}>
                    {sortedDates.map((date) => (
                        <View key={date}>
                            <JournalEntries  date={date} entries={groupedEntries[date]} />
                        </View>
                        
                    ))}
                </View>
                : <View style={[styles.container, {alignItems: 'center'}]}>
                    <Text>No Entries Found.</Text>
                </View>
            }
        </ThemedView>
    )
}

export default Journal;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        alignItems: 'center'
    },
    container: {
        width: "90%",
    }
})