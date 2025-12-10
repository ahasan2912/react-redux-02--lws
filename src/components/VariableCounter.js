import { connect } from "react-redux";
import { decrement, increment, multiplication } from "../redux/counter/action";
import { decrement as dDcrement, increment as dIncrement, multiplication as dMultiplication } from "../redux/daynamicCounter/action";

function VariableCounter({ count, increment, decrement, multiplication }) {

    return (
        <div className="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
            <div className="text-2xl font-semibold">{count}</div>
            <div className="flex space-x-3">
                <button
                    className="bg-indigo-400 text-white px-3 py-2 rounded shadow"
                    onClick={increment}
                >
                    Increment
                </button>
                <button
                    className="bg-red-400 text-white px-3 py-2 rounded shadow"
                    onClick={decrement}
                >
                    Decrement
                </button>
                <button
                    className="bg-red-400 text-white px-3 py-2 rounded shadow"
                    onClick={multiplication}
                >
                    Multiplication
                </button>
            </div>
        </div>
    );
}

// Connect React Redux
const mapStateToProps = (state, ownProps) => {
    return {
        count: ownProps.dynamic ? state.daynamicCounter.value : state.counter.value
    }
}

const mapDispatchToProps = (dispatch, ownProps) => {
    return {
        increment: ownProps.dynamic ? () => dispatch(dIncrement(10)) : () => dispatch(increment()),
        decrement: ownProps.dynamic ? () => dispatch(dDcrement(5)) : () => dispatch(decrement()),
        multiplication: ownProps.dynamic ? () => dispatch(dMultiplication(2)) : () => dispatch(multiplication()),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(VariableCounter);

