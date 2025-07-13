import React from 'react';
import Avatar from "./Avatar.jsx";

const Navigation = ({user, changeAvatar}) => {
    return (
        <div className="nav">
            Navigation
            <Avatar user={user} size={'small'} changeAvatar={changeAvatar}/>
        </div>
    );
};

export default Navigation;