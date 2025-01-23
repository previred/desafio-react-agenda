import MainContainerComponent from '../../components/main-container/main_container_component'
import './home.scss'
import { UserContextProvider } from '../../components/usuario/user-context-provider/user_context_provider';
import UsuariosComponent from '../../components/usuario/usuarios/usuarios_component';

function Home() {
    return (
        <UserContextProvider>
            <MainContainerComponent>
                <UsuariosComponent />
            </MainContainerComponent>
        </UserContextProvider>
    )
}

export default Home