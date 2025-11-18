import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';

function Checkbox() {

    const [isChecked, setIsChecked] = useState(false);

    const onPress = () => {
        setIsChecked(!isChecked);
    }

    return(
        <View style={styles.container}>
            <Pressable style={styles.sqaure} onPress={onPress}>
                {isChecked && <Text style={styles.check}>✓</Text>}
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    sqaure: {
        width: 24,
        height: 24,
        backgroundColor: 'white',
        borderWidth: 1,
        borderRadius: 3,
        alignItems: 'center',
        justifyContent: 'center '
    },
    check: {
        fontSize: 18,
        fontWeight: 'bold'
    }
})

export default Checkbox;