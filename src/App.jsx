import { useState, Component } from 'react';
import {AuthProvider} from './AuthContext.jsx';
import Header from './Header.jsx';
import './App.css';
import LoginButton from './LoginButton.jsx';

function App(){
    return (
        <AuthProvider>
            <Header/>
            <LoginButton/>
        </AuthProvider>
    )
}
export default App;