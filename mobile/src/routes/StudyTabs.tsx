import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';//Icones
import TeacherList from '../pages/TeacherList';
import Favorites from '../pages/Favorites';

const {Navigator, Screen } = createBottomTabNavigator();

function StudyTabs(){
    return(
        <Navigator
        tabBarOptions={{
            style:{
                elevation:0,
                shadowOpacity:0,
                height:64
            },
            tabStyle:{
                flexDirection:'row',
                justifyContent:'center',
                alignItems:'center'
            },
            iconStyle:{
                flex:0,
                width:20,
                height:20
            },
            labelStyle:{

                fontFamily:'Archivo_700Bold',
                fontSize:13,
                marginLeft:16
            },
            inactiveBackgroundColor:'#fafafc',//fundo
            activeBackgroundColor:'#ebebf5',//fundo
            inactiveTintColor:'#c1bccc',// texto
            activeTintColor:'#32264d',//texto

        }}>
            <Screen 
                name='TeacherList' 
                component={TeacherList}
                options={{
                    tabBarLabel:"Proffys",
                    tabBarIcon:({color,size,focused}) => {    
                        return (
                            <Ionicons 
                                color={ focused?'#8257e5':color} 
                                size={size} 
                                name='ios-easel-outline'
                            />
                        );
                    }
                }}
            />
            <Screen 
                name='Favorites' 
                component={Favorites} 
                options={{
                    tabBarLabel:"Favorites",
                    tabBarIcon:({color,size,focused}) => {    
                        return (
                            <Ionicons 
                            color={ focused?'#8257e5':color} 
                            size={size} 
                            name='ios-heart-outline'/>
                        )
                    }
                }}
            />
        </Navigator>
    )
}

export default StudyTabs;
