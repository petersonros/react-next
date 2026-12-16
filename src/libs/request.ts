// Envia JSON para a API e retorna a mensagem de erro, ou null se deu certo
export const sendJson = async (url: string, method: string, body?: unknown) => {
  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (response.ok) return null;

    const data = await response.json().catch(() => null);
    return (data?.error as string) ?? "Não foi possível salvar.";
  } catch {
    return "Sem conexão com o servidor.";
  }
};
