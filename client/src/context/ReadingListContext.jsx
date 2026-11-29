import { createContext, useReducer, useEffect } from "react";

// Create Context
export const ReadingListContext = createContext();

// Reducer function
function readingListReducer(state, action) {
    switch (action.type) {
        case "ADD_BOOK":
            if (state.some(book => book.id === action.payload.id)) {
                return state;
            }
            return [...state, action.payload];

        case "REMOVE_BOOK":
            return state.filter(book => book.id !== action.payload);

        case "CLEAR_LIST":
            return [];

        default:
            return state;
    }
}

// Provider component
export function ReadingListProvider({ children }) {

    const [readingList, dispatch] = useReducer(
        readingListReducer,
        [],
        () => {
            const savedList = localStorage.getItem("readingList");
            return savedList ? JSON.parse(savedList) : [];
        }
    );

    // Save reading list to localStorage
    useEffect(() => {
        localStorage.setItem("readingList", JSON.stringify(readingList));
    }, [readingList]);

    return (
        <ReadingListContext.Provider value={{ readingList, dispatch }}>
            {children}
        </ReadingListContext.Provider>
    );
}