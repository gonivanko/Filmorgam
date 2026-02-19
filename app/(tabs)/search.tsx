import {ActivityIndicator, FlatList, Image, Text, View} from 'react-native'
import React, {useEffect} from 'react'
import {images} from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import {icons} from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import {updateSearchCount} from "@/services/appwrite";


const Search = () => {

    const [searchQuery, setSearchQuery] = React.useState("");

    const {
        data: movies,
        loading: moviesLoading,
        error: moviesError,
        refetch: loadMovies,
        reset: resetMovies,
    } = useFetch(
        () => fetchMovies({ query: searchQuery }),
        false
    );

    // 1. Ефект для запуску пошуку (Debounce)
    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchQuery.trim()) {
                // Просто запускаємо завантаження
                await loadMovies();
            } else {
                // Якщо рядок порожній - очищаємо
                resetMovies();
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchQuery]);


    // 2. Ефект для Appwrite (спрацьовує, коли movies оновилися)
    useEffect(() => {
        if (searchQuery.trim() && movies && movies.length > 0) {
            console.log("Movies loaded, updating count for:", movies[0].title);
            updateSearchCount(searchQuery, movies[0]);
        }
    }, [movies]); // Цей ефект "слухає" зміни змінної movies


    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="flex-1 absolute w-full z-0" resizeMode="cover"/>

            <FlatList
                data={movies}
                renderItem={({item}) => (
                    <MovieCard {... item}/>
                )}
                keyExtractor={(item) => item.id.toString()}
                className="px-5"
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: "center",
                    gap: 20,
                    marginVertical: 16
                }}
                contentContainerStyle={{
                    paddingBottom: 100,
                }}
                ListHeaderComponent={
                    <>
                        <View className="w-full flex-row justify-center mt-20">
                            <Image source={icons.logo} className="w-12 h-10"/>
                        </View>
                        <View className="my-5">
                            <SearchBar
                                placeholder={"Search movies..."}
                                value={searchQuery}
                                onChangeText={(text: string) => setSearchQuery(text)}
                            />
                        </View>

                        {moviesLoading && (
                            <ActivityIndicator size="large" color={"#0000ff"} className={"my-3"}></ActivityIndicator>
                        )}

                        {moviesError && (
                            <Text className="text-red-500 px-5 my-3">
                                Error: {moviesError.message}
                            </Text>
                        )}

                        {!moviesLoading && !moviesError && searchQuery.trim() && movies?.length > 0 && (
                            <View className={"flex-row"}>
                                <Text className={"text-white text-lg font-bold"}>
                                    {"Search results for "}
                                </Text>
                                <Text className={"text-accent text-lg font-bold"}>{searchQuery}</Text>
                            </View>
                        ) }

                    </>
                }
                ListEmptyComponent={
                    <>
                        {!moviesLoading && !moviesError && (
                            <View className={"mt-10 px-5"}>
                                <Text className={"text-center text-gray-500"}>
                                    {searchQuery.trim() ? "No movies found" : "Search for movies"}
                                </Text>
                            </View>
                        )}
                    </>

                }
            >

            </FlatList>
        </View>
    )
}
export default Search
