import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    conteiner:{
        flex:1,
        backgroundColor:'#f0f0f7',
    },
    teacherList:{
        marginTop:-40,
    },
    seachForm:{
        marginBottom:24
    },
    label:{
        color:'#d4c2ff',
        fontFamily:'Poppins_400Regular',
    },
    input:{
        height:54,
        backgroundColor:'#fff',
        borderRadius:8,
        justifyContent:'center',
        paddingHorizontal:16,
        marginTop:4,
        marginBottom:16
    },
    inputBlock:{
        width:'48%'
    },
    inputGroup:{
        flexDirection:'row',
        justifyContent:'space-between'
    },

    borderlessButtonStyle:{
        width:50,
        height:50,
        justifyContent:'center',
        alignItems:'center'
    },
    textSubmitButton:{
        color:'#fff',
        fontFamily:'Archivo_700Bold',
        fontSize:16
    },
    submitButton:{
        backgroundColor:'#04d361',
        flexDirection:'row',
        height:56,
        borderRadius:8,
        justifyContent:'center',
        alignItems:'center',
    },
    conteinervoid:{
        flex:1,
        alignItems:'center'
    },
    textvoid:{
        color:'#d4c2ff',
        fontSize:20,
        fontFamily:'Archivo_700Bold',
    }
})

export default styles;