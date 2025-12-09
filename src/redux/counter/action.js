import { DECREMENT, INCREMENT, MULTIPLICATION } from "./actionType"

export const increment = (value) => {
    return {
        type: INCREMENT,
        payload: value,
    }
}

export const decrement = (value) => {
    return {
        type: DECREMENT,
        payload: value,
    }
}

export const multiplication = (value) => {
    return {
        type: MULTIPLICATION,
        payload: value,
    }
}