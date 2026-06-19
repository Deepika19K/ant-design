// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigProvider } from 'antd'
import { appTheme } from './theme/theme.ts'

createRoot(document.getElementById('root')!).render(
  <ConfigProvider theme={appTheme}>
    <App />
  </ConfigProvider>,
)
