import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, multiplication } from "../redux/daynamicCounter/action";

function DaynamicHooksCounter() {
    const count = useSelector((state) => state.daynamicCounter.value);
    const dispatch = useDispatch();

    const incrementt = (value) => {
        dispatch(increment(value));
    }

    const decrementt = (value) => {
        dispatch(decrement(value));
    }

    const multiplicationn = (value) => {
        dispatch(multiplication(value));
    }

    return (
        <div className="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
            <h1 className="text-2xl font-bold">DaynamicHookCounter</h1>
            <div className="text-2xl font-semibold">{count}</div>
            <div className="flex space-x-3">
                <button
                    className="bg-indigo-400 text-white px-3 py-2 rounded shadow"
                    onClick={() => incrementt(10)}
                >
                    Increment
                </button>
                <button
                    className="bg-red-400 text-white px-3 py-2 rounded shadow"
                    onClick={() => decrementt(5)}
                >
                    Decrement
                </button>
                <button
                    className="bg-red-400 text-white px-3 py-2 rounded shadow"
                    onClick={() => multiplicationn(2)}
                >
                    Multiplication
                </button>
            </div>
        </div>
    );
}

export default DaynamicHooksCounter;

