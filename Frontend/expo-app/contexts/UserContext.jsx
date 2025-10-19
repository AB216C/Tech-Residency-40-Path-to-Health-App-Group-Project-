import {createContext, useState, useEffect} from 'react';
import { makeRedirectUri, useAuthRequest, useAutoDiscovery, exchangeCodeAsync } from 'expo-auth-session';
import * as SecureStore from 'expo-secure-store';

export const UserContext = createContext();

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);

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

    const parseJwt = (token) => {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
            );
            return JSON.parse(jsonPayload);
        } catch (error) {
            console.error('Failed to parse ID token', error);
            return null;
        }
    };

    // Check initial login status
    const getInitialUser = async () => {
        // try {
        //     const accessToken = await SecureStore.getItemAsync("accessToken");
        //     const idToken = await SecureStore.getItemAsync("idToken")

        //     if (accessToken && idToken) {
        //         setUser(parseJwt(idToken));
        //     }
        // } catch (error) {
        //     setUser(null);
        // } finally {
        //     setAuthChecked(true);
        // }
    }

    useEffect(() => {
        getInitialUser();
    }, [])

    // LOGIN
    const login = () => {
        promptAsync({ useProxy: true });
    }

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

                console.log("Successfully logged in: before secure store ", tokenResult);
                await SecureStore.setItemAsync("authToken", tokenResult.accessToken);
                await SecureStore.setItemAsync("idToken", tokenResult.idToken);

                setUser(parseJwt(tokenResult.idToken));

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


    console.log(user);

    return (
        <UserContext.Provider value={{user, authChecked, login, response, request, discovery}}>
            {children}
        </UserContext.Provider>
    )
}