import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import './App.css'
import {useState} from "react";
import {ShmitterContext} from "./utils/context.js";

function App() {
    const [user, setUser] = useState(
        {
            name: 'Userchick',
            avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        });
    const [stats, setStats] = useState({
        followers: 23,
        following: 3,
    });
    // const changeAvatar = url => {
    //     setUser( {
    //         ...user,
    //         avatar: url || user.avatar,
    //     })// если сеттер для измен-я стейта использ-т предыдущее состояние, то нужно использовать коллбэк
    // }
    const changeAvatar = url => {
        setUser(prevState => ({
            ...prevState, avatar: url || prevState.avatar
        }));
    }

    return (
        <div className="app">
            <ShmitterContext value={{user, stats, changeAvatar}}>
                <Navigation />
                <Body/>
            </ShmitterContext>
        </div>
    )
}

export default App
