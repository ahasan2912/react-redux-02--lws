import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, multiplication } from "../redux/counter/action";

function HooksCounter() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    const handleIncrement = () => {
        dispatch(increment());
    }

    const handlDecrementt = () => {
        dispatch(decrement());
    }

    const handleMultiplication = () => {
        dispatch(multiplication());
    }

    return (
        <div className="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
            <h1 className="text-2xl font-bold">HookCounter</h1>
            <div className="text-2xl font-semibold">{count}</div>
            <div className="flex space-x-3">
                <button
                    className="bg-indigo-400 text-white px-3 py-2 rounded shadow"
                    onClick={handleIncrement}
                >
                    Increment
                </button>
                <button
                    className="bg-red-400 text-white px-3 py-2 rounded shadow"
                    onClick={handlDecrementt}
                >
                    Decrement
                </button>
                <button
                    className="bg-red-400 text-white px-3 py-2 rounded shadow"
                    onClick={handleMultiplication}
                >
                    Multiplication
                </button>
            </div>
        </div>
    );
}

export default HooksCounter;

