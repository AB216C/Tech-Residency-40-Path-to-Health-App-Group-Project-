import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: '#aaa',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,
    },
    selectorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
        zIndex: 10, // make sure it's on top
    },
    phoneFrame: {
        backgroundColor: '#fff',
        borderRadius: 40,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 20,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    statusBar: {
        width: '100%',
        height: 40,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomColor: '#ccc',
        borderBottomWidth: 1,
    },
    statusText: {
        fontSize: 16,
        fontWeight: '600',
    },
    scrollContent: {
        paddingVertical: 1,
        alignItems: 'center',
    },
    header: {
        fontSize: 30,
        marginVertical: 10,
    },
    subheader: {
        fontSize: 20,
        marginVertical:1,
    },
    homeIndicator: {
        width: 134,
        height: 5,
        backgroundColor: '#ccc',
        borderRadius: 2.5,
        marginVertical: 10,
    },
    fullScreenContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
