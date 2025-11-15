import Constants from 'expo-constants';
import { useUser } from '../hooks/useUser';

const EXPO_PUBLIC_API_URL = Constants.expoConfig.extra.apiUrl;

export default async function getUser () {
    const {user} = useUser();

    try {
        const res = await fetch(`${EXPO_PUBLIC_API_URL}/v1/users/${user.sub}`);

        if (!res.ok) {
            throw new Error("Error fetching user data.");
        }

        const data = await res.json();

        return data;

    } catch (error) {
        console.error("Error: ", error);
        return;
    }
}