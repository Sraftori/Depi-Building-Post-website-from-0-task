import { BrowserRouter, Routes, Route } from "react-router"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Feed from "../pages/Feed"
import Profile from "../pages/Profile"
import PostDetails from "../pages/PostDetails"
import PostForm from "../pages/PostForm"
import Notifications from "../pages/Notifications"
import Admin from "../pages/Admin"
import NotFound from "../pages/NotFound"
import Layout from "../components/layouts/Layout"

function AppRouter() {
    return (
<BrowserRouter>
    <Routes>
        <Route element={<Layout />}>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route index element={<Feed />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/post/:id" element={<PostDetails />} />
        <Route path="/post/new" element={<PostForm />} />
        <Route path="/post/:id/edit" element={<PostForm />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />

        </Route>

    </Routes>
</BrowserRouter>
    )
}

export default AppRouter