import { useState } from "react";
import Modal from "./Modal";
import UserList from "./UserList";

function Reports() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section>
            <h2>Reports</h2>

            <p>Relatórios e consulta de dados da API.</p>

            <button onClick={() => setIsModalOpen(true)}>
                Informações do relatório
            </button>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            >
                <h2>Modal de relatórios</h2>

                <p>
                    Nesta página serão apresentados os dados
                    recebidos da API.
                </p>
            </Modal>
            <UserList />
        </section>
    );
}

export default Reports;