import { FlatList, Image, Pressable, SafeAreaView, StyleSheet, View } from "react-native"
import { AppStyles } from "../styles/AppStyles"
import { useNavigation } from "@react-navigation/native"
import { useRef, useState } from "react"
import { AppBar } from "../components/AppBar"
import FAIocn from 'react-native-vector-icons/FontAwesome'
import { AppColors } from "../styles/AppColors"
import DrawerModal from "../navigation/DrawerModal"
import ReelView from "../components/ReelView"

const Home = () => {

    const navigation = useNavigation()
    const listRef = useRef()
    const reelViewRef = useRef()
    const data = [
        {
            id: 1,
            data: [
                {
                    url: 'https://videos.pexels.com/video-files/856309/856309-hd_1920_1080_30fps.mp4',
                    type: 'vdo'
                },
                {
                    url: 'https://5.imimg.com/data5/SELLER/Default/2024/5/418603224/TO/EQ/NW/99339507/home-appliances.jpeg',
                    type: 'img'
                },
                {
                    url: 'https://3.imimg.com/data3/TB/KQ/MY-238885/videocon-ha.jpg',
                    type: 'img'
                },
                {
                    url: 'https://videos.pexels.com/video-files/856142/856142-hd_1920_1080_30fps.mp4',
                    type: 'vdo'
                },
            ]
        },
        {
            id: 2,
            data: [
                {
                    url: 'https://videos.pexels.com/video-files/3946068/3946068-uhd_2732_1440_25fps.mp4',
                    type: 'vdo'
                },
                {
                    url: 'https://5.imimg.com/data5/NK/QD/MY-7688301/combo-offer-for-house-hold-items-500x500.jpg',
                    type: 'img'
                },
                {
                    url: 'https://videos.pexels.com/video-files/5977122/5977122-uhd_2560_1440_25fps.mp4',
                    type: 'vdo'
                },
            ]
        },
        {
            id: 3,
            data: [
                {
                    url: 'https://videos.pexels.com/video-files/856528/856528-uhd_1440_1440_24fps.mp4',
                    type: 'vdo'
                },
                {
                    url: 'https://i.ytimg.com/vi/2X94AnFRemc/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgTyhMMA8=&rs=AOn4CLAzcYRlBw2-QVb5G3ZRvBlf3wr4_w',
                    type: 'img'
                },
                {
                    url: 'https://videos.pexels.com/video-files/3444429/3444429-hd_1920_1080_30fps.mp4',
                    type: 'vdo'
                },
                {
                    url: 'https://videos.pexels.com/video-files/4665252/4665252-hd_1920_1080_30fps.mp4',
                    type: 'vdo'
                },
            ]
        }
    ]

    var [visibleIndex, setVisibleIndex] = useState(0);
    var [showDrawer, setShowDrawer] = useState(false)

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setVisibleIndex(viewableItems[0].index);
        }
    });

    const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 80 });

    const swipeHandler = (direction) => {
        if (direction === 'top') {
            if (visibleIndex < data.length - 1) {
                listRef.current.scrollToIndex({ index: visibleIndex + 1 });
            }
        } else {
            if (visibleIndex > 0) {
                listRef.current.scrollToIndex({ index: visibleIndex - 1 });
            }
        }
    }

    return (
        <SafeAreaView style={AppStyles.container}>
            <DrawerModal
                show={showDrawer}
                close={() => {
                    reelViewRef.current.playVideo()
                    setShowDrawer(false)
                }}
            />
            <FlatList
                data={data}
                key={1}
                ref={listRef}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => <ReelView
                    item={item}
                    index={index}
                    isView={visibleIndex === index}
                    swipeVerticle={(e) => swipeHandler(e)}
                    ref={reelViewRef}
                />}
                pagingEnabled
                scrollEnabled={false}
                decelerationRate={'fast'}
                overScrollMode='never'
                snapToAlignment='start'
                onViewableItemsChanged={onViewableItemsChanged.current}
                viewabilityConfig={viewConfigRef.current}
            />
            <View style={styles.appBarView}>
                <AppBar
                    text="Home"
                    renderLeading={
                        <Pressable onPress={() => {
                            reelViewRef.current.pauseVideo()
                            setShowDrawer(true)
                        }}>
                            <FAIocn name="bars" color={AppColors.black} size={22} />
                        </Pressable>
                    }
                    renderActions={
                        <FAIocn name="search" color={AppColors.black} size={22} />
                    }
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    body: {
        padding: 14
    },
    appBarView: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    }
})

export default Home