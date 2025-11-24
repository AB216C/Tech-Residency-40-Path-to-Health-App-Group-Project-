import { Text, Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";

const VoiceInput = () => {
    return (
        <View style={styles.fullScreenContainer}>
            <Pressable onPress={() => router.replace('/dashboard/NewEntry')}>
                <Text>Back</Text>
            </Pressable>
            <Text>Voice input page</Text>
        </View>
    )
}

export default VoiceInput;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: 'center'
    }
})