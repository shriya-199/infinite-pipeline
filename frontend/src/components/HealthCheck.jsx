import { useQuery } from "@tanstack/react-query";
import { pipelineApi } from "@/services/api";

const HealthCheck = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["health"],
    queryFn: pipelineApi.health,
  });

  if (isLoading) return <p>Connecting to backend...</p>;
  if (isError) return <p>Backend unreachable ❌</p>;

  return <p>Backend Status: {data}</p>;
};

export default HealthCheck;
