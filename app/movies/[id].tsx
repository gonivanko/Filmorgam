import {FlatList, Image, ScrollView, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import {fetchMovie, getUri} from "@/services/api";
import {router, useLocalSearchParams} from "expo-router";
import useFetch from "@/services/useFetch";
import {icons} from "@/constants/icons";

interface MovieInfoProps {
    label: string;
    value?: string | number | null;
}

const MovieInfo = ({label, value}: MovieInfoProps) => (
    <View className="flex-1 flex-col items-start justify-center gap-2">
        <Text className="text-light-200 font-normal text-sm">
            {label}
        </Text>
        <Text className="text-white font-bold text-sm">{value || 'N/A'}</Text>
    </View>
)

const MovieDetails = () => {

    const {id} = useLocalSearchParams();

    // console.log("Id:", id);

    const {data: movie, loading} = useFetch(() => fetchMovie(id.toString()));

    function getMillions(numberValue: number | undefined, precision: number = 1): string {
        if (numberValue) {
            let millions = numberValue / 1_000_000
            return `$${millions.toFixed(precision)}M`;
        } else return "Unknown";
    }

    const productionCompanies = movie?.production_companies;
    if (productionCompanies) {
        console.log(productionCompanies[0].logo_path);
    }

    return (
        <View className="bg-primary flex-1">
            <ScrollView
                contentContainerStyle={{
                    paddingBottom: 20
                }}
                showsVerticalScrollIndicator={false}
            >
                <View>
                    <Image
                        source={{uri: getUri(movie?.poster_path)}}
                        className="w-full h-[550px]"
                        resizeMode="cover"
                    />
                </View>
                <View className="flex-col items-stretch mt-5 px-5 gap-5">
                    <View>
                        <Text className="text-white font-bold text-3xl">{movie?.title}</Text>
                        <View className="flex-row items-center gap-x-1 mt-2">
                            <Text className="text-light-200 text-sm">{movie?.release_date.split('-')[0]}</Text>
                            <Text className="text-light-200 text-sm">{movie?.runtime}m</Text>
                        </View>
                        <View className="flex-row items-center justify-between bg-dark-100 px-4 py-2 rounded-md gap-x-1 mt-2">
                            <View className="flex-row items-center gap-1">
                                <Image source={icons.star} className={"size-4"}/>
                                <Text
                                    className="text-white font-bold text-sm"
                                >{movie?.vote_average.toFixed(1) ?? 0} / 10</Text>
                            </View>
                            <Text className="text-light-200 text-sm">({movie?.vote_count} votes)</Text>
                        </View>
                    </View>
                    <MovieInfo label="Overview" value={movie?.overview}/>
                    <MovieInfo label="Genres" value={movie?.genres?.map(genre => genre.name).join(', ')}/>
                    <View className="flex-row">
                        <MovieInfo label="Budget" value={getMillions(movie?.budget)}/>
                        <MovieInfo label="Revenue" value={getMillions(movie?.revenue)}/>
                    </View>
                    <View className="gap-2">
                        <Text className="text-light-200 font-normal text-sm">Production Companies</Text>
                        <FlatList
                            data={productionCompanies}
                            contentContainerStyle={{
                                gap: 8,
                            }}
                            renderItem={({item}) => (
                                <View
                                    className="flex-row justify-center items-center px-4 py-2 bg-light-200 rounded-md gap-2"
                                >
                                    {item.logo_path && (<Image source={{uri: getUri(item?.logo_path, 92)}} className="w-12 h-8" resizeMode="contain"/>)}
                                    <Text className="text-dark-100">{item.name}</Text>
                                </View>
                            )}
                            horizontal={true}
                            scrollEnabled={true}
                            keyExtractor={(item) => item.id.toString()}
                        />
                    </View>
                </View>
            </ScrollView>
            <TouchableOpacity
                className="absolute top-5 bg-accent rounded-full p-2 flex flex-row items-center justify-start z-50"
                onPress={router.back}
            >
                <Image source={icons.arrow} className="size-5 mr-1 mt-0.5 rotate-180" tintColor="#fff"/>
                <Text className="text-white font-semibold text-base">Go back</Text>
            </TouchableOpacity>
        </View>
    )
}
export default MovieDetails
