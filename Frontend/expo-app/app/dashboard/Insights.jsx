import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import { StyleSheet } from 'react-native';

const Insights = () => {
    return (
        <ThemedView safe='true' style={styles.fullScreenContainer}>
            <ThemedText title='true'>Insights</ThemedText>
        </ThemedView>
    )
}

export default Insights;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        alignItems: 'center',
    }
})