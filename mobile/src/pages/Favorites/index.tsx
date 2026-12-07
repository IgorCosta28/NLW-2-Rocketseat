import React ,{ useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View,ScrollView } from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

import PageHeader from '../../components/PageHeader';
import TeacherItem, { Teacher } from '../../components/TeacherItem';
import styles from  './style';

const {conteiner,teacherList} = styles;

function Favorites (){
    const [favorites , setFevorites] = useState([]);

    function loadfavorite(){
        AsyncStorage.getItem('favorites').then(res =>{
            if(res){
                const favoriteTeacher = JSON.parse(res);
                setFevorites(favoriteTeacher)
            }
        })
    }

    useFocusEffect(()=>{
        loadfavorite();
    })

    return (
        <View  style={conteiner}>
            <PageHeader textTitle='Meus Proffys Favoritos' />
            <ScrollView
                    style={teacherList}
                    contentContainerStyle=
                    {{
                        paddingHorizontal:16,
                        paddingBottom:16
                    }}
                >

                {
                favorites.map((teacher:Teacher) =>{
                    return (
                        <TeacherItem
                            key={teacher.id}
                            teacher={teacher}
                            favorited
                        />
                    )
                }) 
                }

            </ScrollView>


        </View>
    )
}

export default Favorites;