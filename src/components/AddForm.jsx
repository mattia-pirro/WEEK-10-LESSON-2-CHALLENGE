import { Component } from "react";
import { Row, Form, Button, Alert } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

class MyAddForm extends Component {
  state = {
    comment: "",
    rate: "1",
    esito: null,
    isSending: false,
  };

  commentChange = (e) => {
    this.setState({ comment: e.target.value });
  };

  rateChange = (e) => {
    this.setState({ rate: e.target.value });
  };

  sendComment = async (e) => {
    e.preventDefault();
    this.setState({ isSending: true, esito: null });
    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          comment: this.state.comment.trim(),
          rate: Number(this.state.rate),
          elementId: this.props.asin,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      this.setState({ comment: "", rate: "1", esito: "ok" });
      this.props.onCommentAdded();
    } catch (err) {
      this.setState({ esito: `Invio non riuscito (${err.message})` });
    } finally {
      this.setState({ isSending: false });
    }
  };

  render() {
    const { comment, rate, esito, isSending } = this.state;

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
      <Form onSubmit={this.sendComment}>
        <Row className="mb-2">
          <Form.Group controlId={`comment-${this.props.asin}`}>
            <Form.Label className="text-dark">Recensione</Form.Label>
            <Form.Control
              type="text"
              placeholder="Scrivi la tua recensione..."
              value={comment}
              onChange={this.commentChange}
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group controlId={`rating-${this.props.asin}`}>
            <Form.Label className="text-dark">Valutazione</Form.Label>
            <Form.Select value={rate} onChange={this.rateChange}>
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
  }
}

export default MyAddForm;
