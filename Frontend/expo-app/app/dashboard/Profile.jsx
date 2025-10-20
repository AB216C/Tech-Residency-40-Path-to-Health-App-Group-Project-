import { useUser } from '../../hooks/useUser';
import { Image, Text, Button, View, StyleSheet } from 'react-native';

const Profile = () => {
    const { user, logout, loading } = useUser();

    return (
        <View style={styles.fullScreenContainer}>
            <Image source={user.picture}></Image>
            <Text>Name: {user.name}</Text>
            <Text>Nickname: {user.nickname}</Text>
            <Text>Email: {user.email}</Text>
            <Button 
                title="Logout"
                onPress={logout}
            />
            {loading ? <ActivityIndicator size="large" /> : null}
        </View>
    )
}

export default Profile;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
})