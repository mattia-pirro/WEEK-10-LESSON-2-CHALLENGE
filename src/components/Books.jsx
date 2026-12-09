import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import booksData from "../data/fantasy.json";
import MyCard from "./Card";
import MyForm from "./Form";
import MyButtons from "./Buttons";
import MyAddForm from "./AddForm";
import MyCommentsList from "./CommentsList";

const MyBooks = () => {
  const [books, setSortBooks] = useState(
    [...booksData].sort((a, b) => a.title.localeCompare(b.title)),
  );
  const [sortBy, setSortBy] = useState("title");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selected, setSelected] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const searchChange = (e) => {
    setSearch(e.target.value);
  };

  const maxPriceChange = (e) => {
    setMaxPrice(e.target.value);
  };

  const sortByTitle = () => {
    setSortBooks([...books].sort((a, b) => a.title.localeCompare(b.title)));
    setSortBy("title");
  };

  const sortByPriceAsc = () => {
    setSortBooks([...books].sort((a, b) => a.price - b.price));
    setSortBy("priceAsc");
  };

  const sortByPriceDesc = () => {
    setSortBooks([...books].sort((a, b) => b.price - a.price));
    setSortBy("priceDesc");
  };

  const selectedBook = (book) => {
    setSelected(book);
  };

  const reloadComments = () => {
    setReloadKey((statoPrecedente) => statoPrecedente + 1);
  };

  const filteredBooks = books.filter((book) => {
    return (
      book.title.toLowerCase().includes(search.toLowerCase()) &&
      (maxPrice === "" || book.price <= Number(maxPrice))
    );
  });

  let contenutoRecensioni;

  if (selected) {
    contenutoRecensioni = (
      <>
        <p className="fw-bold text-dark mb-3">{selected.title}</p>
        <MyAddForm asin={selected.asin} onCommentAdded={reloadComments} />
        <hr />
        <MyCommentsList asin={selected.asin} reloadKey={reloadKey} />
      </>
    );
  } else {
    contenutoRecensioni = (
      <p className="m-0 text-muted fst-italic">
        Seleziona un libro per leggere o scrivere recensioni.
      </p>
    );
  }

  return (
    <>
      <main>
        <Container className="mt-4" style={{ maxWidth: "1200px" }}>
          <MyForm
            search={search}
            maxPrice={maxPrice}
            onSearchChange={searchChange}
            onMaxPriceChange={maxPriceChange}
          />
          <MyButtons
            sortBy={sortBy}
            onSortByTitle={sortByTitle}
            onSortByPriceAsc={sortByPriceAsc}
            onSortByPriceDesc={sortByPriceDesc}
          />
          <Row>
            <p className="m-0 mb-3 text-dark">
              {filteredBooks.length} libri trovati
            </p>
          </Row>
          <Row className="d-flex flex-column-reverse flex-md-row">
            <Col xs={12} md={8}>
              <Row>
                {filteredBooks.map((book) => (
                  <MyCard
                    key={book.asin}
                    card={book}
                    isSelected={selected?.asin === book.asin}
                    onSelectedBook={() => selectedBook(book)}
                  />
                ))}
              </Row>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="border rounded p-3 bg-light">
                <h5 className="text-dark mb-3">Recensioni</h5>
                {contenutoRecensioni}
              </div>
            </Col>
          </Row>
        </Container>
      </main>
    </>
  );
};

export default MyBooks;
