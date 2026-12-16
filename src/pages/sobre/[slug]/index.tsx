import { useRouter } from "next/router";
import { useEffect } from "react";
import Head from "next/head";

const SobreItem = () => {
  const router = useRouter();
  const { slug } = router.query;

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      console.log(`Indo para ${url}`);
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <div>
      <Head>
        <title>Sobre {slug}</title>
      </Head>

      <h1>Pagina {slug}</h1>
      <p>Pathname:{router.pathname}</p>
      <p>isFallback: {router.isFallback.toString()}</p>

      <button
        onClick={() => {
          router.push("/sobre/luke");
        }}
      >
        ir para Página do Luke e poder voltar
      </button>
      <button
        onClick={() => {
          router.replace("/sobre/luke");
        }}
      >
        ir para Página do Luke e não voltar
      </button>
    </div>
  );
};

export default SobreItem;
