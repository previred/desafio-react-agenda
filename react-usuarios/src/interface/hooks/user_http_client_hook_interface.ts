import { PaginationInterface } from "../pagination_interface";
import { UserDtoInterface, UserInterface, UsersPaginated } from "../user";

export interface UserHttpClientHookInterface {
    getAllUsers(): Promise<Array<UserInterface>>
    getUsersPaginated(pagination: PaginationInterface): Promise<UsersPaginated>
    createUser(user: UserDtoInterface): Promise<UserInterface>;
    deleteUser(user: UserInterface): Promise<UserInterface>;
}