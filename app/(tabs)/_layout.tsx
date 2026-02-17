import React from 'react'
import {Tabs} from "expo-router";
import {Text, ImageBackground, Image, View} from "react-native";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";


const TabIcon = ({focused, icon, title}: any) => {
    if (focused) {
        return (
            <ImageBackground
                source={images.highlight}
                className="flex-1 justify-center items-center w-full h-full rounded-full overflow-hidden flex-row gap-2"
                resizeMode="stretch"
            >
                <Image
                    source={icon}
                    tintColor="#151312"
                    className="size-5"
                    resizeMode="contain"
                />
                <Text className="text-secondary text-base font-semibold">
                    {title}
                </Text>
            </ImageBackground>
        );
    }
    else {
        return (
            <View className="justify-center items-center h-full">
                <Image
                    source={icon}
                    tintColor="#a8b5db"
                    className="size-5"
                    resizeMode="contain"
                />
            </View>
        )
    }
};

const _Layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: "#0f0D23",
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 64,
                    position: "absolute",
                    overflow: "hidden",
                    borderWidth: 0,
                    // borderColor: "#0f0D23",
                    paddingTop: 0,
                    paddingBottom: 0,
                },
                tabBarItemStyle: {
                    flex: 1,
                    paddingVertical: 0,
                    margin: 0,
                },
                tabBarIconStyle: {
                    marginVertical: 0,
                    height: '100%',
                    width: '100%',
                }
            }}
        >
            <Tabs.Screen
                name={"index"}
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.home}
                            title="Home"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name={"search"}
                options={{
                    title: "Search",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.search}
                            title="Search"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name={"saved"}
                options={{
                    title: "Saved",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.save}
                            title="Saved"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name={"profile"}
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.person}
                            title="Profile"
                        />
                    )
                }}
            />
        </Tabs>
    )
}
export default _Layout
