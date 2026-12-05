import { useState } from "react";
import Modal from "./Modal";

function Dashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section>
            <h2>Dashboard</h2>

            <p>Bem-vindo ao React Advanced Explorer!</p>

            <button onClick={() => setIsModalOpen(true)}>
                Abrir modal
            </button>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            >
                <h2>Modal do Dashboard</h2>

                <p>
                    Este conteúdo foi renderizado através
                    de um React Portal.
                </p>
            </Modal>
        </section>
    );
}

export default Dashboard;