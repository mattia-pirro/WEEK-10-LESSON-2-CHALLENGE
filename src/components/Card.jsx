import { Col, Card, CardBody } from "react-bootstrap";

const MyCard = ({ card, isSelected, onSelectedBook }) => {
  let borderClass = "";
  if (isSelected) {
    borderClass = "border-danger border-2";
  }

  return (
    <Col xs={12} sm={6} lg={4} className="mb-4">
      <Card
        className={"h-100 " + borderClass}
        onClick={onSelectedBook}
        style={{ cursor: "pointer" }}
      >
        <Card.Img
          variant="top"
          src={card.img}
          alt={card.title}
          className="rounded-bottom-0"
          style={{ height: "400px", objectFit: "cover" }}
        />
        <CardBody className="bg-light rounded">
          <Card.Text className="m-0">{card.title}</Card.Text>
          <Card.Text className="mt-2">
            {card.price.toFixed(2).replace(".", ",")} €
          </Card.Text>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MyCard;
