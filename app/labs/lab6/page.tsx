import ConnectionStatus from "./Connection";
import Lab6Todos from "./Todos";
import Lab6Users from "./Users";

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <p>
        Programming MongoDB with Mongoose. The demos call the Express server at{" "}
        <a href={`${process.env.NEXT_PUBLIC_HTTP_SERVER}/lab6/status`} id="wd-lab6-server-status-link">
          {process.env.NEXT_PUBLIC_HTTP_SERVER}
        </a>
        , which reads <code>DATABASE_CONNECTION_STRING</code>.
      </p>
      <ConnectionStatus />
      <Lab6Todos />
      <Lab6Users />
    </div>
  );
}
