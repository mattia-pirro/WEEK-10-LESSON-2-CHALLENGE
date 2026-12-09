import { Row, Col } from "react-bootstrap";
import { Button } from "react-bootstrap";

const MyButtons = ({
  sortBy,
  onSortByTitle,
  onSortByPriceAsc,
  onSortByPriceDesc,
}) => {
  return (
    <>
      <Row className="mb-3">
        <Col xs={12}>
          <Button
            className="btn-light btn-outline-dark rounded-end-0 m-0 border-end-0"
            active={sortBy === "title"}
            onClick={onSortByTitle}
          >
            Titolo
          </Button>
          <Button
            className="btn-light btn-outline-dark rounded-0 m-0"
            active={sortBy === "priceAsc"}
            onClick={onSortByPriceAsc}
          >
            Prezzo ↑
          </Button>
          <Button
            className="btn-light btn-outline-dark rounded-start-0 m-0 border-start-0"
            active={sortBy === "priceDesc"}
            onClick={onSortByPriceDesc}
          >
            Prezzo ↓
          </Button>
        </Col>
      </Row>
    </>
  );
};

export default MyButtons;
