import {ActivityIndicator, FlatList, Image, Text, View} from "react-native";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import {useRouter} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import MovieCard from "@/components/MovieCard";
import {getTrendingMovies} from "@/services/appwrite";
import TrendingMovieCard from "@/components/TrendingMovieCard";

export default function Index() {
    const router = useRouter();

    const {
        data: trendingMovies,
        loading: trendingMoviesLoading,
        error: trendingMoviesError,
    } =useFetch(getTrendingMovies)

    const {
        data: movies,
        loading: moviesLoading,
        error: moviesError,
    } = useFetch(() => fetchMovies({ query: '' }));

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" />

            <FlatList
                className="flex-1 px-5"
                data={movies}
                keyExtractor={(item) => item.id?.toString()}
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: "flex-start",
                    gap: 20,
                    marginVertical: 16
                }}
                renderItem={({ item }) => (
                    <MovieCard
                        {...item}
                    />
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 100,
                    minHeight: '100%'
                }}
                // Весь контент, що йде ПЕРЕД списком фільмів
                ListHeaderComponent={() => (
                    <View>
                        <Image source={icons.logo} className='w-12 h-10 mt-20 mb-5 mx-auto' />

                        {moviesLoading || trendingMoviesLoading ? (
                            <ActivityIndicator
                                size="large"
                                color={"#000000"}
                                className={"mt-10 self-center"}
                            />
                        ) : moviesError || trendingMoviesError ? (
                            <Text className="text-white text-center">Error: {moviesError?.message || trendingMoviesError?.message}</Text>
                        ) : (
                            <View className="flex-col gap-5">
                                <SearchBar
                                    onPress={() => router.push("/search")}
                                    placeholder={"Search for a movie"}
                                />

                                {trendingMovies && trendingMovies?.length > 0 ?
                                    (
                                        <>
                                            <Text className="text-lg text-white font-bold">
                                                Trending Movies
                                            </Text>
                                            <FlatList
                                                data={trendingMovies}
                                                horizontal={true}
                                                showsHorizontalScrollIndicator={false}
                                                className="mb-4 mt-3"
                                                contentContainerStyle={{
                                                    gap: 16
                                                }}

                                                renderItem={({item, index}) => (
                                                    <TrendingMovieCard movie={item} index={index}/>
                                                )}
                                                keyExtractor={(item) => item.movie_id.toString()}
                                            />
                                        </>
                                    ) : (<></>)
                                }

                                <Text className="text-lg text-white font-bold">
                                    Latest Movies
                                </Text>
                            </View>
                        )}
                    </View>
                )}
                // Якщо список порожній (і не вантажиться), можна показати текст
                ListEmptyComponent={!moviesLoading && !moviesError ? (
                    <Text className="text-white text-center mt-5">No movies found</Text>
                ) : null}

            />

        </View>
    );
}