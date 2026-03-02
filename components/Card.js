import { View, Text, StyleSheet } from "react-native"

export default function Card(){
    return(
        <View style={styles.card}>
            <Text style={{color: '#BF4646'}}>
                Convidado
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        width:80,
        height: 40,
        padding: 20, 
        margin: 10, 
        borderRadius: 5,
        borderColor: '#BF4646',
        borderWidth: 2,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
})