import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import { StyleSheet } from "react-native";

const Journal = () => {
    return (
        <ThemedView safe='true' style={styles.fullScreenContainer}>
            <ThemedText title='true'>Journal</ThemedText>
        </ThemedView>
    )
}

export default Journal;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        alignItems: 'center'
    }
})