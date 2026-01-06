import { Link } from "react-router-dom";

const User = ({ user }) => {
  const { id, name, email, phone } = user;

  const userStyle = {
    border: "2px solid #6366f1", // ইয়েলোর বদলে একটু স্ট্যান্ডার্ড কালার দিলাম
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  };

  return (
    <div style={userStyle}>
      <h2 style={{ margin: "0", color: "#333" }}>{name}</h2>
      <p>📧 {email}</p>
      <p>📞 {phone}</p>

      {/* লিঙ্কের ভেতরে অবশ্যই টেক্সট বা বাটন দিতে হবে, না হলে দেখা যাবে না */}
      <Link to={`/user/${id}`}>
        <button
          style={{
            backgroundColor: "#6366f1",
            color: "white",
            padding: "8px 15px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Show Details
        </button>
      </Link>
    </div>
  );
};

export default User;
