import { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Erro capturado:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <section className="error-boundary">
                    <h2>Algo correu mal!</h2>

                    <p>
                        Ocorreu um erro ao carregar este componente.
                    </p>

                    <button
                        onClick={() =>
                            this.setState({ hasError: false })
                        }
                    >
                        Tentar novamente
                    </button>
                </section>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;