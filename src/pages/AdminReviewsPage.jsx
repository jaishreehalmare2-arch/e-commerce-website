import { useEffect, useState } from "react";
import Reviews from "./Reviews"; // import the component you just created

function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/signup/server/get_reviews.php", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        setReviews(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch reviews:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading reviews...</p>;

  return <Reviews reviews={reviews} />;
}

export default AdminReviewsPage;
