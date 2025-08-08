import React from 'react';
import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {decreaseFriendsNumber, increaseFriendsNumber} from "../actions/userActions.js";

const Stats = () => {

    const {followers, following} = useSelector(state => state.stats);
    const {name} = useSelector(state => state.user)

    const dispatch = useDispatch();

    return (
        <div className="user-stats">
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                onClick={() => {
                    dispatch(increaseFriendsNumber("followers", 1))
                }}
                onContextMenu={e => {
                    e.preventDefault();
                    dispatch((decreaseFriendsNumber("followers", 1)))
                }}> Followers: {followers} </div>
                <div
                onClick={() => {
                    dispatch(increaseFriendsNumber("following", 1))
                }}
                onContextMenu={e => {
                    e.preventDefault();
                    dispatch((decreaseFriendsNumber("following", 1)))
                }}> Following: {following} </div>
            </div>
        </div>
    );
};

export default Stats;