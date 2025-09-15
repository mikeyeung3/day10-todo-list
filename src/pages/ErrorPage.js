import { useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();
  return (
    <div>
      <p>{JSON.stringify(error.message)}</p>
      {error.status === 404 && <p>Resource not found</p>}
    </div>
  );
}
