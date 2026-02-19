import {Image, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import {Link} from "expo-router";
import {icons} from "@/constants/icons";

const MovieCard = ({id, poster_path, title, vote_average, release_date}: Movie) => {
    // let imageLocalLink: string = `/movies/${id}`;
    let imageUri: string = poster_path
        ? `https://image.tmdb.org/t/p/w500${poster_path}`
        : 'https://placehold.co/600*400/1a1a1a/ffffff.png';
    return (
        <Link href={`/movies/${id}`} asChild className="flex-1">
            <TouchableOpacity>
                <Image
                    source={{
                    uri: imageUri,

                    }}
                    className="h-52 rounded-xl"
                    resizeMode="cover"
                />
                <Text className="text-base font-bold text-white mt-1" numberOfLines={1}>{title}</Text>
                <View className="flex-row justify-between mt-1">
                    <View className="flex-row items-center justify-start gap-x-1">
                        <Image source={icons.star} className="size-4"/>
                        <Text className="text-sm text-light-300 font-medium">{(vote_average / 2).toFixed(1)}</Text>
                    </View>
                    <Text className="text-sm font-medium text-light-300">
                        {release_date?.split('-')[0]}
                    </Text>
                </View>

                {/*<View className="flex-row items-center justify-between">*/}
                {/*    <Text className="text-xs font-medium text-light-300 mt-1">*/}
                {/*        {release_date?.split('-')[0]}*/}
                {/*    </Text>*/}
                {/*    <Text className="text-xs text-light-300 font-medium text-light-300 mt-1 uppercase">*/}
                {/*        Movie*/}
                {/*    </Text>*/}
                {/*</View>*/}
            </TouchableOpacity>
        </Link>
    )
}
export default MovieCard
