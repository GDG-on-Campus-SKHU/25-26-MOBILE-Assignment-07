import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Checkbox from './Checkbox';
import { MaterialIcons } from '@expo/vector-icons';

const TodoItem = ({ item }) => {
    console.log(`렌더링: ${item.title}`);

    return (
        <View style={styles.itemContainer}>
            <Checkbox /> 
            <Text style={styles.itemTitle}>{item.title}</Text>
            <View style={styles.icon}>
                <MaterialIcons name="delete" size={30}/>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemTitle: {
        marginLeft: 10,
        fontSize: 16,
    },
    icon: {
        marginLeft: 'auto'
    }
});


export default React.memo(TodoItem);