"use client";

import { useEffect, useState, useCallback } from "react";
import bookService from "@/services/bookService";


export function useBooks(initialQuery = "") {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState(initialQuery);

    const fetchBooks = useCallback(async () => {
        const data = await bookService.getAllBooks();
        return data.books || [];
    }, []);

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            setError(null);

            try {
                const booksData = await fetchBooks();
                setBooks(booksData);
            } catch (err) {
                setError(err.message);
                setBooks([]);
            } finally {
                setLoading(false);
            }
        };
    load();
}, [fetchBooks]);

    

    const searchBooks = useCallback(async (searchQuery) => {
        if (!searchQuery) {
            fetchBooks();
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const data = await bookService.searchBooks(searchQuery);
            setBooks(data.books || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [fetchBooks]);

    const deleteBook = useCallback(async (id) => {
        try {
            await bookService.deleteBook(id);
            setBooks((prev) => prev.filter((book) => book._id !== id));
        } catch (err) {
            setError(err.message);
        }
    }, []);


    return {
        books,
        loading,
        error,
        query,
        setQuery,
        fetchBooks,
        searchBooks,
        deleteBook,
    };
}

export default useBooks;
