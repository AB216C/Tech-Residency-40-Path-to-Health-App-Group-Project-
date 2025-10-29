import { Text, Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";

const TextInput = () => {
    return (
        <View style={styles.fullScreenContainer}>
            <Pressable onPress={() => router.replace('/dashboard/NewEntry')}>
                <Text>Back</Text>
            </Pressable>
            <Text>Text input page</Text>
        </View>
    )
}

export default TextInput;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: 'center'
    }
})