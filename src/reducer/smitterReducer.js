// typeof State = {
//     user: {
//         name: string,
//         avatar: string,
//     },
//     stats: {
//         followers: number,
//         following: number,
//     }
// }


import {CHANGE_AVATAR, CHANGE_NAME, DECREASE_FRIENDS_NUMBER, INCREASE_FRIENDS_NUMBER} from "../actions/userActions.js";

export const shmitterReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, user: {...state.user, avatar: action.payload || state.user.avatar}};
        case CHANGE_NAME:
            return {...state, user: {...state.user, name: action.payload || state.user.name}};
        case INCREASE_FRIENDS_NUMBER: {
            const {friendsType, delta} = action.payload;
            return {...state, stats: {...state.stats, [friendsType]: state.stats[friendsType] + delta}};
        }
        case DECREASE_FRIENDS_NUMBER: {
            const {friendsType, delta} = action.payload;
            return {
                ...state, stats: {
                    ...state.stats, [friendsType]:
                        (state.stats[friendsType] - delta >= 0 ? state.stats[friendsType] - delta : 0)
                }
            };
        }

        default:
            return state;
    }
}