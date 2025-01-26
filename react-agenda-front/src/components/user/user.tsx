import { create } from "zustand";
import axios from 'axios';


type User = {
    id: number;
    name: string;
    description: string;  
    photo: string;  
};

type UserState = {
    users: User[];
    user: User | null;
    loading: boolean;
    error: string | null;
    fetchUsers: () => Promise<void>;
    fetchUserByName: (userByName: string) => Promise<void>;
    addUser: (newStudent: User) => Promise<void>;
    deleteUser: (idUser: string) => Promise<void>;
};

export const useUser = create<UserState>((set:any) => ({
    users: [],          // State to hold fetched users
    user: null,
    loading: false,        // Loading state
    error: null,          // Error state
 

    // Action to fetch students
    fetchUsers: async () => {
        set({ loading: true, error: null }); // Set loading to true
        try {
            const response = await fetch("http://localhost:9000/api/users");
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }           
            const data = await response.json();
            set({ users: data.users, loading: false }); // Set user and stop loading
        } catch (error) {
            set({ error: "Failed to fetch users", loading: false }); // Set error state
        }
    },

     // Action to fetch user by Id
     fetchUserByName: async (idUser:string) => {
        set({ loading: true, error: null }); // Set loading to true
        try { 
            const response = await fetch(`http://localhost:9000/api/users/${idUser}`,{
                method: "GET",
                headers: {
                "Content-Type": "application/json", 
                },
            })
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }
            const data = await response.json();          
            let list:User[]=[]
            list.push(data)        
            set({ user: data.Object, loading: false, users:list}); // Set user and stop loading
        } catch (error) {
            set({ error: "Failed to fetch users", loading: false }); // Set error state
        }
    },
    
    // Action to add a new user, using axios 
    addUser: async (newUser:User) => {
        set({loading: true, error: null }); // Set loading to true
        try {
            const response= await axios.post("https://jsonplaceholder.typicode.com/posts",newUser );
            const data = response.data; // Parse the response JSON
        set((state:any) => ({
            users: [...state.users, data], // Add new student to the state
            loading: false,
        }));
        } catch (error) {
            const errorMessage =
            error instanceof Error ? error.message : "Unknown error occurred";
          set({ error: errorMessage, loading: false }); // Handle errors
        }
    },

    // Action to delete user
    deleteUser: async (idUser:string) => {
        set({loading: true, error: null }); // Set loading to true
        try {
            const response = await fetch(`http://localhost:9000/api/users/${idUser}`, {
            method: "DELETE",
            headers: {
            "Content-Type": "application/json", 
            },             
        });
        if (!response.ok) {
            throw new Error(`Failed to delete user: ${response.statusText}`);
        }      
        set({ loading: false }); // Set user and stop loading
        } catch (error) {
            const errorMessage =
            error instanceof Error ? error.message : "Unknown error occurred";
          set({ error: errorMessage, loading: false }); // Handle errors
        }
    },

}));