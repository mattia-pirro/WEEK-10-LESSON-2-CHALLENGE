import { ListGroup, Badge, Button } from "react-bootstrap";

const MyComment = ({ comment, onDelete }) => {
  const handleDelete = () => {
    onDelete?.(comment._id);
  };

  const autore = comment.author.split("+")[0].split("@")[0];

  return (
    <ListGroup.Item className="d-flex flex-column justify-content-center align-items-start w-100 gap-2 p-3">
      <div className="w-100">
        <Badge className="bg-warning text-dark me-1">{comment.rate}</Badge>
        <span className="m-0 text-dark">{comment.comment}</span>
      </div>
      <div className="w-100">
        <p className="m-0 fw-bold small">{autore}</p>
      </div>
      <div className="w-100">
        <Button
          className="btn-light btn-sm btn-outline-danger w-100"
          type="button"
          onClick={handleDelete}
        >
          Elimina
        </Button>
      </div>
    </ListGroup.Item>
  );
};

export default MyComment;
