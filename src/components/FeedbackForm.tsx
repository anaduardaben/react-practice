// FeedbackForm.tsx
import { useState, useEffect } from "react";

/*Passo 2 — Aplicar (25–30 min)

Constrói este componente do zero num CodeSandbox ou projeto local:

FeedbackForm — um formulário de feedback pós-chamada (contexto Contact Center, relevante para a Intermedia).

Campos:

Nome (text input)
Email (text input)
Mensagem (textarea)
Prioridade (select: Low / Medium / High)
Checklist de sucesso:

 Todos os campos são controlled inputs (value + onChange)
 Validação no submit: nome obrigatório, email tem de ter @, mensagem mínimo 10 caracteres
 Erro inline por campo (só aparece após tentar submeter)
 Contador de caracteres na mensagem (ex: "47 / 500") — usando useEffect ou estado derivado
 Submit com sucesso: mostra mensagem "Feedback sent!" e reset do form após 3 segundos (useEffect com cleanup)
 Extrai a lógica do form para um custom hook useFeedbackForm()
 */
const PRIORITYS = ["Low", "Medium", "High"];
const DefaultField = { name: "", email: "", mensagem: "", prioridade: null };
type fieldProps = {
  name: string;
  email: string;
  mensagem: string;
  prioridade: string;
};
const DefaultErrors = {
  name: "",
  email: "",
  mensagem: "",
  prioridade: "",
};

function useFeedbackForm() {}
function getErrorMessage(error) {
  console.log("error");
  return <span style="color: red">${error}</span>;
}

export function FeedbackForm() {
  const [field, setField] = useState(DefaultField);
  const [error, setError] = useState(DefaultErrors);
  const [submitted, setSubmited] = useState(false);

  const handleChange = (event, nameOfField) => {
    event.preventDefault();
    console.log("nameOfField", nameOfField);
    setField({
      ...field,
      [nameOfField]: event.target.value,
    });
    console.log("field", field);
  };
  const handleSubmit = (event) => {
    const newErrors = { ...DefaultErrors };
    if (field["name"].length === 0) {
      console.log("nameerror");
      setError({
        ...error,
        ["name"]: "O nome nao pode ser vazio",
      });
    }
    if (!field["email"].includes("@")) {
      console.log("emailerror");
      setError({ ...error, ["email"]: "O email tem de incluir um @" });
    }
    if (field["mensagem"].length < 10) {
      console.log("mensagemError");
      setError({
        ...error,
        ["mensagem"]: "A mensagem tem de ter pelo menos 10 carateres",
      });
    }
    console.log("error", error);
  };

  //  const { fields, errors, submitted, handleChange, handleSubmit } =
  //  useFeedbackForm();
  // if (error) {
  //   return <h2>{`Erro ao submeter o formulário:  ${error} `}</h2>;
  // }
  if (submitted) {
    return <h5>Feedback sent!</h5>;
  } else {
    return (
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            value={field["name"]}
            aria-label="name"
            placeholder="Name"
            onChange={(e) => {
              handleChange(e, "name");
            }}
          />
          {error["name"] ? getErrorMessage(error["name"]) : ""}
        </div>
        <div>
          <input
            type="text"
            value={field["email"]}
            placeholder="Email"
            aria-label="email"
            onChange={(e) => {
              handleChange(e, "email");
            }}
          />
          {error["email"] ? getErrorMessage(error["email"]) : ""}
        </div>
        <div>
          <textarea
            value={field["mensagem"]}
            placeholder="Mensagem"
            onChange={(e) => {
              handleChange(e, "mensagem");
            }}
          />
          {error["Mensagem"] ? getErrorMessage(error["Mensagem"]) : ""}
        </div>
        <div>
          <select
            name="prioridade"
            onChange={(e) => {
              handleChange(e, "prioridade");
            }}
            value={field["prioridade"]}
          >
            {PRIORITYS.map((prio) => {
              return (
                <option key={prio} value={prio}>
                  {" "}
                  {prio}
                </option>
              );
            })}
            <option value="">Seleciona a prioridade</option>;
          </select>
          {error["prioridade"] ? getErrorMessage(error["prioridade"]) : ""}
        </div>

        <button type="submit">Submit</button>
      </form>
    );
  }
}
