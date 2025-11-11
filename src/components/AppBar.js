import { StyleSheet, Text, View } from "react-native"
import { AppColors } from "../styles/AppColors"

export const AppBar = ({
    text,
    renderLeading = <></>,
    renderActions = <></>,
}) => {
    return (
        <View style={styles.container}>
            {renderLeading}
            <Text
                numberOfLines={1}
                style={styles.text}
            >{text}</Text>
            {renderActions}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 55,
        backgroundColor: AppColors.white,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 13,
    },
    text: {
        color: AppColors.black,
        fontSize: 18,
        flex: 1,
        fontWeight: 'bold',
        marginHorizontal: 8
    }
})