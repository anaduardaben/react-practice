/*Fetch dentro de useEffect com cleanup (AbortController)
Três estados: loading, error, data
Mostra spinner (ou "A carregar...") durante o loading
Mostra mensagem de erro se o fetch falhar
Mostra lista de agentes quando carrega
Componente AgentCard separado para cada agente
Tipado com os tipos de ontem (UserSummary para a lista)*/
import { useState, useEffect } from "react";
import type { User } from "../types";

type UserSummary = Pick<User, "id" | "name" | "role">;
const AgentCard = (agent: UserSummary) => {
  return (
    <div className="agentCard">
      <h3>{agent.name}</h3>
      <p>{agent.role}</p>
    </div>
  );
};

export function AgentList() {
  const controller = new AbortController();

  // estados aqu
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const getData = async (signal: AbortSignal) => {
    try {
      setLoading(true);
      const res = await fetch("/api/agents", { signal });
      const json = await res.json();
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData(controller.signal);
    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return <p>Loading ...</p>;
  }
  if (error) {
    return <p>There is an error loading the data {error}</p>;
  }
  if (!data) {
    return <p>Empty list</p>;
  }
  return (
    <div className="agentList">
      {data.map((agent: UserSummary) => {
        return <AgentCard key={agent.id} {...agent} />;
      })}
    </div>
  );
}
