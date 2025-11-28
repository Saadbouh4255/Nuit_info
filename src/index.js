import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navigation from './react_projet/PI/navigation.jsx';
import './index.css';
import Furuit from './react_projet/PI/index.jsx';
import App from './App';
import reportWebVitals from './reportWebVitals';
import ProductList from './react_projet/Tp/ProductList.jsx';
import AuthForm from './react_projet/PI/connexion.jsx';
import BadLogin from './react_projet/Tp/fablsite.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <BadLogin />
       

    </React.StrictMode>
    );
    
//<Furuit />
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
