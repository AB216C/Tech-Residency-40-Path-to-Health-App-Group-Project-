import { Button, Text } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri, useAuthRequest, useAutoDiscovery, exchangeCodeAsync } from 'expo-auth-session';
import {useEffect, useState} from 'react';

WebBrowser.maybeCompleteAuthSession();

const LoginPage = () => {
    const [authToken, setAuthToken] = useState('');
    const [idToken, setIdToken] = useState('');

    // Edit these variables and the callback URIs in Auth0 when we have the Auth0 setup.
    // These use a test app on Auth0
    const WEB_CLIENT_ID = 'TYFLxLNDGIo7NpgCeU4MxPV6YUfN0G6j';
    const discovery = useAutoDiscovery('https://dev-2c30io1f7cuibwi7.us.auth0.com');
    const redirectUri = makeRedirectUri({
        scheme: 'com.elre.expoapp',
        useProxy: true,
        path: 'auth'
    });

    const [request, response, promptAsync] = useAuthRequest(
        {
            clientId: WEB_CLIENT_ID,
            scopes: ['openid', 'profile', 'email'],
            redirectUri: redirectUri,
            responseType: "code", 
        },
        discovery
    )

    useEffect(() => {
        const getAccessToken = async (code) => {
            try {
                const tokenResult = await exchangeCodeAsync(
                    {
                        clientId: WEB_CLIENT_ID,
                        code,
                        scopes: ['openid', 'profile', 'email'],
                        redirectUri: redirectUri,
                        extraParams: { code_verifier: request.codeVerifier },
                    },
                    discovery
                )

                setAuthToken(tokenResult.accessToken);
                setIdToken(tokenResult.idToken);
                console.log("Successfully logged in: ", tokenResult);

            } catch (error) {
                console.error("Token exhange failed: ", error)
            }
        }

        if (response?.type === 'success' && response.params?.code) {
            console.log(response);
            getAccessToken(response.params.code)
        } else if (response?.type === 'error') {
            console.error('auth error: ', response.params.error)
        }
    }, [response])

    return (
        <>
            <Button
                title="Sign in with Google"
                disabled={!request || !discovery}
                onPress={() => {
                    promptAsync({ useProxy: true });
                }}
            />
            {response?.type === 'success' && (
                <Text>Successfully logged in!</Text>
            )}
        </>
    )
}

export default LoginPage;