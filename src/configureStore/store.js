import {legacy_createStore as createStore} from "redux";
import {shmitterReducer} from "../reducer/smitterReducer.js";

const initialState = {
    user: {
        name: 'Userchick',
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    },
    stats: {
        followers: 23,
        following: 3,
    }
}

export const store = createStore(shmitterReducer, initialState);