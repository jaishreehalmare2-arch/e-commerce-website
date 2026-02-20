

function Reviews({  }) {
const [reviews, setReviews] = useState([]);

useEffect(() => {
  fetch("http://localhost/signup/server/get_review.php", {
    credentials: "include",   // 🔥 VERY IMPORTANT
  })
    .then(res => res.json())
    .then(data => {
      console.log("Fetched reviews:", data);
      setReviews(data);
    })
    .catch(err => console.error(err));
}, []);

  if (!reviews || reviews.length === 0) return <p>No reviews yet.</p>;
console.log("Reviews data:", reviews);
  return (
    <div className="reviews-container">
      <h2>Website Reviews</h2>
      <div className="table-wrapper">
        <table className="reviews-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Rating</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.email}</td>
                <td>{"⭐".repeat(r.rating)}</td>
                <td>{new Date(r.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reviews;
