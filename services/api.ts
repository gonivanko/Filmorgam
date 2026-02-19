export const TMDB_CONFIG = {
    BASE_URL: "https://api.themoviedb.org/3",
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }

}

export const getUri = (poster_path: string | null | undefined, width: number = 500): string => {
    return `https://image.tmdb.org/t/p/w${width}${poster_path}`;
}

export const fetchMovies = async ({query}: {query: string}) => {
    const endpoint: string = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response: Response = await fetch(endpoint, {
        method: "GET",
        headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
        // @ts-ignore
        throw new Error(response.statusText, response.statusText);
    }

    const data = await response.json();

    return data.results;
}

export const fetchMovie = async (movieId: string): Promise<MovieDetails> => {
    try {
        let data: Promise<MovieDetails>;
        const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}`;
        const response: Response = await fetch(endpoint, {
            method: "GET",
            headers: TMDB_CONFIG.headers,
        });
        if (!response.ok) {
            // console.log(response);
            throw new Error(`${response.status}. Failed to fetch movie details`);
        }
        else data = await response.json();
        return data;
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}