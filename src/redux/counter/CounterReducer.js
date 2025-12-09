import { DECREMENT, INCREMENT, MULTIPLICATION } from "./actionType";

const initialState = {
    value: 1,
}

const counterReduce = (state = initialState, action) => {
    switch (action.type) {
        case INCREMENT:
            return {
                ...state,
                value: state.value + 1,
            };
        case DECREMENT:
            return {
                ...state,
                value: state.value - 1,
            }
        case MULTIPLICATION:
            return {
                ...state,
                value: state.value * 2,
            }

        default:
            return state;
    }
}

export default counterReduce;