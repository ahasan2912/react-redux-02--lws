import { createStore } from "redux";
import rootReducer from "./rootReducer";

// create our first middleware
//  This function name carry function
// const myLogger = (store) => (next) => (action) => {

// };

export const store = createStore(rootReducer);



