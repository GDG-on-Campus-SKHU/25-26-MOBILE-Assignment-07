import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Checkbox from '../components/Checkbox';
import Button from '../components/Button';
import TodoItem from '../components/TodoItem';
import TodoList from '../components/TodoList';


const DATA = [
    {id: '1', title: '과제 1'}
]

function ListScreen({navigation}) {
    useEffect(() => {
        navigation.setOptions({
            headerTintColor:'red',
            headerBackTitle: '뒤로!',
        })
    })

    const [todo, setTodo] = useState(DATA);

    return(
        <View style = {styles.container}>
            <TodoList data={todo}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default ListScreen;