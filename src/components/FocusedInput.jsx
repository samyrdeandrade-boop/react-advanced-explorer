import { forwardRef, useRef, useImperativeHandle } from "react";

const FocusedInput = forwardRef(function FocusedInput(props, ref) {
    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus() {
            inputRef.current.focus();
        }
    }), []);

    return (
        <input
            {...props}
            ref={inputRef}
            type="text"
            placeholder="Digite alguma coisa..."
        />
    );
});

export default FocusedInput;