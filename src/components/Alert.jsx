import { Alert } from "react-bootstrap";

const ErrorAlert = ({ message }) => (
  <Alert variant="danger" className="text-start">
    <strong>Errore: </strong>
    {message}
  </Alert>
);

export default ErrorAlert;
