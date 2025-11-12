import React from 'react';
import Header from '../component/Header';
import LeftSide from '../component/LeftSide';
import RightSide from '../component/RightSide';
import { Outlet } from 'react-router';
const HomeLayout = () => {
    return (
        <div>
            <header>
                
                <nav className='w-11/12 mx-auto my-3'>
                    <Header/>
                </nav>
            </header>
            <main className='w-11/12 mx-auto my-3 grid grid-cols-12 gap-5'>
                <aside className='col-span-3 sticky top-0 h-fit'>
                    <LeftSide/>
                </aside>
                <section className="main col-span-6">
                    <Outlet/>
                </section>
                <aside className='col-span-3 sticky h-fit top-0'>
                    <RightSide/>
                </aside>
            </main>

        </div>
    );
};

export default HomeLayout;