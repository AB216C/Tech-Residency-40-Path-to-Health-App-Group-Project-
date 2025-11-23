import { useUser } from '../hooks/useUser';
import api from '../utils/api';

export default async function getUser () {
    const {user} = useUser();

    try {
        const res = await api.get(`/v1/users/${user.sub}`);
        return res.data;

    } catch (error) {
        console.error("Error: ", error);
        return;
    }
}