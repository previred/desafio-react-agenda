export interface UserInterface {
    id: number;
    name: string;
    description: string;
    photo: string;
}

export interface UserDtoInterface {
    name: string;
    description: string;
    photo: string;
}

export interface UsersPaginated {
    users: UserInterface[];
    total: number;
}