import { useContext } from "react";
import { UsersContext } from "../store/UsersContext";

export const useUserContext = () => {
    const context = useContext(UsersContext);
    if (!context) {
        throw new Error('useUserContext must be used within an UsersContext');
    }
    return context;
}