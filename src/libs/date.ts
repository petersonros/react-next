// Fuso fixo: servidor e navegador precisam gerar o mesmo texto
const formatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "America/Sao_Paulo",
});

export const formatDate = (iso: string) => formatter.format(new Date(iso));
