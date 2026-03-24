import { useEffect, useState } from 'react';
import { Container, Form, Pagination, Table } from 'react-bootstrap';

type Book = {
  bookId: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
};

type ApiResponse = {
  books: Book[];
  totalNumBooks: number;
};

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortOrder, setSortOrder] = useState('asc');
  const [totalNumBooks, setTotalNumBooks] = useState(0);

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `http://localhost:5260/api/Books?pageNum=${pageNum}&pageSize=${pageSize}&sortOrder=${sortOrder}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }

      const data: ApiResponse = await response.json();
      setBooks(data.books);
      setTotalNumBooks(data.totalNumBooks);
    };

    fetchBooks().catch((error) => console.error(error));
  }, [pageNum, pageSize, sortOrder]);

  const totalPages = Math.ceil(totalNumBooks / pageSize);

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Online Bookstore</h1>

      <div className="d-flex gap-4 mb-4">
        <Form.Group>
          <Form.Label>Results per page</Form.Label>
          <Form.Select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPageNum(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </Form.Select>
        </Form.Group>

        <Form.Group>
          <Form.Label>Sort by title</Form.Label>
          <Form.Select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setPageNum(1);
            }}
          >
            <option value="asc">A to Z</option>
            <option value="desc">Z to A</option>
          </Form.Select>
        </Form.Group>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>ISBN</th>
            <th>Classification</th>
            <th>Category</th>
            <th>Pages</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.bookId}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.publisher}</td>
              <td>{b.isbn}</td>
              <td>{b.classification}</td>
              <td>{b.category}</td>
              <td>{b.pageCount}</td>
              <td>${b.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev
          disabled={pageNum === 1}
          onClick={() => setPageNum(pageNum - 1)}
        />

        {[...Array(totalPages)].map((_, i) => (
          <Pagination.Item
            key={i + 1}
            active={pageNum === i + 1}
            onClick={() => setPageNum(i + 1)}
          >
            {i + 1}
          </Pagination.Item>
        ))}

        <Pagination.Next
          disabled={pageNum === totalPages || totalPages === 0}
          onClick={() => setPageNum(pageNum + 1)}
        />
      </Pagination>
    </Container>
  );
}

export default BookList;