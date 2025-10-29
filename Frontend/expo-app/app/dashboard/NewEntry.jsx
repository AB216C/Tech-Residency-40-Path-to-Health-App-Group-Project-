import {StyleSheet, View, TouchableOpacity } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { useUser } from '../../hooks/useUser';
import Spacer from '../../components/Spacer';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import { useRouter } from 'expo-router';

const NewEntry = () => {
    const {user} = useUser();
    const router = useRouter();

    const onPressSpeak = () => {
        router.navigate('/dashboard/input/VoiceInput');
    }

    const onPressText = () => {
        router.navigate('/dashboard/input/TextInput');
    }

    return (
        <ThemedView style={styles.buttonContainer} safe="true">
            <ThemedText title='true' style={{textAlign: 'center'}}>Welcome {user.nickname}!</ThemedText>
            <Spacer height="40"/>
            
            <TouchableOpacity onPress={onPressSpeak}>
                <View style={styles.semiCircleTop}>
                    <FontAwesome name="microphone" size={50} color="black" />
                    <ThemedText style={styles.buttonText}>Speak</ThemedText>
                </View>
            </TouchableOpacity>

            <Spacer height="10"/>

            <TouchableOpacity onPress={onPressText}>
                <View style={styles.semiCircleBottom}>
                    <FontAwesome6 name="keyboard" size={50} color="black" />
                    <ThemedText style={styles.buttonText}>Text</ThemedText>
                </View>
            </TouchableOpacity>
        </ThemedView>
    );
}

export default NewEntry;

const styles = StyleSheet.create({
    buttonContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    circleButtons: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    semiCircleTop: {
        width: 300, 
        height: 150, 
        backgroundColor: '#fff050ff',
        borderTopLeftRadius: 150, 
        borderTopRightRadius: 150, 
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: "#a6a6a6ff",
        shadowColor: "#000000ff",
        shadowOpacity: 0.5,
        shadowRadius: 3,
        shadowOffset: {width: 0, height: 1},
        elevation: 5,
    },
    semiCircleBottom: {
        width: 300,
        height: 150,
        backgroundColor: "#fff050ff",
        borderBottomLeftRadius: 150,
        borderBottomRightRadius: 150,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: "#a6a6a6ff",
        shadowColor: "#000000ff",
        shadowOpacity: 0.5,
        shadowRadius: 3,
        shadowOffset: {width: 0, height: 1},
        elevation: 5
    },
    buttonText: {
        color: 'black',
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: "center",
    }
});