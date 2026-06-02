export type User = {
  id: string;
  name: string;
  email: string;
  role: "agent" | "supervisor" | "admin";
  createdAt: Date;
  isActive: boolean;
};
export type UserCreate = Omit<User, "id" | "createdAt">;
export type UserEdit = { id: string } & Partial<Omit<User, "id">>;
export type UserSummary = Pick<User, "id" | "name" | "role">;
export type UserFilters = Partial<Pick<User, "role" | "isActive">>;

function formatUser(user: User): string {
  return user.name + " (" + user.role + " )";
}
/*UserCreate — tudo menos id e createdAt (são gerados pelo servidor)
 UserEdit — todos os campos editáveis são opcionais, id obrigatório e imutável
 UserSummary — só id, name, role (para listas e dropdowns)
 UserFilters — role e isActive opcionais, para filtrar a listagem
 Função formatUser(user: User): string que devolve "Name (role)" — tipada corretamente
 Nenhum tipo definido manualmente campo a campo — usa Omit, Pick, Partial
  */
