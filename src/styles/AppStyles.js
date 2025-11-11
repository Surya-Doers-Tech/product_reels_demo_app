import { StyleSheet } from "react-native";
import { AppColors } from "./AppColors";

export const AppStyles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:AppColors.white
    },
    rowCenter:{
        flexDirection:'row',
        alignItems:'center'
    }
})