import { BrowserRouter, Routes, Route } from 'react-router-dom';

import GetEmp from "./components/GetEmp";
import AddUser from './components/AddUser';
import App from './components/App';
import Addrec from './components/Addrec';
import Showrec from './components/Showrec';

export default function ProjectRoute() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />}>
                    <Route index element={<GetEmp />} />
                    <Route path="add-user" element={<AddUser />} />
                    <Route path="show-rec" element={<Showrec />} />
                    <Route path="add-rec" element={<Addrec />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
