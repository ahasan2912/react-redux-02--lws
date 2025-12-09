import { DDECREMENT, DINCREMENT, DMULTIPLICATION, } from "./actionType";

const initialState = {
    value: 10,
}

const daynamicCounterReduce = (state = initialState, action) => {
    switch (action.type) {
        case DINCREMENT:
            return {
                ...state,
                value: state.value + action.payload,
            };
        case DDECREMENT:
            return {
                ...state,
                value: state.value - action.payload,
            }
        case DMULTIPLICATION:
            return {
                ...state,
                value: state.value * action.payload,
            }

        default:
            return state;
    }
}

export default daynamicCounterReduce;