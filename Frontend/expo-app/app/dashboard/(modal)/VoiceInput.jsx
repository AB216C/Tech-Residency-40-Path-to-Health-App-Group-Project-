import { useState, useEffect } from "react";
import { View, Text, Pressable, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import ThemedText from "../../../components/ThemedText";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {
    useAudioRecorder,
    AudioModule,
    RecordingPresets,
    setAudioModeAsync,
    useAudioRecorderState,
    useAudioPlayer
} from 'expo-audio';
import * as FileSystem from 'expo-file-system';
import Spacer from "../../../components/Spacer";

const VoiceInputModal = () => {
    const router = useRouter();

    const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
    const recorderState = useAudioRecorderState(audioRecorder);
    const [recordingUri, setRecordingUri] = useState(null);
    const player = useAudioPlayer(recordingUri ? { uri: recordingUri } : null);
    const [playback, setPlayback] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [error, setError] = useState("");

    const startRecording = async () => {
        setError('');
        if (playback) {
            Alert.alert(
                "Re-record?",
                "This will delete your previous recording. Are you sure?",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Re-record",
                    style: "destructive",
                    onPress: async () => {
                        reset();
                        await audioRecorder.prepareToRecordAsync();
                        audioRecorder.record();
                    },
                },
            ])
        } else {
            await audioRecorder.prepareToRecordAsync();
            audioRecorder.record();
        }
    };

    const stopRecording = async () => {
        setError('');
        await audioRecorder.stop();
        const uri = audioRecorder.uri;
        setRecordingUri(uri);
        setPlayback(true);
    };

    const handleSubmit = async () => {   
        setError('');

        if (!recordingUri) {
            setError('No recording found');
            return;
        }
        try {
            const formData = new FormData();

            formData.append('file',{
                uri: recordingUri,
                name: 'recording.m4a',
                type: 'audio/m4a',
            })

            const transcribed = await fetch('http://10.0.2.2:5500/v1/whisper/transcribe', {
                method: 'POST',
                body: formData
            })

            if (!transcribed.ok) {
                throw new Error(`Upload failed with status ${transcribed.status}`);
            }

            const data = await transcribed.json();
            console.log('Upload successful:', data);

            closeModal();
        } catch (error) {
            console.error('Error uploading audio:', error);
        }
        
    };

    useEffect(() => {
        (async () => {
            const status = await AudioModule.requestRecordingPermissionsAsync();
            if (!status.granted) {
                Alert.alert('Permission to access microphone was denied');
            }

            setAudioModeAsync({
                playsInSilentMode: true,
                allowsRecording: true,
            });

            setPlayback(false);
        })();
    }, []);
    
    const closeModal = () => {
        reset();
        router.back();
    };

    const reset = () => {
        setPlayback(false);
        setRecordingUri(null);
        setError("");
    }

    return (
        <Pressable style={styles.overlayContainer} onPress={closeModal}>
        <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <Pressable onPress={closeModal} style={styles.closeButton}>
                <Text style={styles.closeText}>×</Text>
            </Pressable>

            <ThemedText style={styles.title}>How are you doing today?</ThemedText>
            <ThemedText style={styles.subtext}>Record how your are feeling (e.g. symptoms, diet, activities, timestamps, etc.) </ThemedText>
            <ThemedText style={[styles.subtext, {color: "#626262ff", fontSize: 12}]}>Medical terms not required. Your entry will be transcribed into medical terms for analysis upon submit.</ThemedText>

            <Spacer />

            <TouchableOpacity
                style={[styles.button, recorderState.isRecording && styles.recordingButton]}
                onPress={recorderState.isRecording ? stopRecording : startRecording}
            >
                <Text style={styles.buttonText}>
                {recorderState.isRecording ? <><FontAwesome name="microphone" size={60} color="black" />{'\n'}<Text style={{fontSize: 20}}>Recording...</Text></> : <><FontAwesome name="microphone" size={60} color="black" />{'\n'}<Text style={{fontSize: 20}}>Record</Text></>}
                </Text>
            </TouchableOpacity>

            <Spacer />

            {/* {Audio replay button} */}
            <View style={{flexDirection: 'row'}}>
                <TouchableOpacity
                    style={[ styles.replayButton, !playback && styles.noRecordingButton]}
                    onPress={player ? () => {
                        player.seekTo(0);
                        player.play();
                    } : () => {}}
                    disabled={!playback}
                >
                    <Text style={styles.buttonText}>{playback && <Text><FontAwesome6 name="play-circle" size={24} color="black" /> Play recording</Text>}</Text>
                </TouchableOpacity>
                
                {playback && <Pressable style={styles.trashButton} onPress={reset}><FontAwesome name="trash-o" size={24} color="black" /></Pressable>}
            </View>
            
            <Pressable style={styles.submitButton} onPress={handleSubmit}>
                <ThemedText style={styles.submitText}>Submit</ThemedText>
            </Pressable>

            {error && <Text style={{color: "red", alignSelf: "center"}}>{error}</Text>}

            <Pressable style={styles.textButton} onPress={()=>router.replace("dashboard/(modal)/TextInput")}>
                <ThemedText style={styles.textButtonText}><FontAwesome6 name="keyboard" size={20} color="black" /> Use text instead</ThemedText>
            </Pressable>

        </Pressable>
        </Pressable>
    );
    }

    export default VoiceInputModal;

    const styles = StyleSheet.create({
    overlayContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: "#fff",
        borderRadius: 20,
        width: "90%",
        padding: 20,
    },
    backText: { 
        fontSize: 22, 
        alignSelf: "flex-end" 
    },
    title: { 
        fontSize: 20, 
        marginBottom: 10, 
        fontWeight: 700 
    },
    subtext: {
        fontSize: 15,
        marginBottom: 10
    },
    closeButton: {
        alignSelf: "flex-end",
    },
    closeText: {
        fontSize: 26,
        color: "#999",
    },
    button: {
        backgroundColor: "#007AFF",
        paddingVertical: 14,
        alignItems: "center",
        alignSelf: "center",
        justifyContent: "center",
        width: 180, 
        height: 180, 
        backgroundColor: '#fff050ff',
        borderTopLeftRadius: 90, 
        borderTopRightRadius: 90,
        borderBottomLeftRadius: 90, 
        borderBottomRightRadius: 90,
        borderWidth: 3,
        borderColor: "#a6a6a6ff",
        shadowColor: "#000000ff",
        shadowOpacity: 0.5,
        shadowRadius: 3,
        shadowOffset: {width: 0, height: 1},
        elevation: 5
    },
    recordingButton: {
        backgroundColor: "#FF3B30",
    },
    buttonText: { 
        color: "#000000ff", 
        fontWeight: "800", 
        fontSize: 20,
        textAlign: "center"
    },
    playbackContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignContent: 'center',
        textAlign: 'center'
    },
    replayButton: {
        flex: 11,
        backgroundColor: '#eaeaeaff',
        borderWidth: 1,
        borderColor: "#a3a3a3ff",
        padding: 5,
        alignSelf: "center"
    },
    noRecordingButton: {
        backgroundColor: '#d0d0d0ff',
        borderWidth: 1,
        borderColor: "#a3a3a3ff",
        borderRadius: 10,
        paddingVertical: 10,
        display: "none"
    },
    trashButton: {
        flex: 1,
        alignSelf: 'center',
        padding: 5
    },
    textButton: {
        marginTop: 10,
        borderRadius: 10,
        paddingVertical: 6,
        alignItems: "center",
        alignSelf: "center",
    },
    textButtonText: {
        color: "black",
        fontWeight: "600",
        textAlign: "center",
        fontSize: 16,
        textDecorationLine: "underline"
    },
    submitButton: {
        backgroundColor: "#007AFF",
        marginTop: 20,
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: "center",
    },
    submitText: { 
        color: "#fff", 
        fontWeight: "600" 
    },
});