import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../Api";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    API.get("/books/" + id).then(res => setBook(res.data));
  }, []);

  if (!book) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{book.title}</h2>
      <img src={book.image} width="200" />
      <p>{book.author}</p>
      <p>{book.description}</p>
      <h3>₹{book.price}</h3>
    </div>
  );
}
