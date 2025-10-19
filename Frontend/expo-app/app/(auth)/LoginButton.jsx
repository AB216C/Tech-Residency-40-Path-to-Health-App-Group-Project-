import { Button, Text } from 'react-native';
import {useUser} from '../../hooks/useUser'

const LoginButton = () => {
    const {login, response, request, discovery} = useUser();

    return (
        <>
            <Button
                title="Sign in with Google"
                disabled={!request || !discovery}
                onPress={login}
            />
            {response?.type === 'success' && (
                <Text>Successfully logged in!</Text>
            )}
        </>
    )
}

export default LoginButton;