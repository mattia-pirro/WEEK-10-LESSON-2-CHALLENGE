import { Component } from "react";
import { ListGroup } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";
import MyComment from "./Comment";
import MySpinner from "./Spinner";
import ErrorAlert from "./Alert";

class MyCommentsList extends Component {
  state = {
    comments: [],
    loading: false,
    error: null,
  };

  componentDidMount() {
    if (this.props.asin) {
      this.fetchComments();
    }
  }

  componentDidUpdate(propsPrecedente) {
    if (
      propsPrecedente.asin !== this.props.asin ||
      propsPrecedente.reloadKey !== this.props.reloadKey
    ) {
      if (this.props.asin) {
        this.fetchComments();
      } else {
        this.setState({ comments: [], error: null, loading: false });
      }
    }
  }

  componentWillUnmount() {
    this.controller?.abort();
  }

  fetchComments = async () => {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;

    this.setState({ loading: true, error: null });
    try {
      const response = await fetch(COMMENTS_URL + this.props.asin, {
        headers: authHeaders(),
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      this.setState({ comments: data });
    } catch (err) {
      if (err.name !== "AbortError") {
        this.setState({ error: err.message });
      }
    } finally {
      if (!controller.signal.aborted) {
        this.setState({ loading: false });
      }
    }
  };

  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      this.setState((statoPrecedente) => ({
        comments: statoPrecedente.comments.filter(
          (commento) => commento._id !== id,
        ),
      }));
    } catch (err) {
      this.setState({ error: `Eliminazione non riuscita (${err.message})` });
    }
  };

  render() {
    const { comments, loading, error } = this.state;

    if (loading) {
      return <MySpinner />;
    }

    if (error) {
      return <ErrorAlert message={error} />;
    }

    if (comments.length === 0) {
      return <p className="m-0 text-dark fst-italic">Nessuna recensione</p>;
    }

    return (
      <ListGroup className="w-100 mb-2 mx-0">
        {comments.map((comment) => (
          <MyComment
            key={comment._id}
            comment={comment}
            onDelete={this.deleteComment}
          />
        ))}
      </ListGroup>
    );
  }
}

export default MyCommentsList;
