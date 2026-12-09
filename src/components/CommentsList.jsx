import { useState, useEffect } from "react";
import { ListGroup } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";
import MyComment from "./Comment";
import MySpinner from "./Spinner";
import ErrorAlert from "./Alert";

const MyCommentsList = ({ asin, reloadKey }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!asin) {
      setComments([]);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchComments = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(COMMENTS_URL + asin, {
          headers: authHeaders(),
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setComments(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchComments();

    const abortController = () => {
      controller.abort();
    };

    return abortController;
  }, [asin, reloadKey]);

  const deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setComments((statoPrecedente) =>
        statoPrecedente.filter((commento) => commento._id !== id),
      );
    } catch (err) {
      setError(`Eliminazione non riuscita (${err.message})`);
    }
  };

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
          onDelete={deleteComment}
        />
      ))}
    </ListGroup>
  );
};

export default MyCommentsList;
