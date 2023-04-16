import { useRouter } from "next/router";

const Idade = () => {
  const router = useRouter();
  const { slug } = router.query;

  return (
    <div>
      <h1>{slug} tem (X) anos</h1>
    </div>
  );
};

export default Idade;
