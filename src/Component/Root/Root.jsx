import React from 'react';
import Navbar from '../Header/Navbar';
import { Outlet } from 'react-router';
import Fotter from '../Header/Footer/Fotter';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Fotter></Fotter>
        </div>
    );
};

export default Root;