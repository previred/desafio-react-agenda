import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider, ThemeConfig } from 'antd';
import esEs from 'antd/locale/es_ES';
import './index.scss'
import Home from './views/home/home.tsx';

const themeConfig: ThemeConfig = {
    token: {
        colorTextBase: '#2f2e2e'
    },
    components: {
        Typography: {
            titleMarginBottom: '0.3rem',
            titleMarginTop: '0.3rem'
        }
    }
}

createRoot(document.getElementById('root')!).render(
    <ConfigProvider locale={esEs} theme={themeConfig}>
        <StrictMode>
            <Home />
        </StrictMode>
    </ConfigProvider>,
)
