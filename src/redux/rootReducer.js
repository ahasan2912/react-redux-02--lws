import { combineReducers } from "redux";
import counterReduce from "./counter/CounterReducer";
import daynamicCounterReduce from "./daynamicCounter/daynamicCounterReducer";

const rootReducer = combineReducers({
    counter: counterReduce,
    daynamicCounter: daynamicCounterReduce,
})

export default rootReducer;