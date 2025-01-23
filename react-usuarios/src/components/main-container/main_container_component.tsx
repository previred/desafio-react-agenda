import React from 'react'
import './main_container_component.scss'

type MainContainerComponentProps = {
    children: React.ReactNode;
};

function MainContainerComponent({ children } : Readonly<MainContainerComponentProps>) {
    return (
        <div className='main-container'>
            {children}
        </div>
    )
}

export default MainContainerComponent