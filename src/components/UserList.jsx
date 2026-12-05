import useFetch from "../hooks/useFetch";

function UserList() {
    const { data, loading, error } = useFetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (loading) {
        return <p>Carregando usuários...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <section className="user-list">
            <h2>Lista de usuários</h2>

            <ul>
                {data?.map((user) => (
                    <li key={user.id}>
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>
                        <p>{user.company.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default UserList;