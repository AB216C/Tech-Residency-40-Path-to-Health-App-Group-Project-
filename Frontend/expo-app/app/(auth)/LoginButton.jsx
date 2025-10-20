import { Button, StyleSheet, Text } from 'react-native';
import {useUser} from '../../hooks/useUser'
import { useNavigation } from 'expo-router'

const LoginButton = () => {
    const {login} = useUser();

    return (
        <>
            <Text style={styles.text}>Elre Project</Text>
            <Text style={styles.text}>Welcome to the Path to Health App!</Text>
            <Button
                title="Login"
                onPress={login}
            />
        </>
    )
}

export default LoginButton;

const styles = StyleSheet.create({
    scrollContent: {
        padding: 20,
        alignItems: 'center',
    },
    text: {
        fontSize: 20,
        marginVertical: 10,
    },
    fullScreenContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
})