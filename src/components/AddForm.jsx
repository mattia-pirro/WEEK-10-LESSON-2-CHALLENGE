import { useState } from "react";
import { Row, Form, Button, Alert } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

const MyAddForm = ({ asin, onCommentAdded }) => {
  const [comment, setComment] = useState("");
  const [rate, setRate] = useState("1");
  const [esito, setEsito] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const commentChange = (e) => {
    setComment(e.target.value);
  };

  const rateChange = (e) => {
    setRate(e.target.value);
  };

  const sendComment = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setEsito(null);
    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          comment: comment.trim(),
          rate: Number(rate),
          elementId: asin,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setComment("");
      setRate("1");
      setEsito("ok");
      onCommentAdded();
      setTimeout(() => {
        setEsito(null);
      }, 2000);
    } catch (err) {
      setEsito(`Invio non riuscito (${err.message})`);
    } finally {
      setIsSending(false);
    }
  };

  let alertEsito = null;
  if (esito === "ok") {
    alertEsito = (
      <Alert variant="success" className="mt-3 mb-0">
        Recensione inviata!
      </Alert>
    );
  } else if (esito !== null && esito !== "ok") {
    alertEsito = (
      <Alert variant="danger" className="mt-3 mb-0">
        Errore: {esito}
      </Alert>
    );
  }

  return (
    <Form onSubmit={sendComment}>
      <Row className="mb-2">
        <Form.Group controlId={`comment-${asin}`}>
          <Form.Label className="text-dark">Recensione</Form.Label>
          <Form.Control
            type="text"
            placeholder="Scrivi la tua recensione..."
            value={comment}
            onChange={commentChange}
          />
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group controlId={`rating-${asin}`}>
          <Form.Label className="text-dark">Valutazione</Form.Label>
          <Form.Select value={rate} onChange={rateChange}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>
      </Row>

      <Row>
        <div>
          <Button
            className="btn-light btn-outline-dark px-3"
            type="submit"
            disabled={isSending}
          >
            Invia
          </Button>
          {alertEsito}
        </div>
      </Row>
    </Form>
  );
};

export default MyAddForm;
