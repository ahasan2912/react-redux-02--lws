import { DDECREMENT, DINCREMENT, DMULTIPLICATION } from "./actionType"

export const increment = (value) => {
    return {
        type: DINCREMENT,
        payload: value,
    }
}

export const decrement = (value) => {
    return {
        type: DDECREMENT,
        payload: value,
    }
}

export const multiplication = (value) => {
    return {
        type: DMULTIPLICATION,
        payload: value,
    }
}