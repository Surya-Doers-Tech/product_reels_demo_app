import { StyleSheet, TextInput, View } from "react-native"
import { AppColors } from "../styles/AppColors"

export const TextField = ({
    hintText,
    renderLead = <></>,
    renderEnd = <></>,
    value,
    onChangeText = (val) => { },
    keyboard = 'default',
    maxLength,
    centered = false
}) => {
    return (
        <View style={styles.inputBox}>
            {renderLead}
            <TextInput
                placeholder={hintText}
                placeholderTextColor={AppColors.darkGrey}
                keyboardType={keyboard}
                style={styles.input}
                maxLength={maxLength}
                textAlign={centered ? 'center' : 'left'}
                cursorColor={centered && 'transparent'}
            />
            {renderEnd}
        </View>
    )
}

const styles = StyleSheet.create({
    inputBox: {
        borderWidth: 1,
        borderColor: AppColors.darkGreyBorder,
        borderRadius: 4,
        backgroundColor: AppColors.lightGrey,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        height: 50
    },
    input: {
        flex: 1,
        color: AppColors.black,
        marginHorizontal: 8,
    }
})