import {createContext, useState, useEffect} from 'react';
import { makeRedirectUri, useAuthRequest, useAutoDiscovery, exchangeCodeAsync } from 'expo-auth-session';
import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

export const UserContext = createContext();

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);
    const [tokenUsed, setTokenUsed] = useState(false);
    const [loading, setLoading] = useState(false);

    const isWeb = Platform.OS === 'web';

    // Edit these variables and the callback URIs in Auth0 when we have the Auth0 setup.
    // These use a test app on Auth0
    const clientId = 'TYFLxLNDGIo7NpgCeU4MxPV6YUfN0G6j';
    const domain = 'https://dev-2c30io1f7cuibwi7.us.auth0.com'
    const returnTo = encodeURIComponent("exp://u6ouo74-anonymous-19000.exp.direct");
    const discovery = useAutoDiscovery(domain);
    const redirectUri = makeRedirectUri({
        scheme: 'com.elre.expoapp',
        useProxy: true,
        path: 'auth'
    });

    console.log(redirectUri)

    const [request, response, promptAsync] = useAuthRequest(
        {
            clientId: clientId,
            scopes: ['openid', 'profile', 'email'],
            redirectUri: redirectUri,
            responseType: "code",
            extraParams: {
                prompt: 'login' // force login after logout, logout link not logging user out of Auth0??
            }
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
        try {
            const accessToken = await SecureStore.getItemAsync("accessToken");
            const idToken = await SecureStore.getItemAsync("idToken")

            if (accessToken && idToken) {
                setUser(parseJwt(idToken));
            }
        } catch (error) {
            console.error("error: ", error)
            setUser(null);
        } finally {
            setAuthChecked(true);
        }
    }

    useEffect(() => {
        getInitialUser();
    }, [])

    // LOGIN
    const login = () => {
        setTokenUsed(false);
        promptAsync({ useProxy: true });
    }

    const getAccessToken = async (code) => {
        // try {
        //     console.log(code);
        //     const response = await fetch('http://localhost:5500/v1/healthz', { method: "GET"});
        //     console.log(response);
        //     const accessTokenRes = await fetch(`http://localhost:5500/v1/auth/token?code=${code}`, { method: 'GET'});
            
        //     if (accessTokenRes.ok) {
        //         const accessTokenJSON = await accessTokenRes.json();
        //         console.log(accessTokenRes);
        //         await SecureStore.setItemAsync("accessToken", accessTokenJSON.access_token);
        //         await SecureStore.setItemAsync("idToken", tokenResult.idToken);

        //         const parsedUser = parseJwt(tokenResult.idToken);
        //         setUser(parsedUser);
        //     }
            
        // } catch (error) {
        //     console.error("Token exhange failed: ", error);
        // }

        try {
            const response = await fetch('http://localhost:5500/v1/healthz', { method: "GET"});
            console.log(response);
            const tokenResult = await exchangeCodeAsync(
                {
                    clientId: clientId,
                    code,
                    scopes: ['openid', 'profile', 'email'],
                    redirectUri: redirectUri,
                    extraParams: { code_verifier: request.codeVerifier },
                },
                discovery
            )
            if (!isWeb) {
                await SecureStore.setItemAsync("accessToken", tokenResult.accessToken);
                await SecureStore.setItemAsync("idToken", tokenResult.idToken);
            }
            
            const parsedUser = parseJwt(tokenResult.idToken);
            setUser(parsedUser);
        } catch (error) {
            console.error("Token exhange failed: ", error)
        }
    }

    useEffect(() => {
        if (response?.type === 'success' && response.params?.code && !tokenUsed) {
            getAccessToken(response.params.code)
            setTokenUsed(true);
        } else if (response?.type === 'error') {
            console.error('auth error: ', response.params.error)
        }
    }, [response])


    // LOGOUT
    const logout = async () => {
        setLoading(true);
        try {
            // // How to logout of Auth0? is it necessary...

            // const logoutUrl = `${domain}/v2/logout?client_id=${clientId}&returnTo=${returnTo}`;

            // const res = await WebBrowser.openBrowserAsync(logoutUrl);
            // console.log(res);
            // if(res.type !== "cancel") {
                
            // }

            if (!isWeb) {
                await SecureStore.deleteItemAsync("accessToken");
                await SecureStore.deleteItemAsync("idToken");
            }

            setUser(null);
            console.log("Successfully logged out!");
            setLoading(false);
        } catch (error) {
            console.error("Error logging out: ", error)
        }
    }

    // Delete Account
    const deleteUser = async () => {
        try {

        } catch (error) {

        } finally {
            await SecureStore.deleteItemAsync("accessToken");
            await SecureStore.deleteItemAsync("idToken");
            setUser(null);
            setLoading(false);
        }
    }

    console.log("external user: ", user);

    return (
        <UserContext.Provider value={{user, authChecked, login, logout, deleteUser, loading}}>
            {children}
        </UserContext.Provider>
    )
}