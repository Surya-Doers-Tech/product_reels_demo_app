import { StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from "react-native"
import Micon from 'react-native-vector-icons/MaterialIcons'

export const ListTile = ({
    renderLeading = <></>,
    renderAction = <DefaultAction />,
    title = '',
    onTap = () => { }
}) => {
    return (
        <TouchableHighlight style={styles.container} onPress={onTap} underlayColor={'#ddd'}>
            <>
                {renderLeading}
                <Text style={styles.title}>{title}</Text>
                {renderAction}
            </>
        </TouchableHighlight>
    )
}

const DefaultAction = () => (
    <Micon name="arrow-right" color="#000" size={25} />
)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10
    },
    title: {
        flex: 1,
        color: '#000',
        fontSize: 16,
        marginHorizontal: 8
    }
})