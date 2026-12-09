import { Component } from "react";
import { Container, Row, Col } from "react-bootstrap";
import booksData from "../data/fantasy.json";
import MyCard from "./Card";
import MyForm from "./Form";
import MyButtons from "./Buttons";
import MyAddForm from "./AddForm";
import MyCommentsList from "./CommentsList";

class MyBooks extends Component {
  state = {
    books: [...booksData].sort((a, b) => a.title.localeCompare(b.title)),
    sortBy: "title",
    search: "",
    maxPrice: "",
    selected: null,
    reloadKey: 0,
  };

  searchChange = (e) => {
    this.setState({ search: e.target.value });
  };

  maxPriceChange = (e) => {
    this.setState({ maxPrice: e.target.value });
  };

  sortByTitle = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) =>
        a.title.localeCompare(b.title),
      ),
      sortBy: "title",
    });
  };

  sortByPriceAsc = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) => a.price - b.price),
      sortBy: "priceAsc",
    });
  };

  sortByPriceDesc = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) => b.price - a.price),
      sortBy: "priceDesc",
    });
  };

  selectedBook = (book) => {
    this.setState({ selected: book });
  };

  reloadComments = () => {
    this.setState((statoPrecedente) => ({
      reloadKey: statoPrecedente.reloadKey + 1,
    }));
  };

  render() {
    const { selected, reloadKey } = this.state;

    const filteredBooks = this.state.books.filter((book) => {
      return (
        book.title.toLowerCase().includes(this.state.search.toLowerCase()) &&
        (this.state.maxPrice === "" ||
          book.price <= Number(this.state.maxPrice))
      );
    });

    let contenutoRecensioni;

    if (selected) {
      contenutoRecensioni = (
        <>
          <p className="fw-bold text-dark mb-3">{selected.title}</p>
          <MyAddForm
            asin={selected.asin}
            onCommentAdded={this.reloadComments}
          />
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
              search={this.state.search}
              maxPrice={this.state.maxPrice}
              onSearchChange={this.searchChange}
              onMaxPriceChange={this.maxPriceChange}
            />
            <MyButtons
              sortBy={this.state.sortBy}
              onSortByTitle={this.sortByTitle}
              onSortByPriceAsc={this.sortByPriceAsc}
              onSortByPriceDesc={this.sortByPriceDesc}
            />
            <Row>
              <p className="m-0 mb-3 text-dark">
                {filteredBooks.length} libri trovati
              </p>
            </Row>
            <Row>
              <Col xs={12} md={8}>
                <Row>
                  {filteredBooks.map((book) => (
                    <MyCard
                      key={book.asin}
                      card={book}
                      isSelected={this.state.selected?.asin === book.asin}
                      onSelectedBook={() => this.selectedBook(book)}
                    />
                  ))}
                </Row>
              </Col>
              <Col xs={12} md={4} className="mb-4">
                <div
                  className="border rounded p-3 bg-light"
                  style={{ minWidth: "360px", maxWidth: "480px" }}
                >
                  <h5 className="text-dark mb-3">Recensioni</h5>
                  {contenutoRecensioni}
                </div>
              </Col>
            </Row>
          </Container>
        </main>
      </>
    );
  }
}

export default MyBooks;
