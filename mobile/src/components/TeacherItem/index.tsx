import React, { useState } from 'react';
import { View ,Image ,Text, Linking} from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';

import heartOutlineIcon from '../../assets/images/icons/heart-outline.png'
import unfavoriteIcon from '../../assets/images/icons/unfavorite.png'
import whatsappIcon from '../../assets/images/icons/whatsapp.png'


import styles from './style';
import api from '../../services/app';

const {
    conteiner,
    profile,
    avatar,
    profileInfo,
    name,
    subject,
    bio,
    footer,
    price,
    priceValue,
    buttonContainer,
    favoritesButtom,
    contactButtom,
    contacButtomText,
    favoritedStyle
} = styles


export interface Teacher{
    id:number,
    avatar:string,
    bio:string,
    cost:number,
    name:string,
    subject:string,
    whatsapp:string
}

interface TeacherItemProps{
    teacher:Teacher
    favorited:boolean
}

const TeacherItem:React.FC<TeacherItemProps> = ({teacher,favorited}) => {

    const [isFavorite,setIsFavorite] = useState(favorited);

    async function handleToggleFavorite(){
        const favorites = await AsyncStorage.getItem('favorites');

        let favoriteArray = [];

        if (favorites) {
            favoriteArray = JSON.parse(favorites);
        }

        if (isFavorite) {
            const fovoriteIndex = favoriteArray.findIndex((teacherItem:Teacher)=>{
                return teacherItem.id === teacher.id
            });

            favoriteArray.splice(fovoriteIndex,1);
            setIsFavorite(false);
        } else {
            favoriteArray.push(teacher);
            setIsFavorite(true);
        }
        await AsyncStorage.setItem('favorites',JSON.stringify(favoriteArray))
    }


    function handleLinktoWhatsapp () {
        
        api.post('connections',{
            user_id:teacher.id
        })

        Linking.openURL(`whatsapp://send?phone=${teacher.whatsapp}`)
    }

    return (
        <View style={conteiner}>
            <View style={profile}>
                <Image 
                    style={avatar}
                    source={{uri:teacher.avatar}}
                />
                <View style={profileInfo}> 
                    <Text style={name}>{teacher.name} </Text>
                    <Text style={subject}>{teacher.subject}</Text>
                </View>
          </View>
          <Text style={bio} >
              {teacher.bio}
          </Text>

          <View style={footer} >
            <Text style={price} >
                Preço/Hora; {"   "}
                <Text style={priceValue}>R$ {teacher.cost}</Text>
            </Text>

            <View style={buttonContainer} >
                <RectButton
                    onPress={handleToggleFavorite}
                    style={[
                        favoritesButtom,
                        isFavorite ? favoritedStyle:{}
                    ]}
                >
                    {
                        isFavorite 
                        ? <Image  source={unfavoriteIcon}/>
                        : <Image  source={heartOutlineIcon}/>
                    }
                </RectButton>

                <RectButton 
                    style={contactButtom}
                    onPress={handleLinktoWhatsapp}
                >
                    <Image  source={whatsappIcon}/>
                    <Text style={contacButtomText} >
                        Entra em Contato
                    </Text>
                </RectButton>
            </View>
          
          </View>
        </View>
    );
}

export default TeacherItem;