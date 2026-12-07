import React,{useEffect, useState}from 'react';
import { View ,ScrollView,Text,TextInput} from 'react-native';
import { BorderlessButton, RectButton } from 'react-native-gesture-handler';
import {Feather} from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import TeacherItem, { Teacher } from '../../components/TeacherItem';
import PageHeader from './../../components/PageHeader';
import api from '../../services/app';
import styles from './style'; 

const {
    conteiner,
    teacherList,
    seachForm,
    label,
    input,
    inputBlock,
    inputGroup,
    borderlessButtonStyle,
    textSubmitButton,
    submitButton,
    textvoid,
    conteinervoid
} = styles;

function TeacherList (){
    const [isFilterVisible,setIsFilterVisible] = useState(false);

    //<number[]> indicar que um array numerico
    const [favorites , setFevorites] = useState<number[]>([]);

    const [voidText , setVoidText] =   useState(true) 

    const [teachers,setTeachers] = useState([]);
    const [subject,setSubject] = useState('');
    const [week_day,setWeekDay] = useState('');
    const [time,setTime] = useState('');

    // useEffect(()=>{
    //     AsyncStorage.getItem('favorites').then(res =>{
    //         if(res){
    //             const favoriteTeacher = JSON.parse(res);
    //             const favoriteTeacherIds = favoriteTeacher.map((teacher:Teacher) =>{
    //                 return teacher.id;
    //             })
    //             setFevorites(favoriteTeacherIds)
    //         }
    //     })
    // },[])

    function loadfavorite(){
        AsyncStorage.getItem('favorites').then(res =>{
            if(res){
                const favoriteTeacher = JSON.parse(res);
                const favoriteTeacherIds = favoriteTeacher.map((teacher:Teacher) =>{
                    return teacher.id;
                })
                setFevorites(favoriteTeacherIds)
            }
        })
    }

    async function handleFilterSubmit(){
        loadfavorite()
        const res = await api.get('classes',{
            params:{
                subject,
                week_day,
                time
            }
        });

        if(res.data != []){
            setVoidText(false);
        }else {
            setVoidText(true);
        }
        
        setTeachers(res.data);
        setIsFilterVisible(false);
        
    }

    function formVisible(){
        setIsFilterVisible(!isFilterVisible)
    }

    return (
        <View  style={conteiner}>
            <PageHeader 
                textTitle='Proffys Disponiveis' 
                headerRight={
                (
                    <BorderlessButton 
                        onPress={formVisible}
                        style={borderlessButtonStyle}
                    >
                        <Feather name='filter'size={20} color='#fff'/>
                    </BorderlessButton>
                )
                }>

                { isFilterVisible && (
                
                    <View style={seachForm} >
                        <Text style={label} >Matéria</Text>
                        <TextInput
                            value={subject}
                            onChangeText={text=>setSubject(text)}
                            placeholderTextColor="#c1dccc"
                            style={input}
                            placeholder="Digite a sua materia"
                        />

                        <View style={inputGroup}>
                            <View style={inputBlock}>
                                <Text style={label} >Dia da Semana</Text>
                                <TextInput
                                    value={week_day}
                                    onChangeText={text=>setWeekDay(text)}
                                    placeholderTextColor="#c1dccc"
                                    style={input}
                                    placeholder="Qual o dia?"
                                />
                            </View>

                            <View style={inputBlock}>
                                <Text style={label} >Harario</Text>
                                <TextInput
                                    value={time}
                                    onChangeText={text=>setTime(text)}
                                    placeholderTextColor="#c1dccc"
                                    style={input}
                                    placeholder="Qual o horario?"
                                />
                            </View>
                        </View>

                    <RectButton 
                        onPress={handleFilterSubmit}
                        style={submitButton}
                    >

                        <Text style={textSubmitButton}>Filtrar</Text>

                    </RectButton>
                    </View>
                )}  

            </PageHeader>
               <ScrollView
                    style={teacherList}
                    contentContainerStyle=
                    {{
                        paddingHorizontal:16,
                        paddingBottom:16
                    }}
                >

                {
                   
                    teachers.map((teacher: Teacher) =>{
                        return(
                            <TeacherItem 
                                key={teacher.id} 
                                teacher={teacher}
                                favorited={favorites.includes(teacher.id)}
                            />
                        )
                    })
                }
                
            </ScrollView>

            {
                voidText && (
                    <View style={conteinervoid}>
                        <Text style={textvoid} >Nenhum Proff encontrado</Text>
                    </View>
                 )
            }
            
        </View>
    )
}

export default TeacherList;