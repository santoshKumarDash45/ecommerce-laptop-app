import React from 'react';
import { Routes as Switch, Route } from 'react-router-dom';
import Home from '../Pages/Home/Home';
import Registeration from '../Pages/Auth/Registeration/Registeration';
import Login from '../Pages/Auth/Login/Login';
import Logout from '../Pages/Logout/Logout';
import Dashboard from '../Pages/Dashboard/Dashboard';



const Routes = () => {
    return (
        <Switch>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/register" element={<Registeration />} />
            <Route exact path="/login" element={<Login />} />
            <Route exact path="/logout" element={<Logout />} />
            <Route exact path="/dashboard" element={<Dashboard />} />
        </Switch>
    );
}

export default Routes;