import { createContext, useEffect, useState } from "react";

export const SimpsonsContext = createContext();

export const SimpsonsProvider = ({ children }) => {

    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCharacter, setSelectedCharacter] = useState(null);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCharacters, setTotalCharacters] = useState(0);

    const getCharacters = async () => {

        try {

            const response = await fetch(
                `https://thesimpsonsapi.com/api/characters?page=${currentPage}`
            );

            const data = await response.json();


            setCharacters(data.results || []);

            setTotalPages(data.pages || 1);

            setTotalCharacters(data.count || 0);

            setLoading(false);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getCharacters();

    }, [currentPage]);

    return (

        <SimpsonsContext.Provider
            value={{

                characters,
                loading,
                search,
                setSearch,
                sortOrder,
                setSortOrder,
                selectedCharacter,
                setSelectedCharacter,
                currentPage,
                setCurrentPage,
                totalPages,
                totalCharacters

            }}
        >

            {children}

        </SimpsonsContext.Provider>
    );

};