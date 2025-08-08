export const CHANGE_AVATAR = 'CHANGE_AVATAR';
export const CHANGE_NAME = 'CHANGE_NAME';
export const INCREASE_FRIENDS_NUMBER = 'INCREASE_FRIENDS_NUMBER';
export const DECREASE_FRIENDS_NUMBER = 'DECREASE_FRIENDS_NUMBER';

export const changeAvatar = (url) => ({
    type: CHANGE_AVATAR,
    payload: url
})

export const changeName = (name) => ({
    type: CHANGE_NAME,
    payload: name
})

export const increaseFriendsNumber = (friendsNumber) => ({
    type: INCREASE_FRIENDS_NUMBER,
    payload: friendsNumber
})

export const decreaseFriendsNumber = (friendsNumber) => ({
    type: DECREASE_FRIENDS_NUMBER,
    payload: friendsNumber
})