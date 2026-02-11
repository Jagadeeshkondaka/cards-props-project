import React from "react";
import ReactDom from 'react-dom/client'
import App from './App'
import './index.css'

const Root = ReactDom.createRoot(document.getElementById('root'))
Root.render(
    <React.StrictMode>
        <App/>
    </React.StrictMode>
)