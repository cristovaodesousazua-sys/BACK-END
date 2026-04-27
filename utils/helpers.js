// src/utils/helpers.js
export function getDashboardUrl(role) {
  switch(role) {
    case "ADMIN": return "/dashboard/admin";
    case "PROFESSOR": return "/dashboard/professor";
    case "ALUNO": return "/dashboard/aluno";
    default: return "/";
  }
}